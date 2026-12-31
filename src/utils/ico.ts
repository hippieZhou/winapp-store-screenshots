"use client";

import JSZip from "jszip";
import { triggerBlobDownload } from "./export";

export const ICO_AVAILABLE_SIZES = [16, 24, 32, 48, 64, 128, 256] as const;
export type IcoSize = (typeof ICO_AVAILABLE_SIZES)[number];

export const DEFAULT_ICO_SIZES: IcoSize[] = [16, 32, 48, 64, 128, 256];

export type IconFitMode = "contain" | "cover";

export interface IcoRenderOptions {
  sizes: IcoSize[];
  fitMode: IconFitMode;
  /** Padding percentage of icon dimension (0 to 20) */
  paddingPercent: number;
  /** Corner radius percentage of icon dimension (0 to 50) */
  cornerRadiusPercent: number;
}

export interface RenderedIcoFrame {
  size: IcoSize;
  dataUrl: string;
  pngBytes: Uint8Array;
}

export interface BuiltIcoResult {
  blob: Blob;
  byteLength: number;
  frames: RenderedIcoFrame[];
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("无法加载图片资源"));
    img.src = src;
  });
}

async function renderSizedPngCanvas(
  img: HTMLImageElement,
  size: number,
  options: Omit<IcoRenderOptions, "sizes">
): Promise<{ canvas: HTMLCanvasElement; blob: Blob }> {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("无法初始化 Canvas 2D 上下文");
  }

  ctx.clearRect(0, 0, size, size);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const pad = Math.round(
    (size * Math.max(0, Math.min(20, options.paddingPercent))) / 100
  );
  const innerSize = Math.max(1, size - pad * 2);

  ctx.save();
  if (options.cornerRadiusPercent > 0) {
    const radius =
      (innerSize * Math.min(50, options.cornerRadiusPercent)) / 100;
    drawRoundedRectPath(ctx, pad, pad, innerSize, innerSize, radius);
    ctx.clip();
  }

  const natW = img.naturalWidth || size;
  const natH = img.naturalHeight || size;

  if (options.fitMode === "cover") {
    const scale = Math.max(innerSize / natW, innerSize / natH);
    const drawW = natW * scale;
    const drawH = natH * scale;
    const dx = pad + (innerSize - drawW) / 2;
    const dy = pad + (innerSize - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  } else {
    const scale = Math.min(innerSize / natW, innerSize / natH);
    const drawW = natW * scale;
    const drawH = natH * scale;
    const dx = pad + (innerSize - drawW) / 2;
    const dy = pad + (innerSize - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  ctx.restore();

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) =>
        b ? resolve(b) : reject(new Error(`生成 ${size}x${size} PNG 失败`)),
      "image/png"
    );
  });

  return { canvas, blob };
}

async function renderSingleSizeFrame(
  img: HTMLImageElement,
  size: IcoSize,
  options: IcoRenderOptions
): Promise<RenderedIcoFrame> {
  const { canvas, blob: pngBlob } = await renderSizedPngCanvas(
    img,
    size,
    options
  );
  const arrayBuffer = await pngBlob.arrayBuffer();
  const pngBytes = new Uint8Array(arrayBuffer);
  const dataUrl = canvas.toDataURL("image/png");

  return { size, dataUrl, pngBytes };
}

/**
 * Renders a single custom-size PNG Blob (e.g. 300x300 Microsoft Store Logo PNG)
 * using the exact same fit, padding, and corner-radius settings.
 */
export async function renderCustomPngBlob(
  imageUrl: string,
  size: number,
  options: Omit<IcoRenderOptions, "sizes">
): Promise<Blob> {
  const img = await loadImageElement(imageUrl);
  const { blob } = await renderSizedPngCanvas(img, size, options);
  return blob;
}

/**
 * Encodes an array of PNG-compressed icon frames into a standard Windows .ico binary Blob.
 * Follows the Microsoft ICONDIR + ICONDIRENTRY[] specification (Vista+ PNG-in-ICO format).
 */
export function encodeFramesToIcoBlob(frames: RenderedIcoFrame[]): Blob {
  const count = frames.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  const directoryTotalSize = headerSize + count * dirEntrySize;

  let totalBytes = directoryTotalSize;
  for (const frame of frames) {
    totalBytes += frame.pngBytes.byteLength;
  }

  const buffer = new ArrayBuffer(totalBytes);
  const view = new DataView(buffer);
  const out = new Uint8Array(buffer);

  // ICONDIR header
  view.setUint16(0, 0, true); // Reserved = 0
  view.setUint16(2, 1, true); // Type = 1 (ICO)
  view.setUint16(4, count, true); // Image count

  let offset = directoryTotalSize;

  for (let i = 0; i < count; i++) {
    const frame = frames[i];
    const entryOffset = headerSize + i * dirEntrySize;
    const dimByte = frame.size >= 256 ? 0 : frame.size;

    view.setUint8(entryOffset + 0, dimByte); // Width (0 = 256)
    view.setUint8(entryOffset + 1, dimByte); // Height (0 = 256)
    view.setUint8(entryOffset + 2, 0); // Color palette count (0 for 32bpp PNG)
    view.setUint8(entryOffset + 3, 0); // Reserved
    view.setUint16(entryOffset + 4, 1, true); // Color planes
    view.setUint16(entryOffset + 6, 32, true); // Bits per pixel
    view.setUint32(entryOffset + 8, frame.pngBytes.byteLength, true); // Bytes in resource
    view.setUint32(entryOffset + 12, offset, true); // Offset of PNG payload

    out.set(frame.pngBytes, offset);
    offset += frame.pngBytes.byteLength;
  }

  return new Blob([buffer], { type: "image/x-icon" });
}

export async function buildIcoFromImageUrl(
  imageUrl: string,
  options: IcoRenderOptions
): Promise<BuiltIcoResult> {
  const uniqueSortedSizes = Array.from(new Set(options.sizes)).sort(
    (a, b) => a - b
  );
  if (uniqueSortedSizes.length === 0) {
    throw new Error("请至少选择一个导出尺寸");
  }

  const img = await loadImageElement(imageUrl);
  const frames: RenderedIcoFrame[] = [];

  for (const size of uniqueSortedSizes) {
    const frame = await renderSingleSizeFrame(img, size, options);
    frames.push(frame);
  }

  const blob = encodeFramesToIcoBlob(frames);
  return {
    blob,
    byteLength: blob.size,
    frames,
  };
}

export async function downloadIcoPngSizesZip(
  frames: RenderedIcoFrame[],
  baseName: string
): Promise<void> {
  const cleanName =
    baseName
      .trim()
      .replace(/\.ico$/i, "")
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")
      .replace(/\s+/g, "_") || "app-icon";

  const zip = new JSZip();
  const folder = zip.folder(`${cleanName}_png_sizes`) ?? zip;

  for (const frame of frames) {
    folder.file(`${cleanName}_${frame.size}x${frame.size}.png`, frame.pngBytes);
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  triggerBlobDownload(zipBlob, `${cleanName}_png_sizes.zip`);
}
