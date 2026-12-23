import {
  BentoCardItem,
  SlideConfig,
  SlideCopyConfig,
  SlideWindowConfig,
} from "@/types/schema";

export interface TemplateThemeTokens {
  useLightText: boolean;
  primaryTextColor: string;
  secondaryTextColor: string;
  badgeBg: string;
  badgeBorder: string;
  acrylicCardBg: string;
  acrylicCardBorder: string;
}

export interface TemplateProps {
  slide: SlideConfig;
  isPortrait: boolean;
  isSquare: boolean;
  tokens: TemplateThemeTokens;
  interactive: boolean;
  previewScale: number;
  onUpdateWindow?: (partial: Partial<SlideWindowConfig>) => void;
  onUpdateCopy?: (partial: Partial<SlideCopyConfig>) => void;
  onUpdateBentoCard?: (
    cardId: string,
    partial: Partial<Omit<BentoCardItem, "id">>
  ) => void;
}
