"use client";

import React from "react";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { BrandBadge, EditableText, TagList } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

export const BottomCaptionEditorialTemplate: React.FC<TemplateProps> = ({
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

  const padX = isSquare ? "px-14" : isPortrait ? "px-20" : "px-24";
  const padTop = isSquare ? "pt-12" : isPortrait ? "pt-20" : "pt-14";
  const padBottom = isSquare ? "pb-12" : isPortrait ? "pb-24" : "pb-14";
  const baseTitleSize = isPortrait ? 80 : isSquare ? 50 : 58;
  const baseSubSize = isPortrait ? 28 : isSquare ? 20 : 23;
  const slotW = isPortrait ? 1280 : isSquare ? 960 : 1540;
  const slotH = isPortrait ? 1280 : isSquare ? 620 : 650;
  const centered = isPortrait || isSquare;

  return (
    <div
      className={`relative z-10 w-full h-full flex flex-col justify-between ${padX} ${padTop} ${padBottom} gap-9`}
    >
      <div className="flex-1 w-full min-h-0 flex items-center justify-center">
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

      <div
        className={`flex ${
          centered
            ? "flex-col items-center text-center gap-4"
            : "items-end justify-between gap-12"
        } shrink-0`}
      >
        <div
          className={`flex flex-col gap-3.5 ${
            centered ? "items-center" : "max-w-[1040px]"
          }`}
        >
          <BrandBadge
            slide={slide}
            tokens={tokens}
            centered={centered}
            interactive={interactive}
            onUpdateCopy={onUpdateCopy}
          />
          <EditableText
            as="h1"
            multiline
            value={slide.copy.title}
            onSave={saveTitle}
            interactive={interactive}
            className={`font-extrabold tracking-tight leading-[1.1] whitespace-pre-line ${
              centered ? "text-center" : ""
            }`}
            style={{
              color: tokens.primaryTextColor,
              fontSize: `${Math.round(baseTitleSize * titleScale)}px`,
            }}
          />
        </div>

        <div
          className={`flex flex-col gap-4 ${
            centered
              ? "items-center max-w-[960px]"
              : "items-end text-right max-w-[560px]"
          }`}
        >
          <EditableText
            as="p"
            multiline
            value={slide.copy.subtitle}
            onSave={saveSubtitle}
            interactive={interactive}
            className={`leading-relaxed ${centered ? "text-center" : "text-right"}`}
            style={{
              color: tokens.secondaryTextColor,
              fontSize: `${Math.round(baseSubSize * titleScale)}px`,
            }}
          />
          <TagList
            tags={slide.copy.tags}
            tokens={tokens}
            centered={centered}
            interactive={interactive}
            onUpdateCopy={onUpdateCopy}
          />
        </div>
      </div>
    </div>
  );
};
