"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AppWindow,
  Check,
  Copy,
  CopyCheck,
  EyeOff,
  Image as ImageIcon,
  LayoutGrid,
  Palette,
  RotateCcw,
  Sparkles,
  Trash2,
  Type,
  UploadCloud,
} from "lucide-react";
import {
  BACKGROUND_IMAGE_LIST,
  BACKGROUND_PRESET_LIST,
  CANVAS_PRESETS,
  LAYOUT_TEMPLATES,
} from "@/data/presets";
import { useStudioStore } from "@/store/useStudioStore";
import {
  buildCopyPrompt,
  templateSupportsSubtitle,
  templateSupportsTags,
} from "@/utils/prompt";
import {
  BackgroundMode,
  MockupVariant,
  TextColorMode,
  WindowCornerStyle,
  WindowShadowIntensity,
} from "@/types/schema";

type InspectorTab = "assets" | "copy" | "window" | "background";

function readImageWithDimensions(
  file: File
): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? "");
      const img = new Image();
      img.onload = () => {
        resolve({
          dataUrl,
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
      };
      img.onerror = () => resolve({ dataUrl, width: 0, height: 0 });
      img.src = dataUrl;
    };
    reader.onerror = () => reject(new Error("读取图片文件失败"));
    reader.readAsDataURL(file);
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("读取图片文件失败"));
    reader.readAsDataURL(file);
  });
}

interface InspectorRightProps {
  onNotify?: (type: "success" | "error", text: string) => void;
}

