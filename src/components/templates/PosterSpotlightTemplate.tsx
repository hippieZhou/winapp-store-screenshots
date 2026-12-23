"use client";

import React from "react";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { BrandBadge, EditableText, TagList } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

export const PosterSpotlightTemplate: React.FC<TemplateProps> = ({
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

  const baseTitleSize = isPortrait ? 92 : isSquare ? 58 : 66;
  const baseSubSize = isPortrait ? 30 : isSquare ? 22 : 24;
  const slotW = isPortrait ? 1320 : isSquare ? 980 : 1580;
  const slotH = isPortrait ? 1360 : isSquare ? 680 : 760;

  return (
    <div
      className={`relative z-10 w-full h-full flex flex-col items-center ${
        isPortrait ? "px-20 pt-24" : isSquare ? "px-14 pt-14" : "px-24 pt-16"
      } overflow-hidden`}
    >
      <div className="flex flex-col items-center text-center gap-6 max-w-[1160px] w-full shrink-0">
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
          className="font-extrabold tracking-tight leading-[1.08] whitespace-pre-line text-center"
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
          className="leading-relaxed max-w-[960px] text-center"
          style={{
            color: tokens.secondaryTextColor,
            fontSize: `${Math.round(baseSubSize * titleScale)}px`,
          }}
        />
        <TagList
          tags={slide.copy.tags}
          tokens={tokens}
          centered
          interactive={interactive}
          onUpdateCopy={onUpdateCopy}
        />
      </div>

      {/* Bottom-bleeding spotlight window */}
      <div className="w-full flex-1 mt-12 relative flex justify-center items-start">
        <InteractiveWindowSlot
          boxWidth={slotW}
          boxHeight={slotH}
          bleedBottom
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
