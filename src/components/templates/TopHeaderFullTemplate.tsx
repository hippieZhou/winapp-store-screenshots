"use client";

import React from "react";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { BrandBadge, EditableText } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

export const TopHeaderFullTemplate: React.FC<TemplateProps> = ({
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
  const padTop = isSquare ? "pt-12" : isPortrait ? "pt-24" : "pt-16";
  const padBottom = isSquare ? "pb-10" : isPortrait ? "pb-20" : "pb-14";
  const baseTitleSize = isPortrait ? 82 : isSquare ? 52 : 62;
  const baseSubSize = isPortrait ? 28 : isSquare ? 20 : 24;
  const slotW = isPortrait ? 1280 : isSquare ? 960 : 1540;
  const slotH = isPortrait ? 1320 : isSquare ? 640 : 660;

  return (
    <div
      className={`relative z-10 w-full h-full flex flex-col items-center ${padX} ${padTop} ${padBottom} gap-9`}
    >
      <div className="flex flex-col items-center text-center gap-4 max-w-[1280px] w-full">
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
          className="font-extrabold tracking-tight leading-[1.12] whitespace-pre-line text-center"
          style={{
            color: tokens.primaryTextColor,
            fontSize: `${Math.round(baseTitleSize * titleScale)}px`,
          }}
        />
        <EditableText
          as="p"
          multiline
          value={slide.copy.subtitle}
          onSave={saveSubtitle}
          interactive={interactive}
          className="leading-relaxed max-w-[1020px] text-center"
          style={{
            color: tokens.secondaryTextColor,
            fontSize: `${Math.round(baseSubSize * titleScale)}px`,
          }}
        />
      </div>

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
    </div>
  );
};
