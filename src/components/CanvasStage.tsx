"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  EyeOff,
  Maximize2,
  Minus,
  Plus,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { CANVAS_PRESETS } from "@/data/presets";
import { useStudioStore } from "@/store/useStudioStore";
import { CanvasRenderer } from "./CanvasRenderer";

export const CanvasStage: React.FC = () => {
  const canvasPresetId = useStudioStore((s) => s.canvasPresetId);
  const slides = useStudioStore((s) => s.slides);
  const activeSlideId = useStudioStore((s) => s.activeSlideId);
  const updateActiveWindow = useStudioStore((s) => s.updateActiveWindow);
  const updateActiveCopy = useStudioStore((s) => s.updateActiveCopy);
  const updateActiveBentoCard = useStudioStore((s) => s.updateActiveBentoCard);

  const preset = CANVAS_PRESETS[canvasPresetId];
  const activeSlide =
    slides.find((s) => s.id === activeSlideId) ?? slides[0];

  const containerRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState<number>(0.45);
  const [manualScale, setManualScale] = useState<number | null>(null);
  const [showSafeZone, setShowSafeZone] = useState<boolean>(false);

  const hasBottomThirdOverlay =
    canvasPresetId === "poster-2x3" || canvasPresetId === "super-hero-4k";
  const showSuperHeroTextWarning =
    canvasPresetId === "super-hero-4k" && !activeSlide.copy.hideCopy;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeScale = () => {
      const rect = el.getBoundingClientRect();
      const padX = 72;
      const padY = 96;
      const availW = Math.max(120, rect.width - padX);
      const availH = Math.max(120, rect.height - padY);
      const nextFit = Math.min(availW / preset.width, availH / preset.height, 1);
      setFitScale(nextFit);
    };

    computeScale();
    const observer = new ResizeObserver(computeScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [preset.width, preset.height]);

  // Reset manual zoom when switching canvas aspect presets
  useEffect(() => {
    setManualScale(null);
  }, [canvasPresetId]);

  const effectiveScale = manualScale ?? fitScale;
  const displayPercent = Math.round(effectiveScale * 100);
  const scaledWidth = Math.round(preset.width * effectiveScale);
  const scaledHeight = Math.round(preset.height * effectiveScale);

  const handleZoomDelta = (delta: number) => {
    const base = manualScale ?? fitScale;
    const next = Math.min(1.25, Math.max(0.15, Number((base + delta).toFixed(2))));
    setManualScale(next);
  };

  return (
    <main
      ref={containerRef}
      className="flex-1 h-full relative overflow-auto studio-stage-bg flex flex-col items-center justify-center p-8"
    >
      {/* Preview-only Super Hero Art No-Text Compliance Reminder */}
      {showSuperHeroTextWarning && (
        <div className="fixed top-[68px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-950/90 border border-amber-500/45 text-[11px] text-amber-100 shadow-xl backdrop-blur-md">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="whitespace-nowrap">
            Super Hero Art 官方建议不包含标题文字
          </span>
          <button
            type="button"
            onClick={() => updateActiveCopy({ hideCopy: true })}
            className="px-2 py-0.5 rounded-full bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/50 text-amber-100 font-semibold flex items-center gap-1 transition-colors cursor-pointer shrink-0"
          >
            <EyeOff className="w-3 h-3" />
            <span>一键开启纯视觉模式</span>
          </button>
        </div>
      )}

      {/* Scaled WYSIWYG Canvas Frame */}
      <div
        className="relative shrink-0 rounded-lg overflow-hidden ring-1 ring-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.65)] transition-[width,height] duration-150"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
        }}
      >
        <div
          className="origin-top-left"
          style={{
            width: `${preset.width}px`,
            height: `${preset.height}px`,
            transform: `scale(${effectiveScale})`,
          }}
        >
          <CanvasRenderer
            slide={activeSlide}
            preset={preset}
            interactive
            previewScale={effectiveScale}
            onUpdateWindow={updateActiveWindow}
            onUpdateCopy={updateActiveCopy}
            onUpdateBentoCard={updateActiveBentoCard}
          />
        </div>

        {/* Preview-only Microsoft Store Safe Zone Guide (never exported) */}
        {showSafeZone && (
          <div className="pointer-events-none absolute inset-0 z-40">
            {hasBottomThirdOverlay ? (
              <>
                <div className="absolute inset-x-0 top-0 h-[66.67%] border-b-2 border-dashed border-amber-400/90 flex items-start justify-end p-2.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-950/85 border border-emerald-400/50 text-[10px] font-medium text-emerald-200 shadow">
                    上方 2/3 核心安全展示区
                  </span>
                </div>
                <div
                  className="absolute inset-x-0 bottom-0 h-[33.33%] flex items-center justify-center p-3 text-center"
                  style={{
                    background:
                      "repeating-linear-gradient(-45deg, rgba(245,158,11,0.16), rgba(245,158,11,0.16) 10px, rgba(245,158,11,0.06) 10px, rgba(245,158,11,0.06) 20px)",
                  }}
                >
                  <span className="px-2.5 py-1 rounded-md bg-amber-950/90 border border-amber-400/60 text-[11px] font-semibold text-amber-200 shadow-lg">
                    Store 底部 1/3 系统遮挡预警区 · 关键文字请勿放此处
                  </span>
                </div>
              </>
            ) : (
              <div className="absolute inset-[5%] border border-dashed border-sky-400/75 rounded-md flex items-start justify-end p-2">
                <span className="px-2 py-0.5 rounded bg-slate-950/85 border border-sky-400/50 text-[10px] font-medium text-sky-200 shadow">
                  安全边距参考线 (5%)
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Floating Stage Status & Zoom Bar */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#151a24]/92 backdrop-blur-md border border-slate-700/70 shadow-xl text-[11px] text-slate-300">
        <span className="font-semibold text-slate-100">{preset.shortName}</span>
        <span className="text-slate-600">|</span>
        <span className="font-mono text-slate-300">
          {preset.exportWidth} × {preset.exportHeight}
        </span>
        {preset.pixelRatio > 1 && (
          <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono text-[10px]">
            2x 导出
          </span>
        )}
        <span className="text-slate-600">|</span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => handleZoomDelta(-0.08)}
            className="w-5 h-5 rounded-full hover:bg-slate-700/80 flex items-center justify-center text-slate-300 cursor-pointer"
            title="缩小预览"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="w-10 text-center font-mono font-semibold text-slate-100">
            {displayPercent}%
          </span>
          <button
            type="button"
            onClick={() => handleZoomDelta(0.08)}
            className="w-5 h-5 rounded-full hover:bg-slate-700/80 flex items-center justify-center text-slate-300 cursor-pointer"
            title="放大预览"
          >
            <Plus className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => setManualScale(null)}
            className="ml-0.5 px-1.5 py-0.5 rounded hover:bg-slate-700/80 text-slate-400 hover:text-slate-100 flex items-center gap-1 cursor-pointer"
            title="适应窗口"
          >
            <Maximize2 className="w-3 h-3" />
            <span>适应</span>
          </button>
        </div>

        <span className="hidden sm:inline text-slate-600">|</span>
        <button
          type="button"
          onClick={() => setShowSafeZone((v) => !v)}
          className={`px-2 py-0.5 rounded-full flex items-center gap-1 transition-colors cursor-pointer ${
            showSafeZone
              ? "bg-amber-500/20 text-amber-300 border border-amber-400/40"
              : "text-slate-400 hover:text-slate-100 hover:bg-slate-700/70"
          }`}
          title="显示/隐藏 Microsoft Store 官方安全区参考线（仅预览可见，导出自动隐藏）"
        >
          <ScanLine className="w-3 h-3" />
          <span>安全区</span>
        </button>

        <span className="hidden sm:inline text-slate-600">|</span>
        <span className="hidden sm:inline-flex items-center gap-1 text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>无透明通道</span>
        </span>
      </div>
    </main>
  );
};
