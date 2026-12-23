"use client";

import React from "react";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { BrandBadge, EditableText, TagList } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

export const SplitLeftRightTemplate: React.FC<TemplateProps> = ({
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

  if (isPortrait) {
    return (
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-20 pt-24 pb-20 gap-14">
        <div className="flex flex-col gap-7">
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
            className="font-extrabold tracking-tight leading-[1.1] whitespace-pre-line"
            style={{
              color: tokens.primaryTextColor,
              fontSize: `${Math.round(86 * titleScale)}px`,
            }}
          />
          <EditableText
            as="p"
            multiline
            value={slide.copy.subtitle}
            onSave={saveSubtitle}
            interactive={interactive}
            className="leading-relaxed font-normal max-w-[1040px]"
            style={{
              color: tokens.secondaryTextColor,
              fontSize: `${Math.round(30 * titleScale)}px`,
            }}
          />
          <TagList
            tags={slide.copy.tags}
            tokens={tokens}
            interactive={interactive}
            onUpdateCopy={onUpdateCopy}
          />
        </div>
        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={1280}
            boxHeight={1080}
            windowConfig={slide.window}
            assets={slide.assets}
            interactive={interactive}
            previewScale={previewScale}
            onUpdateWindow={onUpdateWindow}
          />
        </div>
      </div>
    );
  }

  if (isSquare) {
    return (
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-14 pt-14 pb-12 gap-8">
        <div className="flex flex-col gap-4">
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
            className="font-extrabold tracking-tight leading-[1.12] whitespace-pre-line"
            style={{
              color: tokens.primaryTextColor,
              fontSize: `${Math.round(54 * titleScale)}px`,
            }}
          />
          <EditableText
            as="p"
            multiline
            value={slide.copy.subtitle}
            onSave={saveSubtitle}
            interactive={interactive}
            className="leading-relaxed font-normal"
            style={{
              color: tokens.secondaryTextColor,
              fontSize: `${Math.round(21 * titleScale)}px`,
            }}
          />
        </div>
        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={960}
            boxHeight={620}
            windowConfig={slide.window}
            assets={slide.assets}
            interactive={interactive}
            previewScale={previewScale}
            onUpdateWindow={onUpdateWindow}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 w-full h-full flex items-center px-20 py-16 gap-14">
      <div className="w-[38%] shrink-0 flex flex-col gap-7">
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
          className="font-extrabold tracking-tight leading-[1.12] whitespace-pre-line"
          style={{
            color: tokens.primaryTextColor,
            fontSize: `${Math.round(68 * titleScale)}px`,
          }}
        />
        <EditableText
          as="p"
          multiline
          value={slide.copy.subtitle}
          onSave={saveSubtitle}
          interactive={interactive}
          className="leading-relaxed font-normal"
          style={{
            color: tokens.secondaryTextColor,
            fontSize: `${Math.round(25 * titleScale)}px`,
          }}
        />
        <div className="pt-2">
          <TagList
            tags={slide.copy.tags}
            tokens={tokens}
            interactive={interactive}
            onUpdateCopy={onUpdateCopy}
          />
        </div>
      </div>

      <div className="flex-1 h-full flex items-center justify-center">
        <InteractiveWindowSlot
          boxWidth={1030}
          boxHeight={760}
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
