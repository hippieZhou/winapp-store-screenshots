"use client";

import React from "react";
import { BentoCardItem } from "@/types/schema";
import { InteractiveWindowSlot } from "../InteractiveWindowSlot";
import { BrandBadge, EditableText } from "./TemplatePrimitives";
import { TemplateProps, TemplateThemeTokens } from "./types";

interface CalloutPillProps {
  card: BentoCardItem;
  accentColor: string;
  tokens: TemplateThemeTokens;
  compact?: boolean;
  interactive: boolean;
  onUpdateBentoCard?: (
    cardId: string,
    partial: Partial<Omit<BentoCardItem, "id">>
  ) => void;
}

const CalloutPill: React.FC<CalloutPillProps> = ({
  card,
  accentColor,
  tokens,
  compact = false,
  interactive,
  onUpdateBentoCard,
}) => (
  <div
    className={`rounded-2xl backdrop-blur-xl flex flex-col ${
      compact ? "p-4 gap-1" : "p-5 gap-1.5"
    }`}
    style={{
      backgroundColor: tokens.useLightText
        ? "rgba(15, 23, 42, 0.72)"
        : "rgba(255, 255, 255, 0.86)",
      border: `1px solid ${tokens.acrylicCardBorder}`,
      boxShadow: tokens.useLightText
        ? "0 24px 56px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)"
        : "0 20px 44px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
    }}
  >
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{
            backgroundColor: accentColor,
            boxShadow: `0 0 12px ${accentColor}`,
          }}
        />
        <EditableText
          as="span"
          value={card.label}
          onSave={
            onUpdateBentoCard
              ? (label) => onUpdateBentoCard(card.id, { label })
              : undefined
          }
          interactive={interactive}
          className={`${
            compact ? "text-[14px]" : "text-[16px]"
          } font-semibold whitespace-nowrap`}
          style={{ color: tokens.secondaryTextColor }}
        />
      </div>

      <EditableText
        as="span"
        value={card.value}
        onSave={
          onUpdateBentoCard
            ? (value) => onUpdateBentoCard(card.id, { value })
            : undefined
        }
        interactive={interactive}
        className={`${
          compact ? "text-[18px]" : "text-[24px]"
        } font-extrabold tracking-tight leading-none whitespace-nowrap`}
        style={{ color: tokens.primaryTextColor }}
      />
    </div>

    <EditableText
      as="div"
      value={card.description}
      onSave={
        onUpdateBentoCard
          ? (description) => onUpdateBentoCard(card.id, { description })
          : undefined
      }
      interactive={interactive}
      className={`${compact ? "text-[13px]" : "text-[15px]"} leading-snug`}
      style={{ color: tokens.secondaryTextColor }}
    />
  </div>
);

const ACCENT_DOTS = ["#38BDF8", "#A78BFA", "#34D399"];

export const FloatingCalloutShowcaseTemplate: React.FC<TemplateProps> = ({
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
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-20 pt-22 pb-20 gap-10">
        <div className="flex flex-col items-center text-center gap-5 shrink-0">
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
            className="font-extrabold tracking-tight leading-[1.1] whitespace-pre text-center"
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
            className="leading-relaxed max-w-[1000px] text-center"
            style={{
              color: tokens.secondaryTextColor,
              fontSize: `${Math.round(27 * titleScale)}px`,
            }}
          />
        </div>

        <div className="flex-1 min-h-0 relative flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={1220}
            boxHeight={960}
            windowConfig={slide.window}
            assets={slide.assets}
            interactive={interactive}
            previewScale={previewScale}
            onUpdateWindow={onUpdateWindow}
          />
        </div>

        <div className="grid grid-cols-3 gap-5 shrink-0">
          {cards.map((card, i) => (
            <CalloutPill
              key={card.id}
              card={card}
              accentColor={ACCENT_DOTS[i % ACCENT_DOTS.length]}
              tokens={tokens}
              interactive={interactive}
              onUpdateBentoCard={onUpdateBentoCard}
            />
          ))}
        </div>
      </div>
    );
  }

  if (isSquare) {
    return (
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-12 py-11 gap-5">
        <div className="flex flex-col items-center text-center gap-3 shrink-0">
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
            className="font-extrabold tracking-tight leading-[1.12] whitespace-pre text-center"
            style={{
              color: tokens.primaryTextColor,
              fontSize: `${Math.round(48 * titleScale)}px`,
            }}
          />
        </div>

        <div className="flex-1 min-h-0 relative flex items-center justify-center">
          <InteractiveWindowSlot
            boxWidth={880}
            boxHeight={520}
            windowConfig={slide.window}
            assets={slide.assets}
            interactive={interactive}
            previewScale={previewScale}
            onUpdateWindow={onUpdateWindow}
          />
        </div>

        <div className="grid grid-cols-3 gap-3.5 shrink-0">
          {cards.map((card, i) => (
            <CalloutPill
              key={card.id}
              card={card}
              accentColor={ACCENT_DOTS[i % ACCENT_DOTS.length]}
              tokens={tokens}
              compact
              interactive={interactive}
              onUpdateBentoCard={onUpdateBentoCard}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 w-full h-full flex flex-col items-center px-20 pt-14 pb-12 gap-7">
      {/* Top Centered Header */}
      <div className="flex flex-col items-center text-center gap-3.5 max-w-[1260px] shrink-0">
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
          className="font-extrabold tracking-tight leading-[1.1] whitespace-pre text-center"
          style={{
            color: tokens.primaryTextColor,
            fontSize: `${Math.round(58 * titleScale)}px`,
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
            fontSize: `${Math.round(23 * titleScale)}px`,
          }}
        />
      </div>

      {/* Centered Hero Window with 3 Anchored Floating Callout Pills */}
      <div className="relative flex-1 w-full min-h-0 flex items-center justify-center">
        <InteractiveWindowSlot
          boxWidth={1180}
          boxHeight={640}
          windowConfig={slide.window}
          assets={slide.assets}
          interactive={interactive}
          previewScale={previewScale}
          onUpdateWindow={onUpdateWindow}
        />

        {/* Floating Callout #1 — Left Upper */}
        {cards[0] && (
          <div className="absolute left-0 top-[14%] w-[340px] z-20">
            <CalloutPill
              card={cards[0]}
              accentColor={ACCENT_DOTS[0]}
              tokens={tokens}
              interactive={interactive}
              onUpdateBentoCard={onUpdateBentoCard}
            />
          </div>
        )}

        {/* Floating Callout #2 — Right Upper */}
        {cards[1] && (
          <div className="absolute right-0 top-[22%] w-[340px] z-20">
            <CalloutPill
              card={cards[1]}
              accentColor={ACCENT_DOTS[1]}
              tokens={tokens}
              interactive={interactive}
              onUpdateBentoCard={onUpdateBentoCard}
            />
          </div>
        )}

        {/* Floating Callout #3 — Right Lower */}
        {cards[2] && (
          <div className="absolute right-6 bottom-[8%] w-[350px] z-20">
            <CalloutPill
              card={cards[2]}
              accentColor={ACCENT_DOTS[2]}
              tokens={tokens}
              interactive={interactive}
              onUpdateBentoCard={onUpdateBentoCard}
            />
          </div>
        )}
      </div>
    </div>
  );
};
