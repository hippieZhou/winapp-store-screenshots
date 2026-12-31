"use client";

import React from "react";
import { MockupVariant } from "@/types/schema";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { WindowsFrame } from "../WindowsFrame";
import { BrandBadge, EditableText, TagList } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

function getCompanionMockup(primary: MockupVariant): MockupVariant {
  if (primary === "workspace") return "analytics";
  if (primary === "analytics") return "command";
  return "workspace";
}

export const MultiWindowCascadeTemplate: React.FC<TemplateProps> = ({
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

  const companionVariant = getCompanionMockup(slide.assets.mockupVariant);
  const secondaryShot = slide.assets.darkScreenshotUrl ?? null;

  if (isPortrait) {
    return (
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-20 pt-24 pb-20 gap-12">
        <div className="flex flex-col gap-6 shrink-0">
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
            className="font-extrabold tracking-tight leading-[1.1] whitespace-pre"
            style={{
              color: tokens.primaryTextColor,
              fontSize: `${Math.round(82 * titleScale)}px`,
            }}
          />
          <EditableText
            as="p"
            multiline
            value={slide.copy.subtitle}
            onSave={saveSubtitle}
            interactive={interactive}
            className="leading-relaxed max-w-[1040px]"
            style={{
              color: tokens.secondaryTextColor,
              fontSize: `${Math.round(28 * titleScale)}px`,
            }}
          />
          <TagList
            tags={slide.copy.tags}
            tokens={tokens}
            interactive={interactive}
            onUpdateCopy={onUpdateCopy}
          />
        </div>

        <div className="relative flex-1 min-h-0 w-full flex items-end justify-start">
          {/* Background Secondary Companion Window */}
          <div
            className="pointer-events-none absolute right-0 top-0 opacity-75"
            style={{
              width: "1020px",
              height: "680px",
              transform: "scale(0.94)",
              transformOrigin: "top right",
            }}
          >
            <WindowsFrame
              cornerStyle={slide.window.cornerStyle}
              shadowIntensity="soft"
              screenshotUrl={secondaryShot}
              mockupVariant={companionVariant}
              className="w-full h-full"
            />
          </div>

          {/* Foreground Primary Interactive Window */}
          <div className="relative z-10">
            <InteractiveWindowSlot
              boxWidth={1100}
              boxHeight={760}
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
  }

  if (isSquare) {
    return (
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-14 pt-13 pb-12 gap-7">
        <div className="flex flex-col gap-3.5 shrink-0">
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
            className="font-extrabold tracking-tight leading-[1.12] whitespace-pre"
            style={{
              color: tokens.primaryTextColor,
              fontSize: `${Math.round(50 * titleScale)}px`,
            }}
          />
          <EditableText
            as="p"
            multiline
            value={slide.copy.subtitle}
            onSave={saveSubtitle}
            interactive={interactive}
            className="leading-relaxed"
            style={{
              color: tokens.secondaryTextColor,
              fontSize: `${Math.round(20 * titleScale)}px`,
            }}
          />
        </div>

        <div className="relative flex-1 min-h-0 w-full flex items-end justify-start">
          <div
            className="pointer-events-none absolute right-0 top-0 opacity-75"
            style={{
              width: "760px",
              height: "460px",
            }}
          >
            <WindowsFrame
              cornerStyle={slide.window.cornerStyle}
              shadowIntensity="soft"
              screenshotUrl={secondaryShot}
              mockupVariant={companionVariant}
              className="w-full h-full"
            />
          </div>

          <div className="relative z-10">
            <InteractiveWindowSlot
              boxWidth={800}
              boxHeight={500}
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
  }

  return (
    <div className="relative z-10 w-full h-full flex items-center px-20 py-16 gap-12">
      {/* Left Copy Column */}
      <div className="w-[37%] shrink-0 flex flex-col gap-7">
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
          className="font-extrabold tracking-tight leading-[1.12] whitespace-pre"
          style={{
            color: tokens.primaryTextColor,
            fontSize: `${Math.round(64 * titleScale)}px`,
          }}
        />
        <EditableText
          as="p"
          multiline
          value={slide.copy.subtitle}
          onSave={saveSubtitle}
          interactive={interactive}
          className="leading-relaxed"
          style={{
            color: tokens.secondaryTextColor,
            fontSize: `${Math.round(24 * titleScale)}px`,
          }}
        />
        <div className="pt-1">
          <TagList
            tags={slide.copy.tags}
            tokens={tokens}
            interactive={interactive}
            onUpdateCopy={onUpdateCopy}
          />
        </div>
      </div>

      {/* Right Layered Dual-Window Cascade */}
      <div className="relative flex-1 h-full flex items-end justify-start pb-6">
        {/* Rear Secondary Window */}
        <div
          className="pointer-events-none absolute right-0 top-6 opacity-72"
          style={{
            width: "860px",
            height: "560px",
          }}
        >
          <WindowsFrame
            cornerStyle={slide.window.cornerStyle}
            shadowIntensity="soft"
            screenshotUrl={secondaryShot}
            mockupVariant={companionVariant}
            className="w-full h-full"
          />
        </div>

        {/* Front Primary Interactive Window */}
        <div className="relative z-10">
          <InteractiveWindowSlot
            boxWidth={920}
            boxHeight={620}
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
