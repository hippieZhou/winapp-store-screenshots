"use client";

import { create } from "zustand";
import {
  createNewSlide,
  DEFAULT_PROJECT,
  TEMPLATE_PACKS,
} from "@/data/defaults";
import { CANVAS_PRESETS } from "@/data/presets";
import {
  BentoCardItem,
  CanvasPresetId,
  LayoutTemplateId,
  SlideAssetsConfig,
  SlideBackgroundConfig,
  SlideConfig,
  SlideCopyConfig,
  SlideWindowConfig,
  StudioProjectConfig,
} from "@/types/schema";

interface StudioState {
  projectName: string;
  canvasPresetId: CanvasPresetId;
  slides: SlideConfig[];
  activeSlideId: string;
  activePackId: string | null;

  setProjectName: (name: string) => void;
  setCanvasPresetId: (presetId: CanvasPresetId) => void;
  setActiveSlideId: (slideId: string) => void;
  applyTemplatePack: (packId: string) => void;

  addSlide: () => void;
  duplicateSlide: (slideId: string) => void;
  deleteSlide: (slideId: string) => void;

  updateSlideName: (slideId: string, name: string) => void;
  updateActiveLayout: (layout: LayoutTemplateId) => void;
  updateActiveCopy: (partial: Partial<SlideCopyConfig>) => void;
  updateActiveWindow: (partial: Partial<SlideWindowConfig>) => void;
  updateActiveBackground: (partial: Partial<SlideBackgroundConfig>) => void;
  updateActiveAssets: (partial: Partial<SlideAssetsConfig>) => void;
  updateActiveBentoCard: (
    cardId: string,
    partial: Partial<Omit<BentoCardItem, "id">>
  ) => void;

  getProjectConfig: () => StudioProjectConfig;
  importProjectConfig: (raw: unknown) => { ok: boolean; error?: string };
  resetToDefaults: () => void;
}

function mapActiveSlide(
  slides: SlideConfig[],
  activeSlideId: string,
  updater: (slide: SlideConfig) => SlideConfig
): SlideConfig[] {
  return slides.map((slide) =>
    slide.id === activeSlideId ? updater(slide) : slide
  );
}

