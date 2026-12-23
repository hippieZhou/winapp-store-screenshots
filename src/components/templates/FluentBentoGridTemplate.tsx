"use client";

import React from "react";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { BrandBadge, EditableText } from "./TemplatePrimitives";
import { TemplateProps } from "./types";

export const FluentBentoGridTemplate: React.FC<TemplateProps> = ({
  slide,
  isPortrait,
  isSquare,
  tokens,
  interactive,
  previewScale,
  onUpdateWindow,
  onUpdateCopy,
  onUpdateBentoCard,
}) => {
  const titleScale = slide.copy.titleScale || 1;
  const cards = slide.bentoCards.slice(0, 3);
  const saveTitle = onUpdateCopy
    ? (title: string) => onUpdateCopy({ title })
    : undefined;
  const saveSubtitle = onUpdateCopy
    ? (subtitle: string) => onUpdateCopy({ subtitle })
    : undefined;

  if (isPortrait) {
    return (
      <div className="relative z-10 w-full h-full flex flex-col px-20 py-22 gap-10">
        <div className="flex flex-col gap-5">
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
              fontSize: `${Math.round(80 * titleScale)}px`,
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
              fontSize: `${Math.round(28 * titleScale)}px`,
            }}
          />
        </div>

        <div className="grid grid-cols-3 gap-6 shrink-0">
          {cards.map((card) => (
            <div
              key={card.id}
              className="rounded-3xl p-7 flex flex-col justify-between gap-3"
              style={{
                backgroundColor: tokens.acrylicCardBg,
                border: `1px solid ${tokens.acrylicCardBorder}`,
                boxShadow: "0 16px 36px rgba(0,0,0,0.12)",
              }}
            >
              <EditableText
                as="div"
                value={card.label}
                onSave={
                  onUpdateBentoCard
                    ? (label) => onUpdateBentoCard(card.id, { label })
                    : undefined
                }
                interactive={interactive}
                className="text-[20px] font-semibold"
                style={{ color: tokens.secondaryTextColor }}
              />
              <EditableText
                as="div"
                value={card.value}
                onSave={
                  onUpdateBentoCard
                    ? (value) => onUpdateBentoCard(card.id, { value })
                    : undefined
                }
                interactive={interactive}
                className="text-[48px] font-extrabold tracking-tight leading-none"
                style={{ color: tokens.primaryTextColor }}
              />
              <EditableText
                as="div"
                value={card.description}
                onSave={
                  onUpdateBentoCard
                    ? (description) =>
                        onUpdateBentoCard(card.id, { description })
                    : undefined
                }
                interactive={interactive}
                className="text-[19px] leading-snug"
                style={{ color: tokens.secondaryTextColor }}
              />
            </div>
          ))}
        </div>

        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={1280}
            boxHeight={1020}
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
      <div className="relative z-10 w-full h-full flex flex-col px-12 py-12 gap-7">
        <div className="flex flex-col gap-3">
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
              fontSize: `${Math.round(48 * titleScale)}px`,
            }}
          />
        </div>

        <div className="grid grid-cols-3 gap-4 shrink-0">
          {cards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl p-4 flex flex-col gap-1.5"
              style={{
                backgroundColor: tokens.acrylicCardBg,
                border: `1px solid ${tokens.acrylicCardBorder}`,
              }}
            >
              <EditableText
                as="div"
                value={card.label}
                onSave={
                  onUpdateBentoCard
                    ? (label) => onUpdateBentoCard(card.id, { label })
                    : undefined
                }
                interactive={interactive}
                className="text-[14px] font-medium"
                style={{ color: tokens.secondaryTextColor }}
              />
              <EditableText
                as="div"
                value={card.value}
                onSave={
                  onUpdateBentoCard
                    ? (value) => onUpdateBentoCard(card.id, { value })
                    : undefined
                }
                interactive={interactive}
                className="text-[30px] font-extrabold tracking-tight"
                style={{ color: tokens.primaryTextColor }}
              />
              <EditableText
                as="div"
                value={card.description}
                onSave={
                  onUpdateBentoCard
                    ? (description) =>
                        onUpdateBentoCard(card.id, { description })
                    : undefined
                }
                interactive={interactive}
                className="text-[13px] leading-snug"
                style={{ color: tokens.secondaryTextColor }}
              />
            </div>
          ))}
        </div>

        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={960}
            boxHeight={560}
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
    <div className="relative z-10 w-full h-full flex flex-col px-20 py-14 gap-9">
      <div className="flex items-end justify-between gap-10 shrink-0">
        <div className="flex flex-col gap-4 max-w-[1100px]">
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
              fontSize: `${Math.round(58 * titleScale)}px`,
            }}
          />
        </div>
        <EditableText
          as="p"
          multiline
          value={slide.copy.subtitle}
          onSave={saveSubtitle}
          interactive={interactive}
          className="leading-relaxed max-w-[560px] text-right pb-1"
          style={{
            color: tokens.secondaryTextColor,
            fontSize: `${Math.round(22 * titleScale)}px`,
          }}
        />
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-8">
        <div className="col-span-8 h-full min-h-0 flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={1140}
            boxHeight={720}
            windowConfig={slide.window}
            assets={slide.assets}
            interactive={interactive}
            previewScale={previewScale}
            onUpdateWindow={onUpdateWindow}
          />
        </div>
        <div className="col-span-4 h-full flex flex-col gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="flex-1 rounded-3xl p-7 flex flex-col justify-center gap-2"
              style={{
                backgroundColor: tokens.acrylicCardBg,
                border: `1px solid ${tokens.acrylicCardBorder}`,
                boxShadow: "0 16px 36px rgba(0, 0, 0, 0.12)",
              }}
            >
              <EditableText
                as="div"
                value={card.label}
                onSave={
                  onUpdateBentoCard
                    ? (label) => onUpdateBentoCard(card.id, { label })
                    : undefined
                }
                interactive={interactive}
                className="text-[18px] font-semibold"
                style={{ color: tokens.secondaryTextColor }}
              />
              <EditableText
                as="div"
                value={card.value}
                onSave={
                  onUpdateBentoCard
                    ? (value) => onUpdateBentoCard(card.id, { value })
                    : undefined
                }
                interactive={interactive}
                className="text-[46px] font-extrabold tracking-tight leading-none"
                style={{ color: tokens.primaryTextColor }}
              />
              <EditableText
                as="div"
                value={card.description}
                onSave={
                  onUpdateBentoCard
                    ? (description) =>
                        onUpdateBentoCard(card.id, { description })
                    : undefined
                }
                interactive={interactive}
                className="text-[17px] leading-snug"
                style={{ color: tokens.secondaryTextColor }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
