"use client";

import { toCanvas } from "html-to-image";
import JSZip from "jszip";
import { resolveSlideBackground } from "@/components/CanvasRenderer";
import {
  CanvasPreset,
  SlideConfig,
  StudioProjectConfig,
} from "@/types/schema";

function sanitizeFilename(input: string): string {
  return (
    input
      .trim()
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")
      .replace(/\s+/g, "_")
      .slice(0, 64) || "screenshot"
  );
}

/**
 * Renders a DOM node into a strictly Opaque RGB PNG Blob (zero alpha transparency)
 * to comply with Microsoft Store screenshot submission guidelines.
 */
export async function exportNodeToOpaquePngBlob(
  node: HTMLElement,
  preset: CanvasPreset,
  fallbackColor: string
): Promise<Blob> {
  // Ensure web fonts are loaded before rasterizing
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const renderedCanvas = await toCanvas(node, {
    width: preset.width,
    height: preset.height,
    pixelRatio: preset.pixelRatio,
    backgroundColor: fallbackColor,
    cacheBust: true,
    style: {
      transform: "none",
      transformOrigin: "top left",
      margin: "0",
    },
  });

  // Composite onto a strictly opaque canvas (alpha: false) with solid fallback fill
  const opaqueCanvas = document.createElement("canvas");
  opaqueCanvas.width = preset.exportWidth;
  opaqueCanvas.height = preset.exportHeight;

  const ctx = opaqueCanvas.getContext("2d", { alpha: false });
  if (!ctx) {
    throw new Error("无法创建 2D 渲染上下文");
  }

  ctx.fillStyle = fallbackColor || "#0a1638";
  ctx.fillRect(0, 0, opaqueCanvas.width, opaqueCanvas.height);
  ctx.drawImage(
    renderedCanvas,
    0,
    0,
    opaqueCanvas.width,
    opaqueCanvas.height
  );

  return new Promise<Blob>((resolve, reject) => {
    opaqueCanvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("生成 PNG 图像失败"));
          return;
        }
        resolve(blob);
      },
      "image/png",
      1.0
    );
  });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function exportSingleSlidePng(
  node: HTMLElement,
  slide: SlideConfig,
  preset: CanvasPreset,
  index: number
): Promise<void> {
  const bg = resolveSlideBackground(slide);
  const blob = await exportNodeToOpaquePngBlob(node, preset, bg.fallbackColor);
  const prefix = String(index + 1).padStart(2, "0");
  const filename = `${prefix}-${sanitizeFilename(slide.name)}_${preset.exportWidth}x${preset.exportHeight}.png`;
  triggerBlobDownload(blob, filename);
}

export async function exportAllSlidesZip(
  slides: SlideConfig[],
  preset: CanvasPreset,
  projectName: string,
  getNodeForSlide: (slideId: string) => HTMLElement | null,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const zip = new JSZip();
  const folderName = `${sanitizeFilename(projectName)}_${preset.exportWidth}x${preset.exportHeight}`;
  const folder = zip.folder(folderName) ?? zip;

  const captionLines: string[] = [
    `# Microsoft Store 截图说明清单 (Partner Center Captions, ≤200 字符)`,
    `# 项目：${projectName}`,
    `# 规格：${preset.name} (${preset.exportWidth}×${preset.exportHeight})`,
    ``,
  ];

  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    onProgress?.(i + 1, slides.length);
    const node = getNodeForSlide(slide.id);
    if (!node) {
      throw new Error(`未找到第 ${i + 1} 页的导出画布节点`);
    }
    const bg = resolveSlideBackground(slide);
    const blob = await exportNodeToOpaquePngBlob(node, preset, bg.fallbackColor);
    const prefix = String(i + 1).padStart(2, "0");
    const filename = `${prefix}-${sanitizeFilename(slide.name)}_${preset.exportWidth}x${preset.exportHeight}.png`;
    folder.file(filename, blob);

    const captionText = (slide.copy.caption ?? "").trim();
    captionLines.push(
      `[${prefix}] ${filename}`,
      `页面名称：${slide.name}`,
      `商店说明：${captionText || "（未填写）"}`,
      ``
    );
  }

  folder.file("captions.txt", captionLines.join("\n"));

  const zipBlob = await zip.generateAsync({ type: "blob" });
  triggerBlobDownload(zipBlob, `${folderName}.zip`);
}

export function downloadProjectJson(config: StudioProjectConfig): void {
  const json = JSON.stringify(config, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const filename = `${sanitizeFilename(config.projectName)}.winapp-screenshots.json`;
  triggerBlobDownload(blob, filename);
}