export const useStudioStore = create<StudioState>((set, get) => ({
  projectName: DEFAULT_PROJECT.projectName,
  canvasPresetId: DEFAULT_PROJECT.canvasPresetId,
  slides: DEFAULT_PROJECT.slides,
  activeSlideId: DEFAULT_PROJECT.slides[0].id,
  activePackId: "fluent-classic",

  setProjectName: (name) => set({ projectName: name }),

  setCanvasPresetId: (presetId) => set({ canvasPresetId: presetId }),

  setActiveSlideId: (slideId) => set({ activeSlideId: slideId }),

  applyTemplatePack: (packId) =>
    set((state) => {
      const pack = TEMPLATE_PACKS.find((p) => p.id === packId);
      if (!pack) return state;
      // Preserve existing uploaded logo if the user has already set one
      const existingLogo =
        state.slides.find((s) => s.assets.logoUrl)?.assets.logoUrl ?? null;
      const clonedSlides: SlideConfig[] = JSON.parse(
        JSON.stringify(pack.slides)
      ).map((slide: SlideConfig) => ({
        ...slide,
        assets: {
          ...slide.assets,
          logoUrl: existingLogo ?? slide.assets.logoUrl,
        },
      }));
      return {
        slides: clonedSlides,
        activeSlideId: clonedSlides[0].id,
        activePackId: pack.id,
      };
    }),

  addSlide: () =>
    set((state) => {
      const next = createNewSlide(state.slides.length + 1);
      return {
        slides: [...state.slides, next],
        activeSlideId: next.id,
      };
    }),

  duplicateSlide: (slideId) =>
    set((state) => {
      const idx = state.slides.findIndex((s) => s.id === slideId);
      if (idx === -1) return state;
      const source = state.slides[idx];
      const copy: SlideConfig = {
        ...JSON.parse(JSON.stringify(source)),
        id: `slide-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: `${source.name} (副本)`,
      };
      const nextSlides = [...state.slides];
      nextSlides.splice(idx + 1, 0, copy);
      return {
        slides: nextSlides,
        activeSlideId: copy.id,
      };
    }),

  deleteSlide: (slideId) =>
    set((state) => {
      if (state.slides.length <= 1) return state;
      const idx = state.slides.findIndex((s) => s.id === slideId);
      if (idx === -1) return state;
      const nextSlides = state.slides.filter((s) => s.id !== slideId);
      const nextActive =
        state.activeSlideId === slideId
          ? nextSlides[Math.max(0, idx - 1)].id
          : state.activeSlideId;
      return {
        slides: nextSlides,
        activeSlideId: nextActive,
      };
    }),

  updateSlideName: (slideId, name) =>
    set((state) => ({
      slides: state.slides.map((s) => (s.id === slideId ? { ...s, name } : s)),
    })),

  updateActiveLayout: (layout) =>
    set((state) => ({
      slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
        ...s,
        layout,
      })),
    })),

  updateActiveCopy: (partial) =>
    set((state) => ({
      slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
        ...s,
        copy: { ...s.copy, ...partial },
      })),
    })),

  updateActiveWindow: (partial) =>
    set((state) => ({
      slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
        ...s,
        window: { ...s.window, ...partial },
      })),
    })),

  updateActiveBackground: (partial) =>
    set((state) => ({
      slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
        ...s,
        background: { ...s.background, ...partial },
      })),
    })),

  updateActiveAssets: (partial) =>
    set((state) => ({
      slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
        ...s,
        assets: { ...s.assets, ...partial },
      })),
    })),

  updateActiveBentoCard: (cardId, partial) =>
    set((state) => ({
      slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
        ...s,
        bentoCards: s.bentoCards.map((c) =>
          c.id === cardId ? { ...c, ...partial } : c
        ),
      })),
    })),

  getProjectConfig: () => {
    const state = get();
    return {
      schemaVersion: "1.0",
      projectName: state.projectName,
      canvasPresetId: state.canvasPresetId,
      slides: state.slides,
    };
  },

  importProjectConfig: (raw) => {
    try {
      if (!raw || typeof raw !== "object") {
        return { ok: false, error: "无效的 JSON 对象" };
      }
      const data = raw as Partial<StudioProjectConfig>;
      if (!Array.isArray(data.slides) || data.slides.length === 0) {
        return { ok: false, error: "配置文件缺少有效的 slides 数组" };
      }
      const presetId: CanvasPresetId =
        data.canvasPresetId && data.canvasPresetId in CANVAS_PRESETS
          ? data.canvasPresetId
          : "desktop-1080p";

      const sanitizedSlides: SlideConfig[] = data.slides.map((s, idx) => {
        const base = createNewSlide(idx + 1);
        return {
          ...base,
          ...s,
          id: typeof s.id === "string" && s.id.trim() ? s.id : base.id,
          name: typeof s.name === "string" && s.name.trim() ? s.name : base.name,
          copy: { ...base.copy, ...(s.copy ?? {}) },
          window: { ...base.window, ...(s.window ?? {}) },
          background: { ...base.background, ...(s.background ?? {}) },
          assets: { ...base.assets, ...(s.assets ?? {}) },
          bentoCards:
            Array.isArray(s.bentoCards) && s.bentoCards.length > 0
              ? s.bentoCards
              : base.bentoCards,
        };
      });

      set({
        projectName:
          typeof data.projectName === "string" && data.projectName.trim()
            ? data.projectName
            : "导入的宣传图项目",
        canvasPresetId: presetId,
        slides: sanitizedSlides,
        activeSlideId: sanitizedSlides[0].id,
      });

      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : "解析配置失败",
      };
    }
  },

  resetToDefaults: () =>
    set({
      projectName: DEFAULT_PROJECT.projectName,
      canvasPresetId: DEFAULT_PROJECT.canvasPresetId,
      slides: DEFAULT_PROJECT.slides,
      activeSlideId: DEFAULT_PROJECT.slides[0].id,
    }),
}));
