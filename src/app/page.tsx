"use client";

import React, { useCallback, useRef, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { CanvasRenderer } from "@/components/CanvasRenderer";
import { CanvasStage } from "@/components/CanvasStage";
import { HeaderToolbar } from "@/components/HeaderToolbar";
import { InspectorRight } from "@/components/InspectorRight";
import { SidebarLeft } from "@/components/SidebarLeft";
import { CANVAS_PRESETS } from "@/data/presets";
import { useStudioStore } from "@/store/useStudioStore";
import {
  downloadProjectJson,
  exportAllSlidesZip,
  exportSingleSlidePng,
} from "@/utils/export";

interface ToastMessage {
  type: "success" | "error";
  text: string;
}

export default function StudioPage() {
  const projectName = useStudioStore((s) => s.projectName);
  const canvasPresetId = useStudioStore((s) => s.canvasPresetId);
  const slides = useStudioStore((s) => s.slides);
  const activeSlideId = useStudioStore((s) => s.activeSlideId);
  const getProjectConfig = useStudioStore((s) => s.getProjectConfig);
  const importProjectConfig = useStudioStore((s) => s.importProjectConfig);

  const preset = CANVAS_PRESETS[canvasPresetId];
  const exportNodesRef = useRef<Record<string, HTMLDivElement | null>>({});

  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [zipProgress, setZipProgress] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  }, []);

  const handleExportCurrentPng = async () => {
    const idx = slides.findIndex((s) => s.id === activeSlideId);
    const targetIndex = idx >= 0 ? idx : 0;
    const slide = slides[targetIndex];
    const node = exportNodesRef.current[slide.id];
    if (!node) {
      showToast("error", "未找到导出画布节点，请稍后重试");
      return;
    }

    setIsExportingPng(true);
    try {
      await exportSingleSlidePng(node, slide, preset, targetIndex);
      showToast(
        "success",
        `已导出 ${preset.exportWidth}×${preset.exportHeight} 无透明通道 PNG`
      );
    } catch (err) {
      console.error(err);
      showToast("error", "导出 PNG 失败，请检查图片资源后重试");
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleExportAllZip = async () => {
    setIsExportingZip(true);
    setZipProgress(`0/${slides.length}`);
    try {
      await exportAllSlidesZip(
        slides,
        preset,
        projectName,
        (slideId) => exportNodesRef.current[slideId] ?? null,
        (current, total) => setZipProgress(`${current}/${total}`)
      );
      showToast(
        "success",
        `已成功打包导出 ${slides.length} 张宣传图 (${preset.exportWidth}×${preset.exportHeight})`
      );
    } catch (err) {
      console.error(err);
      showToast("error", "批量打包 ZIP 失败，请重试");
    } finally {
      setIsExportingZip(false);
      setZipProgress(null);
    }
  };

  const handleExportJson = () => {
    downloadProjectJson(getProjectConfig());
    showToast("success", "已导出标准 JSON 配置文件");
  };

  const handleImportJsonFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = importProjectConfig(parsed);
      if (res.ok) {
        showToast("success", `已成功导入配置：${file.name}`);
      } else {
        showToast("error", res.error || "配置文件格式无效");
      }
    } catch {
      showToast("error", "无法解析 JSON 文件，请确认格式正确");
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0b0e14] text-slate-100">
      <HeaderToolbar
        isExportingPng={isExportingPng}
        isExportingZip={isExportingZip}
        zipProgress={zipProgress}
        onExportCurrentPng={handleExportCurrentPng}
        onExportAllZip={handleExportAllZip}
        onExportJson={handleExportJson}
        onImportJsonFile={handleImportJsonFile}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        <SidebarLeft />
        <CanvasStage />
        <InspectorRight />
      </div>

      {/* Off-screen unscaled full-resolution render tree for crisp PNG / ZIP export */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-[-99999px] pointer-events-none opacity-100"
      >
        {slides.map((slide) => (
          <div key={slide.id} className="mb-4">
            <CanvasRenderer
              ref={(el) => {
                exportNodesRef.current[slide.id] = el;
              }}
              slide={slide}
              preset={preset}
            />
          </div>
        ))}
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-16 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-2xl text-[12px] font-medium backdrop-blur-md ${
            toast.type === "success"
              ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-100"
              : "bg-rose-950/90 border-rose-500/40 text-rose-100"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
