"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react";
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

interface ConfirmDialogState {
  title: string;
  description: string;
  confirmLabel: string;
  tone?: "warning" | "danger";
  onConfirm: () => void;
}

export default function StudioPage() {
  const projectName = useStudioStore((s) => s.projectName);
  const canvasPresetId = useStudioStore((s) => s.canvasPresetId);
  const slides = useStudioStore((s) => s.slides);
  const activeSlideId = useStudioStore((s) => s.activeSlideId);
  const getProjectConfig = useStudioStore((s) => s.getProjectConfig);
  const importProjectConfig = useStudioStore((s) => s.importProjectConfig);
  const resetToDefaults = useStudioStore((s) => s.resetToDefaults);
  const undo = useStudioStore((s) => s.undo);
  const redo = useStudioStore((s) => s.redo);

  const preset = CANVAS_PRESETS[canvasPresetId];
  const exportNodesRef = useRef<Record<string, HTMLDivElement | null>>({});

  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [zipProgress, setZipProgress] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [confirmDialog, setConfirmDialog] =
    useState<ConfirmDialogState | null>(null);

  // Rehydrate persisted local state on client mount to avoid SSR hydration mismatch
  useEffect(() => {
    void useStudioStore.persist.rehydrate();
  }, []);

  // Global keyboard shortcuts for Undo / Redo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const isMod = e.ctrlKey || e.metaKey;
      if (!isMod) return;
      const key = e.key.toLowerCase();
      if (key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((key === "z" && e.shiftKey) || key === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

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

  const handleRequestReset = () => {
    setConfirmDialog({
      title: "恢复默认示例项目？",
      description:
        "这将清空当前项目的自定义页面、文案与截图并恢复初始默认配置。操作后仍可通过 Ctrl+Z 撤销。",
      confirmLabel: "确认重置",
      tone: "danger",
      onConfirm: () => {
        resetToDefaults();
        setConfirmDialog(null);
        showToast("success", "已恢复默认示例项目");
      },
    });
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
        onRequestReset={handleRequestReset}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        <SidebarLeft />
        <CanvasStage />
        <InspectorRight onNotify={showToast} />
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

      {/* Confirm Dialog Modal */}
      {confirmDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          onClick={() => setConfirmDialog(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#151a24] border border-slate-700/80 shadow-2xl p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  confirmDialog.tone === "danger"
                    ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                    : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                }`}
              >
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h2 className="text-[14px] font-semibold text-slate-100">
                  {confirmDialog.title}
                </h2>
                <p className="text-[12px] text-slate-400 leading-relaxed">
                  {confirmDialog.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="h-8 px-3 rounded-lg border border-slate-700 bg-slate-800/70 hover:bg-slate-700 text-slate-200 text-[12px] font-medium transition-colors cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className={`h-8 px-3.5 rounded-lg text-white text-[12px] font-semibold transition-colors cursor-pointer ${
                  confirmDialog.tone === "danger"
                    ? "bg-rose-600 hover:bg-rose-500"
                    : "bg-blue-600 hover:bg-blue-500"
                }`}
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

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
