"use client";

import React, { forwardRef } from "react";
import {
  BACKGROUND_IMAGE_PRESETS,
  BACKGROUND_PRESETS,
  isHexColorDark,
} from "@/data/presets";
import {
  BentoCardItem,
  CanvasPreset,
  SlideConfig,
  SlideCopyConfig,
  SlideWindowConfig,
} from "@/types/schema";
import { InteractiveWindowSlot } from "./InteractiveWindowSlot";
import { TEMPLATE_REGISTRY, TemplateThemeTokens } from "./templates";

export interface CanvasRendererProps {
  slide: SlideConfig;
  preset: CanvasPreset;
  interactive?: boolean;
  previewScale?: number;
  onUpdateWindow?: (partial: Partial<SlideWindowConfig>) => void;
  onUpdateCopy?: (partial: Partial<SlideCopyConfig>) => void;
  onUpdateBentoCard?: (
    cardId: string,
    partial: Partial<Omit<BentoCardItem, "id">>
  ) => void;
}

export function resolveSlideBackground(slide: SlideConfig): {
  fallbackColor: string;
  backgroundCss: string;
  glowCss?: string;
  imageSrc?: string;
  isDark: boolean;
} {
  const { background } = slide;

  if (background.mode === "image") {
    const imgPreset =
      BACKGROUND_IMAGE_PRESETS[background.imageId] ??
      BACKGROUND_IMAGE_PRESETS["win11-anniversary-dark"];
    return {
      fallbackColor: imgPreset.fallbackColor,
      backgroundCss: imgPreset.fallbackColor,
      imageSrc: imgPreset.src,
      isDark: imgPreset.isDark,
    };
  }

  if (background.mode === "custom-solid") {
    return {
      fallbackColor: background.solidColor || "#0f172a",
      backgroundCss: background.solidColor || "#0f172a",
      isDark: isHexColorDark(background.solidColor || "#0f172a"),
    };
  }

  if (background.mode === "custom-gradient") {
    const from = background.gradientFrom || "#0f172a";
    const to = background.gradientTo || "#2563eb";
    const angle = Number.isFinite(background.gradientAngle)
      ? background.gradientAngle
      : 135;
    return {
      fallbackColor: from,
      backgroundCss: `linear-gradient(${angle}deg, ${from} 0%, ${to} 100%)`,
      isDark: isHexColorDark(from),
    };
  }

  const preset =
    BACKGROUND_PRESETS[background.presetId] ??
    BACKGROUND_PRESETS["win11-bloom"];
  return {
    fallbackColor: preset.fallbackColor,
    backgroundCss: preset.backgroundCss,
    glowCss: preset.glowCss,
    isDark: preset.isDark,
  };
}

export const CanvasRenderer = forwardRef<HTMLDivElement, CanvasRendererProps>(
  function CanvasRenderer(
    {
      slide,
      preset,
      interactive = false,
      previewScale = 1,
      onUpdateWindow,
      onUpdateCopy,
      onUpdateBentoCard,
    },
    ref
  ) {
    const bg = resolveSlideBackground(slide);
    const isPortrait = preset.height > preset.width;
    const isSquare = preset.width === preset.height;

    const useLightText = slide.copy.hideCopy
      ? bg.isDark
      : slide.copy.textColorMode === "light"
        ? true
        : slide.copy.textColorMode === "dark"
          ? false
          : bg.isDark;

    const tokens: TemplateThemeTokens = {
      useLightText,
      primaryTextColor: useLightText ? "#ffffff" : "#0f172a",
      secondaryTextColor: useLightText
        ? "rgba(226, 232, 240, 0.84)"
        : "rgba(51, 65, 85, 0.84)",
      badgeBg: useLightText
        ? "rgba(255, 255, 255, 0.12)"
        : "rgba(15, 23, 42, 0.07)",
      badgeBorder: useLightText
        ? "rgba(255, 255, 255, 0.2)"
        : "rgba(15, 23, 42, 0.12)",
      acrylicCardBg: useLightText
        ? "rgba(255, 255, 255, 0.09)"
        : "rgba(255, 255, 255, 0.72)",
      acrylicCardBorder: useLightText
        ? "rgba(255, 255, 255, 0.18)"
        : "rgba(15, 23, 42, 0.1)",
    };

    const TemplateComponent =
      TEMPLATE_REGISTRY[slide.layout] ?? TEMPLATE_REGISTRY["split-left-right"];

    return (
      <div
        ref={ref}
        data-export-canvas="true"
        className="relative overflow-hidden select-none"
        style={{
          width: `${preset.width}px`,
          height: `${preset.height}px`,
          backgroundColor: bg.backgroundCss.startsWith("linear-gradient")
            ? bg.fallbackColor
            : bg.backgroundCss,
          backgroundImage: bg.backgroundCss.startsWith("linear-gradient")
            ? bg.backgroundCss
            : "none",
          fontFamily:
            '"Inter", "Segoe UI Variable", "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif',
        }}
      >
        {/* Optional Wallpaper Image Layer */}
        {bg.imageSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={bg.imageSrc}
            alt="Background Wallpaper"
            draggable={false}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover select-none"
          />
        )}

        {/* Optional Fluent Radial Glow Layer */}
        {bg.glowCss && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: bg.glowCss }}
          />
        )}

        {/* Subtle Architectural Grid Overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: useLightText
              ? "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)"
              : "linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {slide.copy.hideCopy && slide.layout !== "diagonal-day-night" ? (
          <div className="relative z-10 w-full h-full flex items-center justify-center p-16">
            <InteractiveWindowSlot
              boxWidth={Math.round(preset.width * 0.86)}
              boxHeight={Math.round(preset.height * 0.84)}
              tilt3D={slide.layout === "hero-3d-tilt"}
              bleedBottom={slide.layout === "poster-spotlight"}
              windowConfig={slide.window}
              assets={slide.assets}
              interactive={interactive}
              previewScale={previewScale}
              onUpdateWindow={onUpdateWindow}
            />
          </div>
        ) : (
          <TemplateComponent
            slide={slide}
            isPortrait={isPortrait}
            isSquare={isSquare}
            tokens={tokens}
            interactive={interactive}
            previewScale={previewScale}
            onUpdateWindow={onUpdateWindow}
            onUpdateCopy={onUpdateCopy}
            onUpdateBentoCard={onUpdateBentoCard}
          />
        )}
      </div>
    );
  }
);
