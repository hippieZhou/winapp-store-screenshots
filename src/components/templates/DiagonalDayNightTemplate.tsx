"use client";

import React, { useId, useRef, useState } from "react";
import { BookOpen, GripHorizontal, Moon, Sun } from "lucide-react";
import { BrandBadge, EditableText } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

interface EditorialBookPageProps {
  theme: "day" | "night";
  compact: boolean;
}

/**
 * Pixel-identical Chinese editorial book spread rendered in both Paper Light (day)
 * and Obsidian Dark (night) layers so the diagonal clip-path slices cleanly
 * through typography with zero layout shift or color-bleed.
 */
const EditorialBookPage: React.FC<EditorialBookPageProps> = ({
  theme,
  compact,
}) => {
  const isDay = theme === "day";

  const bg = isDay ? "#F7F3E8" : "#120C0A";
  const textPrimary = isDay ? "#181412" : "#EFEAE2";
  const textSecondary = isDay ? "#5C554B" : "#9B9186";
  const divider = isDay ? "#E2DDD0" : "#2A221E";
  const accent = isDay ? "#8C6A3E" : "#D4AF7A";
  const chipBg = isDay ? "rgba(24, 20, 18, 0.045)" : "rgba(239, 234, 226, 0.06)";
  const dropCapBg = isDay
    ? "rgba(140, 106, 62, 0.09)"
    : "rgba(212, 175, 122, 0.11)";

  const padX = compact ? "px-10" : "px-16";
  const padY = compact ? "py-7" : "py-10";

  return (
    <div
      className="w-full h-full flex flex-col justify-between select-none overflow-hidden"
      style={{
        backgroundColor: bg,
        color: textPrimary,
        fontFamily: "var(--font-serif)",
      }}
    >
      {/* Top Minimal Reading Chrome */}
      <div
        className={`flex items-center justify-between ${padX} ${
          compact ? "pt-6 pb-4" : "pt-8 pb-5"
        }`}
        style={{
          borderBottom: `1px solid ${divider}`,
          fontFamily: "var(--font-sans)",
        }}
      >
        <div className="flex items-center gap-3">
          <BookOpen
            className={compact ? "w-4 h-4" : "w-5 h-5"}
            style={{ color: accent }}
          />
          <span
            className={`${
              compact ? "text-[12px]" : "text-[14px]"
            } font-medium tracking-[0.14em]`}
            style={{ color: textSecondary }}
          >
            第四章 · 光影与阅读的秩序
          </span>
        </div>

        <div
          className={`flex items-center gap-2 ${
            compact ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-[12px]"
          } rounded-full font-medium tracking-wide`}
          style={{
            backgroundColor: chipBg,
            color: textSecondary,
            border: `1px solid ${divider}`,
          }}
        >
          {isDay ? (
            <>
              <Sun className="w-3.5 h-3.5" style={{ color: accent }} />
              <span>暖纸日间</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" style={{ color: accent }} />
              <span>黑曜夜间</span>
            </>
          )}
        </div>
      </div>

      {/* Main Book Editorial Content */}
      <div
        className={`flex-1 flex flex-col justify-center ${padX} ${padY} ${
          compact ? "gap-4" : "gap-6"
        }`}
      >
        <div className="flex flex-col items-center text-center gap-2.5">
          <span
            className={`${
              compact ? "text-[11px]" : "text-[13px]"
            } tracking-[0.26em] font-medium`}
            style={{ color: accent, fontFamily: "var(--font-sans)" }}
          >
            数字工艺与排版美学随笔
          </span>
          <h2
            className={`${
              compact ? "text-[34px]" : "text-[46px]"
            } font-semibold tracking-[0.04em] leading-[1.2]`}
            style={{ color: textPrimary }}
          >
            静谧界面的赞歌
          </h2>
          <p
            className={`${
              compact ? "text-[14px]" : "text-[16px]"
            } tracking-[0.08em]`}
            style={{ color: textSecondary }}
          >
            林清秋 著 &nbsp;·&nbsp; 二〇二六 秋季典藏版
          </p>
        </div>

        {/* Ornamental Hairline Divider */}
        <div className="flex items-center justify-center gap-4 my-0.5">
          <div className="h-[1px] flex-1" style={{ backgroundColor: divider }} />
          <span
            className="text-[12px] tracking-[0.35em]"
            style={{ color: accent }}
          >
            ✦
          </span>
          <div className="h-[1px] flex-1" style={{ backgroundColor: divider }} />
        </div>

        {/* Two-Column Chinese Literary Prose */}
        <div
          className={`grid ${
            compact ? "grid-cols-1 gap-4" : "grid-cols-2 gap-10"
          } ${compact ? "text-[16px]" : "text-[19px]"} leading-[1.95]`}
        >
          <p className="text-justify">
            <span
              className="float-left mr-3 mt-1 px-2.5 py-1 font-semibold leading-none"
              style={{
                fontSize: compact ? "34px" : "44px",
                color: accent,
                backgroundColor: dropCapBg,
                border: `1px solid ${divider}`,
              }}
            >
              暮
            </span>
            色初临之际，一页排版考究的文字总能带来难得的沉静。当温润的米白纸张缓缓过渡为深邃的黑曜暗墨，双眼不再与屏幕的刺目眩光对抗；思绪随之沉入衬线笔画的起承转合、克制的留白比例与恰到好处的行距之中。
          </p>

          {!compact && (
            <div className="flex flex-col justify-between gap-4">
              <p className="text-justify">
                真正出色的阅读体验，从不是生硬的黑白反色，而是在日光暖纸与深夜暗墨之间精密校准对比度与色温，让每一个标点、破折号与页脚注记，在白昼与午夜同样保有纸质典籍般的沉稳质感。
              </p>
              <blockquote
                className="pl-4 text-[17px] leading-[1.8]"
                style={{
                  borderLeft: `2px solid ${accent}`,
                  color: textSecondary,
                }}
              >
                「好的排版宛如一只水晶高脚杯——在日光下悄然隐身，在静夜里温润发光。」
              </blockquote>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Book Folio & Reading Progress */}
      <div
        className={`flex items-center justify-between ${padX} ${
          compact ? "py-4" : "py-5"
        }`}
        style={{
          borderTop: `1px solid ${divider}`,
          fontFamily: "var(--font-sans)",
          color: textSecondary,
        }}
      >
        <span className="text-[12px] tracking-wider">第 142 页 / 共 318 页</span>
        <div className="flex items-center gap-3 w-48">
          <div
            className="flex-1 h-[3px] rounded-full overflow-hidden"
            style={{ backgroundColor: divider }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: "44.6%", backgroundColor: accent }}
            />
          </div>
          <span className="text-[11px] font-mono">45%</span>
        </div>
        <span className="text-[12px] tracking-wider">剩余约 14 分钟</span>
      </div>
    </div>
  );
};