export const InspectorRight: React.FC<InspectorRightProps> = ({ onNotify }) => {
  const slides = useStudioStore((s) => s.slides);
  const activeSlideId = useStudioStore((s) => s.activeSlideId);
  const canvasPresetId = useStudioStore((s) => s.canvasPresetId);
  const updateSlideName = useStudioStore((s) => s.updateSlideName);
  const updateActiveLayout = useStudioStore((s) => s.updateActiveLayout);
  const updateActiveCopy = useStudioStore((s) => s.updateActiveCopy);
  const updateActiveWindow = useStudioStore((s) => s.updateActiveWindow);
  const updateActiveBackground = useStudioStore(
    (s) => s.updateActiveBackground
  );
  const updateActiveAssets = useStudioStore((s) => s.updateActiveAssets);
  const applyLogoToAllSlides = useStudioStore((s) => s.applyLogoToAllSlides);
  const updateActiveBentoCard = useStudioStore((s) => s.updateActiveBentoCard);

  const slide = slides.find((s) => s.id === activeSlideId) ?? slides[0];
  const activePreset = CANVAS_PRESETS[canvasPresetId];
  const isSquare = activePreset.width === activePreset.height;
  const showsTags = templateSupportsTags(slide.layout, isSquare);
  const showsSubtitle = templateSupportsSubtitle(slide.layout, isSquare);
  const activeTemplateMeta =
    LAYOUT_TEMPLATES.find((t) => t.id === slide.layout) ?? LAYOUT_TEMPLATES[0];
  const aiCopyPrompt = buildCopyPrompt(slide, activePreset);

  const [activeTab, setActiveTab] = useState<InspectorTab>("assets");
  const [isDraggingShot, setIsDraggingShot] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Local draft for tags input so commas and spaces are never eaten mid-typing
  const tagsJoined = slide.copy.tags.join(", ");
  const [tagsDraft, setTagsDraft] = useState(tagsJoined);
  const isEditingTagsRef = useRef(false);

  useEffect(() => {
    if (!isEditingTagsRef.current) {
      setTagsDraft(tagsJoined);
    }
  }, [slide.id, tagsJoined]);

  // Local drafts for offsetX / offsetY so typing "-" or clearing never emits NaN
  const [offsetXDraft, setOffsetXDraft] = useState(
    String(slide.window.offsetX ?? 0)
  );
  const [offsetYDraft, setOffsetYDraft] = useState(
    String(slide.window.offsetY ?? 0)
  );
  const isEditingOffsetXRef = useRef(false);
  const isEditingOffsetYRef = useRef(false);

  useEffect(() => {
    if (!isEditingOffsetXRef.current) {
      setOffsetXDraft(String(slide.window.offsetX ?? 0));
    }
  }, [slide.id, slide.window.offsetX]);

  useEffect(() => {
    if (!isEditingOffsetYRef.current) {
      setOffsetYDraft(String(slide.window.offsetY ?? 0));
    }
  }, [slide.id, slide.window.offsetY]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(aiCopyPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement("textarea");
      textarea.value = aiCopyPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  const screenshotInputRef = useRef<HTMLInputElement>(null);
  const darkScreenshotInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleUploadDarkScreenshot = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      onNotify?.("error", "请上传有效的图片文件（PNG / JPG / WebP）");
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      updateActiveAssets({ darkScreenshotUrl: dataUrl });
      onNotify?.("success", `已载入夜间模式截图：${file.name}`);
    } catch {
      onNotify?.("error", "读取夜间截图失败，请重试");
    }
  };

  const handleUploadScreenshot = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      onNotify?.("error", "请上传有效的图片文件（PNG / JPG / WebP）");
      return;
    }
    try {
      const { dataUrl, width, height } = await readImageWithDimensions(file);
      updateActiveAssets({
        screenshotUrl: dataUrl,
        screenshotWidth: width > 0 ? width : null,
        screenshotHeight: height > 0 ? height : null,
      });
      // Reset position & scale so the newly uploaded screenshot auto-fits cleanly
      updateActiveWindow({ offsetX: 0, offsetY: 0, scale: 1 });
      onNotify?.("success", `已载入截图：${file.name}`);
    } catch {
      onNotify?.("error", "读取应用截图失败，请重试");
    }
  };

  const handleUploadLogo = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      onNotify?.("error", "请上传有效的图标图片（PNG / SVG / WebP）");
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      updateActiveAssets({ logoUrl: dataUrl });
      onNotify?.("success", `已更新应用 Logo：${file.name}`);
    } catch {
      onNotify?.("error", "读取 Logo 图片失败，请重试");
    }
  };

  const tabs: { id: InspectorTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "assets",
      label: "素材",
      icon: <ImageIcon className="w-3.5 h-3.5" />,
    },
    { id: "copy", label: "文案", icon: <Type className="w-3.5 h-3.5" /> },
    {
      id: "window",
      label: "窗口",
      icon: <AppWindow className="w-3.5 h-3.5" />,
    },
    {
      id: "background",
      label: "背景",
      icon: <Palette className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <aside className="w-[324px] shrink-0 border-l border-slate-800/90 bg-[#11151d] flex flex-col h-full overflow-hidden">
      {/* Slide Name + Tab Switcher */}
      <div className="p-3.5 border-b border-slate-800/80 space-y-3 shrink-0">
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            当前页面名称
          </label>
          <input
            type="text"
            value={slide.name}
            onChange={(e) => updateSlideName(slide.id, e.target.value)}
            className="w-full h-8 px-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 text-[12px] text-slate-100 outline-none"
          />
        </div>

        <div className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-800">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-7 rounded-md text-[11px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Inspector Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* TAB 1: COPY */}
        {activeTab === "copy" && (
          <>
            {/* Visual-Only Mode Toggle (for text-free Store slots like Super Hero Art & 1:1 Featured Promotional Art) */}
            <div
              className={`flex items-center justify-between p-2.5 rounded-lg border transition-colors ${
                canvasPresetId === "super-hero-4k" && !slide.copy.hideCopy
                  ? "bg-amber-500/10 border-amber-500/45"
                  : "bg-slate-900/60 border-slate-800"
              }`}
            >
              <div className="pr-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] font-medium text-slate-200">
                    纯视觉模式（隐藏全部文案）
                  </span>
                  {canvasPresetId === "super-hero-4k" &&
                    !slide.copy.hideCopy && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-300 font-semibold shrink-0">
                        4K 推荐
                      </span>
                    )}
                </div>
                <div className="text-[10px] text-slate-400 leading-snug mt-0.5">
                  适用于 Super Hero 4K / 1:1 推广方图等官方要求无标题文字的图位
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(slide.copy.hideCopy)}
                onClick={() =>
                  updateActiveCopy({ hideCopy: !slide.copy.hideCopy })
                }
                className={`w-10 h-5 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                  slide.copy.hideCopy ? "bg-blue-600" : "bg-slate-700"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    slide.copy.hideCopy ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {slide.copy.hideCopy ? (
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex items-start gap-2.5 text-[11px] text-slate-400 leading-relaxed">
                <EyeOff className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  当前处于纯视觉模式，画布仅居中展示应用窗口，所有标题、角标、标签与 Bento 指标卡片均已隐藏。关闭上方开关即可恢复文案编辑。
                </span>
              </div>
            ) : (
            <>
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1.5">
                  顶部角标 / 标签文字
                </label>
                <input
                  type="text"
                  value={slide.copy.badge}
                  onChange={(e) => updateActiveCopy({ badge: e.target.value })}
                  placeholder="留空则隐藏角标，例如：Windows 11 原生打造"
                  className="w-full h-8 px-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 text-[12px] text-slate-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1.5">
                  主标题（支持回车换行）
                </label>
                <textarea
                  rows={3}
                  value={slide.copy.title}
                  onChange={(e) => updateActiveCopy({ title: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 text-[12px] text-slate-100 outline-none resize-none leading-relaxed"
                />
              </div>

              <div className={showsSubtitle ? "" : "opacity-55"}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] font-medium text-slate-300">
                    副标题说明
                  </label>
                  {!showsSubtitle && (
                    <span className="text-[10px] text-amber-400/90">
                      当前构图不展示
                    </span>
                  )}
                </div>
                <textarea
                  rows={3}
                  value={slide.copy.subtitle}
                  onChange={(e) =>
                    updateActiveCopy({ subtitle: e.target.value })
                  }
                  className="w-full p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 text-[12px] text-slate-100 outline-none resize-none leading-relaxed"
                />
              </div>

              <div className={showsTags ? "" : "opacity-55"}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] font-medium text-slate-300">
                    特性标签（用英文或中文逗号分隔）
                  </label>
                  {!showsTags && (
                    <span className="text-[10px] text-amber-400/90">
                      当前构图不展示
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  value={tagsDraft}
                  onFocus={() => {
                    isEditingTagsRef.current = true;
                  }}
                  onChange={(e) => {
                    const nextRaw = e.target.value;
                    setTagsDraft(nextRaw);
                    updateActiveCopy({
                      tags: nextRaw
                        .split(/[,，]/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    });
                  }}
                  onBlur={() => {
                    isEditingTagsRef.current = false;
                    setTagsDraft(slide.copy.tags.join(", "));
                  }}
                  placeholder="Mica 云母质感, 本地优先, 快捷键驱动"
                  className="w-full h-8 px-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 text-[12px] text-slate-100 outline-none"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 space-y-3.5">
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="font-medium text-slate-300">字体缩放比例</span>
                  <span className="font-mono text-blue-400">
                    {Math.round(slide.copy.titleScale * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.75}
                  max={1.35}
                  step={0.05}
                  value={slide.copy.titleScale}
                  onChange={(e) =>
                    updateActiveCopy({ titleScale: parseFloat(e.target.value) })
                  }
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1.5">
                  文字颜色
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "auto", label: "自动适配" },
                      { id: "light", label: "纯白文字" },
                      { id: "dark", label: "深黑文字" },
                    ] as { id: TextColorMode; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateActiveCopy({ textColorMode: opt.id })}
                      className={`h-8 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                        slide.copy.textColorMode === opt.id
                          ? "bg-blue-600/20 border-blue-500 text-blue-200"
                          : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento / Floating Callout Cards Editor */}
            {(slide.layout === "fluent-bento-grid" ||
              slide.layout === "floating-callout-showcase") && (
              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-300">
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>
                    {slide.layout === "floating-callout-showcase"
                      ? "悬浮卖点标注卡片"
                      : "Bento 悬浮指标卡片"}
                  </span>
                </div>
                {slide.bentoCards.map((card, i) => (
                  <div
                    key={card.id}
                    className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800 space-y-2"
                  >
                    <div className="text-[10px] font-mono text-slate-500">
                      CARD #{i + 1}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={card.label}
                        onChange={(e) =>
                          updateActiveBentoCard(card.id, {
                            label: e.target.value,
                          })
                        }
                        placeholder="指标名"
                        className="h-7 px-2 rounded bg-slate-950/80 border border-slate-800 text-[11px] text-slate-200 outline-none focus:border-blue-500"
                      />
                      <input
                        type="text"
                        value={card.value}
                        onChange={(e) =>
                          updateActiveBentoCard(card.id, {
                            value: e.target.value,
                          })
                        }
                        placeholder="核心数值"
                        className="h-7 px-2 rounded bg-slate-950/80 border border-slate-800 text-[11px] font-semibold text-slate-100 outline-none focus:border-blue-500"
                      />
                    </div>
                    <input
                      type="text"
                      value={card.description}
                      onChange={(e) =>
                        updateActiveBentoCard(card.id, {
                          description: e.target.value,
                        })
                      }
                      placeholder="简短说明"
                      className="w-full h-7 px-2 rounded bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 outline-none focus:border-blue-500"
                    />
                  </div>
                ))}
              </div>
            )}
            {/* AI Copy Prompt Generator Block */}
            <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="text-[11px] font-semibold text-slate-200 truncate">
                    AI 文案提示词
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 truncate">
                    {activeTemplateMeta.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyPrompt()}
                  className={`h-6 px-2 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-colors shrink-0 cursor-pointer ${
                    copiedPrompt
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-indigo-600/25 hover:bg-indigo-600/40 text-indigo-200 border border-indigo-500/40"
                  }`}
                  title="复制提示词到剪贴板"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>复制</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl bg-slate-950/85 border border-slate-800/90 p-2.5 max-h-48 overflow-y-auto">
                <pre className="text-[11px] leading-relaxed text-slate-300 whitespace-pre-wrap font-sans select-all">
                  {aiCopyPrompt}
                </pre>
              </div>

              <p className="text-[10px] text-slate-400 leading-snug">
                提示词会根据当前画布比例与排版模板自动适配字段和字数规范，复制后发送给任意 AI 应用并补充你的产品介绍即可。
              </p>
            </div>
            </>
            )}

            {/* Partner Center Screenshot Caption (<= 200 chars, exported into captions.txt in ZIP) */}
            <div className="pt-4 border-t border-slate-800/80 space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-medium text-slate-300">
                  商店后台截图说明 (Caption)
                </label>
                <span
                  className={`text-[10px] font-mono ${
                    (slide.copy.caption?.length ?? 0) >= 190
                      ? "text-amber-400"
                      : "text-slate-400"
                  }`}
                >
                  {slide.copy.caption?.length ?? 0}/200
                </span>
              </div>
              <textarea
                rows={2}
                maxLength={200}
                value={slide.copy.caption ?? ""}
                onChange={(e) =>
                  updateActiveCopy({ caption: e.target.value.slice(0, 200) })
                }
                placeholder="填写 Partner Center 截图无障碍/功能说明（≤200 字符），批量导出 ZIP 时自动生成 captions.txt"
                className="w-full p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 text-[12px] text-slate-100 outline-none resize-none leading-relaxed"
              />
            </div>
          </>
        )}

        {/* TAB 2: WINDOW & LAYOUT */}
        {activeTab === "window" && (
          <>
            <div className="space-y-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                排版构图模板
              </label>
              <div className="space-y-1.5">
                {LAYOUT_TEMPLATES.map((tpl) => {
                  const active = slide.layout === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => updateActiveLayout(tpl.id)}
                      className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                        active
                          ? "bg-blue-600/15 border-blue-500/70 text-slate-100"
                          : "bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-800/60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-semibold">
                          {tpl.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {tpl.recommendedRatio}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {tpl.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 space-y-3.5">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Windows 11 窗口外壳
              </label>

              {/* Corner Style */}
              <div>
                <span className="block text-[11px] text-slate-300 mb-1.5">
                  窗口圆角风格
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: "rounded", label: "Win11 圆角" },
                      { id: "sharp", label: "经典直角" },
                    ] as { id: WindowCornerStyle; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateActiveWindow({ cornerStyle: opt.id })
                      }
                      className={`h-8 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                        slide.window.cornerStyle === opt.id
                          ? "bg-blue-600/20 border-blue-500 text-blue-200"
                          : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shadow Intensity */}
              <div>
                <span className="block text-[11px] text-slate-300 mb-1.5">
                  环境投影强度
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "none", label: "无投影" },
                      { id: "soft", label: "柔和" },
                      { id: "elevated", label: "立体悬浮" },
                    ] as { id: WindowShadowIntensity; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateActiveWindow({ shadowIntensity: opt.id })
                      }
                      className={`h-8 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                        slide.window.shadowIntensity === opt.id
                          ? "bg-blue-600/20 border-blue-500 text-blue-200"
                          : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Diagonal Day/Night Split Controls */}
              {slide.layout === "diagonal-day-night" && (
                <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-200 font-medium">
                      对角线日夜分割参数
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveWindow({
                          diagonalSplit: 52,
                          diagonalSlant: 16,
                        })
                      }
                      className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>默认角度</span>
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="text-slate-400">分割中心位置</span>
                      <span className="font-mono text-blue-400">
                        {slide.window.diagonalSplit ?? 52}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={85}
                      step={1}
                      value={slide.window.diagonalSplit ?? 52}
                      onChange={(e) =>
                        updateActiveWindow({
                          diagonalSplit: parseInt(e.target.value, 10),
                        })
                      }
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="text-slate-400">对角倾斜幅度</span>
                      <span className="font-mono text-blue-400">
                        {(slide.window.diagonalSlant ?? 16) > 0 ? "+" : ""}
                        {slide.window.diagonalSlant ?? 16}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={-30}
                      max={30}
                      step={1}
                      value={slide.window.diagonalSlant ?? 16}
                      onChange={(e) =>
                        updateActiveWindow({
                          diagonalSlant: parseInt(e.target.value, 10),
                        })
                      }
                      className="w-full accent-blue-500 cursor-pointer"
                    />
                  </div>

                  <p className="text-[10px] text-slate-400 leading-snug">
                    提示：也可直接拖拽画布卡片中央的日夜手柄实时调节分割位置。
                  </p>
                </div>
              )}

              {/* Window Scale & Position Offset */}
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-slate-300">窗口缩放比例</span>
                  <span className="font-mono text-blue-400">
                    {Math.round(slide.window.scale * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.4}
                  max={1.8}
                  step={0.02}
                  value={slide.window.scale}
                  onChange={(e) =>
                    updateActiveWindow({ scale: parseFloat(e.target.value) })
                  }
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-300 font-medium">
                    画布位置偏移 (px)
                  </span>
                  <button
                    type="button"
                    disabled={
                      (slide.window.offsetX ?? 0) === 0 &&
                      (slide.window.offsetY ?? 0) === 0 &&
                      Math.abs(slide.window.scale - 1) < 0.005
                    }
                    onClick={() =>
                      updateActiveWindow({ offsetX: 0, offsetY: 0, scale: 1 })
                    }
                    className="text-[11px] text-blue-400 hover:text-blue-300 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>一键复位</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-1.5 bg-slate-950/80 border border-slate-800 rounded px-2 h-7">
                    <span className="text-[10px] font-mono text-slate-500">
                      X
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={offsetXDraft}
                      onFocus={() => {
                        isEditingOffsetXRef.current = true;
                      }}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setOffsetXDraft(raw);
                        if (/^-?\d+$/.test(raw.trim())) {
                          updateActiveWindow({
                            offsetX: parseInt(raw.trim(), 10),
                          });
                        }
                      }}
                      onBlur={() => {
                        isEditingOffsetXRef.current = false;
                        const trimmed = offsetXDraft.trim();
                        if (/^-?\d+$/.test(trimmed)) {
                          const parsed = parseInt(trimmed, 10);
                          updateActiveWindow({ offsetX: parsed });
                          setOffsetXDraft(String(parsed));
                        } else {
                          setOffsetXDraft(String(slide.window.offsetX ?? 0));
                        }
                      }}
                      className="w-full bg-transparent text-[11px] font-mono text-slate-200 outline-none"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 bg-slate-950/80 border border-slate-800 rounded px-2 h-7">
                    <span className="text-[10px] font-mono text-slate-500">
                      Y
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={offsetYDraft}
                      onFocus={() => {
                        isEditingOffsetYRef.current = true;
                      }}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setOffsetYDraft(raw);
                        if (/^-?\d+$/.test(raw.trim())) {
                          updateActiveWindow({
                            offsetY: parseInt(raw.trim(), 10),
                          });
                        }
                      }}
                      onBlur={() => {
                        isEditingOffsetYRef.current = false;
                        const trimmed = offsetYDraft.trim();
                        if (/^-?\d+$/.test(trimmed)) {
                          const parsed = parseInt(trimmed, 10);
                          updateActiveWindow({ offsetY: parsed });
                          setOffsetYDraft(String(parsed));
                        } else {
                          setOffsetYDraft(String(slide.window.offsetY ?? 0));
                        }
                      }}
                      className="w-full bg-transparent text-[11px] font-mono text-slate-200 outline-none"
                    />
                  </label>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  {slide.layout === "diagonal-day-night"
                    ? "提示：可直接拖拽画布中央的日夜手柄调节对角分割，卡片缩放与偏移可在此处精调。"
                    : "提示：可直接在中间画布上按住窗口拖拽移动，或拖住四角圆点缩放。"}
                </p>
              </div>
            </div>
          </>
        )}

        {/* TAB 3: BACKGROUND */}
        {activeTab === "background" && (
          <div className="space-y-4">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                背景模式
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: "preset", label: "Fluent 预设" },
                    { id: "image", label: "壁纸图片" },
                    { id: "custom-solid", label: "自定义纯色" },
                    { id: "custom-gradient", label: "双色渐变" },
                  ] as { id: BackgroundMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => updateActiveBackground({ mode: m.id })}
                    className={`h-8 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                      slide.background.mode === m.id
                        ? "bg-blue-600/20 border-blue-500 text-blue-200"
                        : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {slide.background.mode === "image" && (
              <div className="grid grid-cols-1 gap-2">
                {BACKGROUND_IMAGE_LIST.map((img) => {
                  const selected = slide.background.imageId === img.id;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() =>
                        updateActiveBackground({
                          mode: "image",
                          imageId: img.id,
                        })
                      }
                      className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                        selected
                          ? "border-blue-500 bg-blue-600/15 ring-1 ring-blue-500/40"
                          : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.name}
                        className="w-20 h-12 rounded-lg object-cover border border-white/10 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12px] font-semibold text-slate-100 truncate">
                          {img.name}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate mt-0.5">
                          {img.englishName}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {slide.background.mode === "preset" && (
              <div className="grid grid-cols-2 gap-2">
                {BACKGROUND_PRESET_LIST.map((preset) => {
                  const selected = slide.background.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        updateActiveBackground({
                          mode: "preset",
                          presetId: preset.id,
                        })
                      }
                      className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? "border-blue-500 bg-blue-600/15 ring-1 ring-blue-500/40"
                          : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                      }`}
                    >
                      <div
                        className="w-full h-11 rounded-lg border border-white/10 shadow-inner"
                        style={{ background: preset.swatchCss }}
                      />
                      <div className="mt-2 text-[11px] font-semibold text-slate-100 truncate">
                        {preset.name}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {preset.englishName}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {slide.background.mode === "custom-solid" && (
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
                <label className="block text-[11px] font-medium text-slate-300">
                  纯色背景值（保证无透明通道）
                </label>
                <div className="flex items-center gap-2.5">
                  <input
                    type="color"
                    value={slide.background.solidColor}
                    onChange={(e) =>
                      updateActiveBackground({ solidColor: e.target.value })
                    }
                    className="w-10 h-9 rounded cursor-pointer bg-transparent border-0"
                  />
                  <input
                    type="text"
                    value={slide.background.solidColor}
                    onChange={(e) =>
                      updateActiveBackground({ solidColor: e.target.value })
                    }
                    className="flex-1 h-9 px-2.5 rounded-lg bg-slate-950 border border-slate-700 font-mono text-[12px] text-slate-100 outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            {slide.background.mode === "custom-gradient" && (
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1.5">
                      起始颜色
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={slide.background.gradientFrom}
                        onChange={(e) =>
                          updateActiveBackground({
                            gradientFrom: e.target.value,
                          })
                        }
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={slide.background.gradientFrom}
                        onChange={(e) =>
                          updateActiveBackground({
                            gradientFrom: e.target.value,
                          })
                        }
                        className="w-full h-8 px-2 rounded bg-slate-950 border border-slate-700 font-mono text-[11px] text-slate-200 outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1.5">
                      结束颜色
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={slide.background.gradientTo}
                        onChange={(e) =>
                          updateActiveBackground({ gradientTo: e.target.value })
                        }
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={slide.background.gradientTo}
                        onChange={(e) =>
                          updateActiveBackground({ gradientTo: e.target.value })
                        }
                        className="w-full h-8 px-2 rounded bg-slate-950 border border-slate-700 font-mono text-[11px] text-slate-200 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="text-slate-300">渐变角度</span>
                    <span className="font-mono text-blue-400">
                      {slide.background.gradientAngle}°
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    step={5}
                    value={slide.background.gradientAngle}
                    onChange={(e) =>
                      updateActiveBackground({
                        gradientAngle: parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: ASSETS */}
        {activeTab === "assets" && (
          <div className="space-y-5">
            {/* App Logo Upload */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  应用图标 (Logo)
                </label>
                {slide.assets.logoUrl && (
                  <button
                    type="button"
                    onClick={() => updateActiveAssets({ logoUrl: null })}
                    className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>恢复默认</span>
                  </button>
                )}
              </div>

              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleUploadLogo(file);
                  e.target.value = "";
                }}
                className="hidden"
              />

              <div className="flex items-center gap-2">
                {slide.assets.logoUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={slide.assets.logoUrl}
                    alt="Uploaded App Logo"
                    className="w-10 h-10 rounded-lg object-cover border border-slate-700/80 bg-slate-950 shrink-0"
                  />
                )}
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="flex-1 h-10 rounded-lg border border-slate-700/80 bg-slate-900/60 hover:bg-slate-800/80 text-[12px] font-medium text-slate-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ImageIcon className="w-4 h-4 text-slate-400" />
                  <span>
                    {slide.assets.logoUrl ? "更换应用 Logo" : "上传自定义 Logo"}
                  </span>
                </button>
              </div>

              {slide.assets.logoUrl && slides.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    applyLogoToAllSlides(slide.assets.logoUrl);
                    onNotify?.("success", `已将当前 Logo 同步至全部 ${slides.length} 页`);
                  }}
                  className="w-full h-8 rounded-lg border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-[11px] font-medium text-blue-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <CopyCheck className="w-3.5 h-3.5" />
                  <span>同步当前 Logo 到全部页面 ({slides.length})</span>
                </button>
              )}
            </div>

            {/* App Screenshot Dropzone */}
            <div className="pt-4 border-t border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {slide.layout === "diagonal-day-night"
                    ? "日间模式截图（底层）"
                    : "应用界面截图"}
                </label>
                {slide.assets.screenshotUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      updateActiveAssets({
                        screenshotUrl: null,
                        screenshotWidth: null,
                        screenshotHeight: null,
                      })
                    }
                    className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>恢复内置示例</span>
                  </button>
                )}
              </div>

              <input
                ref={screenshotInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleUploadScreenshot(file);
                  e.target.value = "";
                }}
                className="hidden"
              />

              <div
                onClick={() => screenshotInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingShot(true);
                }}
                onDragLeave={() => setIsDraggingShot(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingShot(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) void handleUploadScreenshot(file);
                }}
                className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors cursor-pointer ${
                  isDraggingShot
                    ? "border-blue-400 bg-blue-500/15"
                    : "border-slate-700/90 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-800/50"
                }`}
              >
                <UploadCloud className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <div className="text-[12px] font-medium text-slate-200">
                  点击或拖拽上传应用截图
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  支持 PNG / JPG / WebP · 窗口外框将自动贴合截图比例
                </div>
              </div>

              {slide.assets.screenshotUrl &&
                slide.assets.screenshotWidth &&
                slide.assets.screenshotHeight && (
                  <div className="px-3 py-2 rounded-lg bg-slate-900/70 border border-slate-800 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">当前截图尺寸</span>
                    <span className="font-mono text-blue-300">
                      {slide.assets.screenshotWidth} ×{" "}
                      {slide.assets.screenshotHeight} (
                      {(
                        slide.assets.screenshotWidth /
                        slide.assets.screenshotHeight
                      ).toFixed(2)}
                      :1)
                    </span>
                  </div>
                )}
            </div>

            {/* Optional Secondary Screenshot for Diagonal Day/Night & Multi-Window Cascade */}
            {(slide.layout === "diagonal-day-night" ||
              slide.layout === "multi-window-cascade") && (
              <div className="pt-4 border-t border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {slide.layout === "diagonal-day-night"
                      ? "夜间模式截图（对角顶层 · 可选）"
                      : "背景副窗口截图（叠影后层 · 可选）"}
                  </label>
                  {slide.assets.darkScreenshotUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveAssets({ darkScreenshotUrl: null })
                      }
                      className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>清除</span>
                    </button>
                  )}
                </div>

                <input
                  ref={darkScreenshotInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleUploadDarkScreenshot(file);
                    e.target.value = "";
                  }}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => darkScreenshotInputRef.current?.click()}
                  className="w-full h-10 rounded-lg border border-slate-700/80 bg-slate-900/60 hover:bg-slate-800/80 text-[12px] font-medium text-slate-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4 text-amber-300" />
                  <span>
                    {slide.assets.darkScreenshotUrl
                      ? slide.layout === "diagonal-day-night"
                        ? "更换夜间模式截图"
                        : "更换背景副窗口截图"
                      : slide.layout === "diagonal-day-night"
                        ? "上传暗色/夜间模式截图"
                        : "上传背景副窗口截图"}
                  </span>
                </button>
                <p className="text-[10px] text-slate-400 leading-snug">
                  {slide.layout === "diagonal-day-night"
                    ? "未上传自定义截图时，自动展示内置「暖纸日间 / 黑曜夜间」书籍排版对角对比示例。"
                    : "未上传副窗口截图时，自动搭配内置互补示例界面形成双窗景深叠影。"}
                </p>
              </div>
            )}

            {/* Built-in Placeholder UI Selector */}
            {!slide.assets.screenshotUrl &&
              slide.layout !== "diagonal-day-night" && (
              <div className="space-y-2">
                <span className="block text-[11px] font-medium text-slate-300">
                  内置占位示例界面（未上传截图时展示）
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "workspace", label: "工作台" },
                      { id: "analytics", label: "数据看板" },
                      { id: "command", label: "命令面板" },
                    ] as { id: MockupVariant; label: string }[]
                  ).map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() =>
                        updateActiveAssets({ mockupVariant: v.id })
                      }
                      className={`h-8 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                        slide.assets.mockupVariant === v.id
                          ? "bg-blue-600/20 border-blue-500 text-blue-200"
                          : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
