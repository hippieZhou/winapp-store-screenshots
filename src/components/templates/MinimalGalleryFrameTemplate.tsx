"use client";

import React from "react";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { BrandBadge, EditableText, TagList } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

export const MinimalGalleryFrameTemplate: React.FC<TemplateProps> = ({
  slide,
  isPortrait,
  isSquare,
  tokens,
  interactive,
  previewScale,
  onUpdateWindow,
  onUpdateCopy,
}) => {
  const titleScale = slide.copy.titleScale || 1;
  const saveTitle = onUpdateCopy
    ? (title: string) => onUpdateCopy({ title })
    : undefined;
  const saveSubtitle = onUpdateCopy
    ? (subtitle: string) => onUpdateCopy({ subtitle })
    : undefined;

  const frameBorder = tokens.useLightText
    ? "rgba(255, 255, 255, 0.16)"
    : "rgba(15, 23, 42, 0.14)";
  const innerMatBg = tokens.useLightText
    ? "rgba(255, 255, 255, 0.045)"
    : "rgba(255, 255, 255, 0.56)";
  const hairline = tokens.useLightText
    ? "rgba(255, 255, 255, 0.12)"
    : "rgba(15, 23, 42, 0.1)";

  const outerPad = isSquare ? "p-10" : isPortrait ? "p-14" : "p-14";
  const innerPad = isSquare ? "p-8" : isPortrait ? "p-12" : "px-14 py-11";
  const titleSize = isPortrait ? 72 : isSquare ? 44 : 52;
  const subSize = isPortrait ? 25 : isSquare ? 18 : 21;
  const slotW = isPortrait ? 1160 : isSquare ? 860 : 1460;
  const slotH = isPortrait ? 1120 : isSquare ? 530 : 590;

  return (
    <div className={`relative z-10 w-full h-full ${outerPad}`}>
      {/* Architectural Swiss Gallery Outer Frame */}
      <div
        className={`w-full h-full rounded-[20px] flex flex-col justify-between ${innerPad} gap-7`}
        style={{
          backgroundColor: innerMatBg,
          border: `1px solid ${frameBorder}`,
          boxShadow: tokens.useLightText
            ? "0 28px 80px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12)"
            : "0 24px 64px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        }}
      >
        {/* Top Swiss Editorial Header Bar */}
        <div
          className={`flex ${
            isPortrait || isSquare
              ? "flex-col gap-4"
              : "items-end justify-between gap-10"
          } pb-6 shrink-0`}
          style={{ borderBottom: `1px solid ${hairline}` }}
        >
          <div className="flex flex-col gap-3.5">
            <BrandBadge
              slide={slide}
              tokens={tokens}
              interactive={interactive}
              onUpdateCopy={onUpdateCopy}
            />
            <EditableText
              as="h1"
              multiline
              value={slide.copy.title}
              onSave={saveTitle}
              interactive={interactive}
              className="font-bold tracking-tight leading-[1.12] whitespace-pre"
              style={{
                color: tokens.primaryTextColor,
                fontSize: `${Math.round(titleSize * titleScale)}px`,
              }}
            />
          </div>

          <div
            className={`flex flex-col gap-3.5 ${
              isPortrait || isSquare
                ? "items-start"
                : "items-end text-right max-w-[560px]"
            }`}
          >
            <EditableText
              as="p"
              multiline
              value={slide.copy.subtitle}
              onSave={saveSubtitle}
              interactive={interactive}
              className={`leading-relaxed ${
                isPortrait || isSquare ? "" : "text-right"
              }`}
              style={{
                color: tokens.secondaryTextColor,
                fontSize: `${Math.round(subSize * titleScale)}px`,
              }}
            />
            {!isSquare && (
              <TagList
                tags={slide.copy.tags}
                tokens={tokens}
                interactive={interactive}
                onUpdateCopy={onUpdateCopy}
              />
            )}
          </div>
        </div>

        {/* Mounted Gallery Window Stage */}
        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={slotW}
            boxHeight={slotH}
            windowConfig={slide.window}
            assets={slide.assets}
            interactive={interactive}
            previewScale={previewScale}
            onUpdateWindow={onUpdateWindow}
          />
        </div>
      </div>
    </div>
  );
};