export const DiagonalDayNightTemplate: React.FC<TemplateProps> = ({
  slide,
  isPortrait,
  isSquare,
  tokens,
  interactive,
  previewScale,
  onUpdateWindow,
  onUpdateCopy,
}) => {
  const uid = useId();
  const silkCyanId = `${uid}-silk-cyan`;
  const silkGoldId = `${uid}-silk-gold`;
  const seamGradId = `${uid}-seam-grad`;

  const cardRef = useRef<HTMLDivElement>(null);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const hideCopy = Boolean(slide.copy.hideCopy);
  const titleScale = slide.copy.titleScale || 1;
  const saveTitle = onUpdateCopy
    ? (title: string) => onUpdateCopy({ title })
    : undefined;
  const saveSubtitle = onUpdateCopy
    ? (subtitle: string) => onUpdateCopy({ subtitle })
    : undefined;

  const split = clamp(slide.window.diagonalSplit ?? 52, 15, 85);
  const slant = clamp(slide.window.diagonalSlant ?? 16, -30, 30);
  const topX = clamp(split + slant, 0, 100);
  const bottomX = clamp(split - slant, 0, 100);

  const scale = slide.window.scale || 1;
  const offsetX = slide.window.offsetX ?? 0;
  const offsetY = slide.window.offsetY ?? 0;
  const borderRadius = slide.window.cornerStyle === "rounded" ? "10px" : "2px";

  const boxShadow =
    slide.window.shadowIntensity === "none"
      ? "none"
      : slide.window.shadowIntensity === "soft"
        ? "0 20px 52px rgba(0, 0, 0, 0.45)"
        : tokens.useLightText
          ? "0 32px 80px rgba(0, 0, 0, 0.85), 0 8px 24px rgba(0, 0, 0, 0.55)"
          : "0 28px 70px rgba(15, 23, 42, 0.24), 0 8px 24px rgba(15, 23, 42, 0.14)";

  // Card dimensions tailored to each Store canvas aspect ratio
  const cardWidth = hideCopy
    ? isPortrait
      ? 1240
      : isSquare
        ? 920
        : 1520
    : isPortrait
      ? 1240
      : isSquare
        ? 900
        : 1280;

  const cardHeight = hideCopy
    ? isPortrait
      ? 1360
      : isSquare
        ? 680
        : 920
    : isPortrait
      ? 1120
      : isSquare
        ? 580
        : 740;

  const compactBook = isSquare || (!hideCopy && isPortrait);

  const handleSplitPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!interactive || !onUpdateWindow || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const cardEl = cardRef.current;
    if (!cardEl) return;

    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    setIsDraggingSplit(true);

    const updateFromClientX = (clientX: number) => {
      const rect = cardEl.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      onUpdateWindow({ diagonalSplit: Math.round(clamp(pct, 15, 85)) });
    };

    const onPointerMove = (ev: PointerEvent) => {
      updateFromClientX(ev.clientX);
    };

    const onPointerUp = (ev: PointerEvent) => {
      target.releasePointerCapture(ev.pointerId);
      setIsDraggingSplit(false);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const chromeInvScale = 1 / Math.max(0.18, previewScale * scale);
  const isDarkCanvas = tokens.useLightText;

  return (
    <div className="relative z-10 w-full h-full overflow-hidden">
      {/* Outer Ambient Aurora Silk Glow Layer (adapts gracefully to light vs dark canvas) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {isDarkCanvas && (
          <>
            {/* Bottom-left deep cyan-blue silk orb */}
            <div
              className="absolute -bottom-[14%] -left-[10%] w-[58%] h-[58%] rounded-full blur-[110px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(13, 74, 88, 0.72) 0%, rgba(13, 74, 88, 0.25) 55%, transparent 78%)",
              }}
            />
            {/* Lower-center dark emerald orb */}
            <div
              className="absolute -bottom-[18%] left-[28%] w-[52%] h-[50%] rounded-full blur-[110px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(10, 54, 58, 0.68) 0%, rgba(10, 54, 58, 0.2) 55%, transparent 78%)",
              }}
            />
            {/* Top-right subtle warm amber gold orb */}
            <div
              className="absolute -top-[12%] -right-[8%] w-[46%] h-[46%] rounded-full blur-[110px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(89, 66, 30, 0.45) 0%, rgba(89, 66, 30, 0.14) 55%, transparent 78%)",
              }}
            />
          </>
        )}

        {/* Delicate SVG Silk Bezier Ribbons & 4-Point Star Glint Anchors */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={silkCyanId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
              <stop
                offset="45%"
                stopColor={isDarkCanvas ? "#38BDF8" : "#0284C7"}
                stopOpacity="0.85"
              />
              <stop offset="100%" stopColor="#D4AF7A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={silkGoldId} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E5C07B" stopOpacity="0" />
              <stop
                offset="50%"
                stopColor={isDarkCanvas ? "#D4AF7A" : "#B45309"}
                stopOpacity="0.7"
              />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M -120 880 C 320 620, 680 980, 1180 420 C 1480 90, 1740 160, 2040 40"
            stroke={`url(#${silkCyanId})`}
            strokeWidth="1.4"
            strokeOpacity={isDarkCanvas ? "0.16" : "0.12"}
          />
          <path
            d="M -80 980 C 440 760, 860 1040, 1340 540 C 1620 250, 1820 310, 2060 190"
            stroke={`url(#${silkGoldId})`}
            strokeWidth="1.2"
            strokeOpacity={isDarkCanvas ? "0.15" : "0.11"}
          />
          <path
            d="M 180 -60 C 480 280, 260 660, 760 880 C 1180 1060, 1620 840, 1980 680"
            stroke={`url(#${silkCyanId})`}
            strokeWidth="1"
            strokeOpacity={isDarkCanvas ? "0.12" : "0.09"}
          />

          {/* 4-point star glint anchors */}
          {[
            { x: 196, y: 174, s: 10, o: 0.55, c: isDarkCanvas ? "#BAE6FD" : "#0284C7" },
            { x: 1710, y: 146, s: 12, o: 0.65, c: isDarkCanvas ? "#FDE68A" : "#B45309" },
            { x: 168, y: 892, s: 9, o: 0.5, c: isDarkCanvas ? "#99F6E4" : "#0D9488" },
            { x: 1764, y: 868, s: 11, o: 0.55, c: isDarkCanvas ? "#BAE6FD" : "#0284C7" },
          ].map((star, idx) => (
            <g
              key={idx}
              transform={`translate(${star.x}, ${star.y})`}
              opacity={isDarkCanvas ? star.o : star.o * 0.55}
            >
              <line
                x1={-star.s}
                y1="0"
                x2={star.s}
                y2="0"
                stroke={star.c}
                strokeWidth="1.2"
              />
              <line
                x1="0"
                y1={-star.s}
                x2="0"
                y2={star.s}
                stroke={star.c}
                strokeWidth="1.2"
              />
              <circle
                cx="0"
                cy="0"
                r="1.8"
                fill={isDarkCanvas ? "#ffffff" : star.c}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Main Content Layout */}
      <div
        className={`relative z-10 w-full h-full flex flex-col items-center justify-center ${
          hideCopy
            ? "p-12"
            : isPortrait
              ? "px-20 py-20 gap-12"
              : isSquare
                ? "px-12 py-10 gap-6"
                : "px-20 py-12 gap-7"
        }`}
      >
        {/* Optional Top Editorial Marketing Header */}
        {!hideCopy && (
          <div className="flex flex-col items-center text-center gap-3 max-w-[1260px] w-full shrink-0">
            <BrandBadge
              slide={slide}
              tokens={tokens}
              centered
              interactive={interactive}
              onUpdateCopy={onUpdateCopy}
            />
            <EditableText
              as="h1"
              multiline
              value={slide.copy.title}
              onSave={saveTitle}
              interactive={interactive}
              className="font-bold tracking-tight leading-[1.12] whitespace-pre text-center"
              style={{
                color: tokens.primaryTextColor,
                fontSize: `${Math.round(
                  (isPortrait ? 76 : isSquare ? 46 : 54) * titleScale
                )}px`,
              }}
            />
            <EditableText
              as="p"
              multiline
              value={slide.copy.subtitle}
              onSave={saveSubtitle}
              interactive={interactive}
              className="leading-relaxed max-w-[980px] text-center"
              style={{
                color: tokens.secondaryTextColor,
                fontSize: `${Math.round(
                  (isPortrait ? 26 : isSquare ? 18 : 22) * titleScale
                )}px`,
              }}
            />
          </div>
        )}

        {/* Centered Split-Diagonal Day/Night Showcase Card */}
        <div
          className="flex items-center justify-center shrink-0"
          style={{
            transform: `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <div
            ref={cardRef}
            onMouseEnter={() => interactive && setIsHovered(true)}
            onMouseLeave={() => interactive && setIsHovered(false)}
            className={`relative overflow-hidden border ${
              isDarkCanvas ? "border-white/15" : "border-slate-900/15"
            }`}
            style={{
              width: `${cardWidth}px`,
              height: `${cardHeight}px`,
              borderRadius,
              boxShadow,
            }}
          >
            {/* BOTTOM LAYER: Day / Paper Light */}
            <div className="absolute inset-0 w-full h-full">
              {slide.assets.screenshotUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.assets.screenshotUrl}
                  alt="日间模式截图"
                  draggable={false}
                  className="w-full h-full object-cover object-top block select-none pointer-events-none"
                />
              ) : (
                <EditorialBookPage theme="day" compact={compactBook} />
              )}
            </div>

            {/* TOP LAYER: Night / Obsidian Dark (Exact pixel-aligned clip-path) */}
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                clipPath: `polygon(${topX}% 0%, 100% 0%, 100% 100%, ${bottomX}% 100%)`,
              }}
            >
              {slide.assets.darkScreenshotUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.assets.darkScreenshotUrl}
                  alt="夜间模式截图"
                  draggable={false}
                  className="w-full h-full object-cover object-top block select-none pointer-events-none"
                />
              ) : slide.assets.screenshotUrl ? (
                <div className="relative w-full h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.assets.screenshotUrl}
                    alt="夜间模式模拟截图"
                    draggable={false}
                    className="w-full h-full object-cover object-top block select-none pointer-events-none"
                    style={{
                      filter: "brightness(0.72) contrast(1.12) saturate(0.85)",
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ backgroundColor: "rgba(18, 12, 10, 0.28)" }}
                  />
                </div>
              ) : (
                <EditorialBookPage theme="night" compact={compactBook} />
              )}
            </div>

            {/* Razor-Sharp Luminous Diagonal Seam Line */}
            <svg
              className="pointer-events-none absolute inset-0 w-full h-full z-20"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id={seamGradId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
                  <stop offset="50%" stopColor="rgba(212,175,122,0.85)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.45)" />
                </linearGradient>
              </defs>
              <line
                x1={topX}
                y1="0"
                x2={bottomX}
                y2="100"
                stroke={`url(#${seamGradId})`}
                strokeWidth="0.32"
              />
            </svg>

            {/* Preview-only Interactive Diagonal Drag Handle (never exported) */}
            {interactive && onUpdateWindow && (
              <button
                type="button"
                aria-label="拖拽调整日夜对角分割线"
                onPointerDown={handleSplitPointerDown}
                className={`absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0c1118]/90 border border-amber-200/45 text-amber-100 shadow-2xl backdrop-blur-md cursor-ew-resize transition-opacity ${
                  isHovered || isDraggingSplit ? "opacity-100" : "opacity-75"
                }`}
                style={{
                  left: `${split}%`,
                  transform: `translate(-50%, -50%) scale(${chromeInvScale})`,
                }}
              >
                <Sun className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <GripHorizontal className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                <Moon className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
