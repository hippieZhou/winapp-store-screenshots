import React from "react";
import { LayoutTemplateId } from "@/types/schema";
import { BottomCaptionEditorialTemplate } from "./BottomCaptionEditorialTemplate";
import { FluentBentoGridTemplate } from "./FluentBentoGridTemplate";
import { Hero3DTiltTemplate } from "./Hero3DTiltTemplate";
import { PosterSpotlightTemplate } from "./PosterSpotlightTemplate";
import { SplitLeftRightTemplate } from "./SplitLeftRightTemplate";
import { SplitRightLeftTemplate } from "./SplitRightLeftTemplate";
import { TopHeaderFullTemplate } from "./TopHeaderFullTemplate";
import { TemplateProps } from "./types";

export const TEMPLATE_REGISTRY: Record<
  LayoutTemplateId,
  React.FC<TemplateProps>
> = {
  "split-left-right": SplitLeftRightTemplate,
  "split-right-left": SplitRightLeftTemplate,
  "hero-3d-tilt": Hero3DTiltTemplate,
  "bottom-caption-editorial": BottomCaptionEditorialTemplate,
  "top-header-full": TopHeaderFullTemplate,
  "poster-spotlight": PosterSpotlightTemplate,
  "fluent-bento-grid": FluentBentoGridTemplate,
};

export type { TemplateProps, TemplateThemeTokens } from "./types";
