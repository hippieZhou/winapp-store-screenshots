"use client";

import React from "react";
import { Copy, Layers, Plus, Sparkles, Trash2 } from "lucide-react";
import { TEMPLATE_PACKS } from "@/data/defaults";
import { CANVAS_PRESET_LIST, CANVAS_PRESETS } from "@/data/presets";
import { useStudioStore } from "@/store/useStudioStore";
import { CanvasRenderer } from "./CanvasRenderer";

export const SidebarLeft: React.FC = () => {
  const canvasPresetId = useStudioStore((s) => s.canvasPresetId);
  const setCanvasPresetId = useStudioStore((s) => s.setCanvasPresetId);
  const slides = useStudioStore((s) => s.slides);
  const activeSlideId = useStudioStore((s) => s.activeSlideId);
  const setActiveSlideId = useStudioStore((s) => s.setActiveSlideId);
  const addSlide = useStudioStore((s) => s.addSlide);
  const duplicateSlide = useStudioStore((s) => s.duplicateSlide);
  const deleteSlide = useStudioStore((s) => s.deleteSlide);
  const activePackId = useStudioStore((s) => s.activePackId);
  const applyTemplatePack = useStudioStore((s) => s.applyTemplatePack);

  const activePreset = CANVAS_PRESETS[canvasPresetId];
  // Compute miniature thumbnail dimensions inside the 204px-wide preview slot
  const thumbMaxW = 196;
  const thumbMaxH = 128;
  const thumbScale = Math.min(
    thumbMaxW / activePreset.width,
    thumbMaxH / activePreset.height
  );
  const thumbDisplayW = Math.round(activePreset.width * thumbScale);
  const thumbDisplayH = Math.round(activePreset.height * thumbScale);

  return (
    <aside className="w-[244px] shrink-0 border-r border-slate-800/90 bg-[#11151d] flex flex-col h-full overflow-hidden">
      {/* Global Canvas Size Presets */}
      <div className="p-3.5 border-b border-slate-800/80 shrink-0">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Store 画布尺寸
          </span>
          <span className="text-[10px] font-mono text-blue-400">
            {activePreset.ratioLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1.5">
          {CANVAS_PRESET_LIST.map((preset) => {
            const isSelected = preset.id === canvasPresetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setCanvasPresetId(preset.id)}
                className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-blue-600/15 border-blue-500/60 text-slate-100 shadow-sm"
                    : "bg-slate-900/50 border-slate-800/80 text-slate-300 hover:bg-slate-800/70 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold truncate">
                    {preset.name}
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0 ${
                      isSelected
                        ? "bg-blue-500/25 text-blue-200"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {preset.ratioLabel}
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                  {preset.exportWidth} × {preset.exportHeight}
                  {preset.pixelRatio > 1 ? " (2x)" : ""}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Template Packs Quick Switcher */}
      <div className="p-3.5 border-b border-slate-800/80 shrink-0">
        <div className="flex items-center gap-1.5 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            宣传图模板组合
          </span>
        </div>
        <div className="space-y-1.5">
          {TEMPLATE_PACKS.map((pack) => {
            const isSelected = activePackId === pack.id;
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => applyTemplatePack(pack.id)}
                className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-indigo-500/15 border-indigo-400/60 text-slate-100"
                    : "bg-slate-900/50 border-slate-800/80 text-slate-300 hover:bg-slate-800/70 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[12px] font-semibold truncate">
                    {pack.name}
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                      isSelected
                        ? "bg-indigo-500/30 text-indigo-200"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {pack.badge}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-2 leading-snug">
                  {pack.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Slides Sequence Header */}
      <div className="px-3.5 pt-3.5 pb-2 space-y-1.5 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <Layers className="w-3.5 h-3.5" />
            <span>宣传图页面 ({slides.length})</span>
          </div>
          <button
            type="button"
            onClick={addSlide}
            className="h-6 px-2 rounded-md bg-blue-600/20 hover:bg-blue-600/35 text-blue-300 text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            title="新增宣传页"
          >
            <Plus className="w-3 h-3" />
            <span>新增</span>
          </button>
        </div>
        {canvasPresetId === "desktop-1080p" && slides.length > 10 && (
          <div className="px-2 py-1 rounded-md bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-300">
            提示：Microsoft Store 桌面截图上限为 10 张
          </div>
        )}
      </div>

      {/* Scrollable Slide Thumbnails */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-2.5">
        {slides.map((slide, index) => {
          const isActive = slide.id === activeSlideId;
          return (
            <div
              key={slide.id}
              onClick={() => setActiveSlideId(slide.id)}
              className={`group rounded-xl p-2 border transition-all cursor-pointer ${
                isActive
                  ? "bg-slate-800/90 border-blue-500/70 ring-1 ring-blue-500/30"
                  : "bg-slate-900/45 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/50"
              }`}
            >
              {/* Scaled Live Miniature Preview */}
              <div className="w-full flex items-center justify-center bg-[#090c12] rounded-lg overflow-hidden py-1.5 border border-slate-800/80">
                <div
                  className="relative overflow-hidden rounded-[4px] shadow-sm"
                  style={{
                    width: `${thumbDisplayW}px`,
                    height: `${thumbDisplayH}px`,
                  }}
                >
                  <div
                    className="pointer-events-none origin-top-left"
                    style={{
                      width: `${activePreset.width}px`,
                      height: `${activePreset.height}px`,
                      transform: `scale(${thumbScale})`,
                    }}
                  >
                    <CanvasRenderer slide={slide} preset={activePreset} />
                  </div>
                </div>
              </div>

              {/* Footer Meta & Actions */}
              <div className="mt-2 flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`w-4 h-4 rounded text-[10px] font-mono font-bold flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="text-[11px] font-medium text-slate-200 truncate">
                    {slide.name}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 shrink-0 opacity-75 group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateSlide(slide.id);
                    }}
                    className="p-1 rounded hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
                    title="复制此页"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    disabled={slides.length <= 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSlide(slide.id);
                    }}
                    className="p-1 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                    title="删除此页"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
