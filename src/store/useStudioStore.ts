"use client";

import { create } from "zustand";
import { createJSONStorage, persist, StateStorage } from "zustand/middleware";
import { createNewSlide, DEFAULT_PROJECT } from "@/data/defaults";
import {
  BACKGROUND_IMAGE_PRESETS,
  BACKGROUND_PRESETS,
  CANVAS_PRESETS,
  LAYOUT_TEMPLATES,
} from "@/data/presets";
import {
  BackgroundImageId,
  BackgroundMode,
  BackgroundPresetId,
  BentoCardItem,
  CanvasPresetId,
  LayoutTemplateId,
  MockupVariant,
  SlideAssetsConfig,
  SlideBackgroundConfig,
  SlideConfig,
  SlideCopyConfig,
  SlideWindowConfig,
  StudioProjectConfig,
  TextColorMode,
  WindowCornerStyle,
  WindowShadowIntensity,
} from "@/types/schema";

const VALID_LAYOUTS = new Set<LayoutTemplateId>(
  LAYOUT_TEMPLATES.map((t) => t.id)
);
const VALID_BG_MODES = new Set<BackgroundMode>([
  "preset",
  "image",
  "custom-solid",
  "custom-gradient",
]);
const VALID_CORNERS = new Set<WindowCornerStyle>(["rounded", "sharp"]);
const VALID_SHADOWS = new Set<WindowShadowIntensity>([
  "none",
  "soft",
  "elevated",
]);
const VALID_TEXT_MODES = new Set<TextColorMode>(["auto", "light", "dark"]);
const VALID_MOCKUPS = new Set<MockupVariant>([
  "workspace",
  "analytics",
  "command",
]);

const MAX_HISTORY = 30;
const COALESCE_WINDOW_MS = 600;

interface StudioSnapshot {
  projectName: string;
  canvasPresetId: CanvasPresetId;
  slides: SlideConfig[];
  activeSlideId: string;
}

function cloneSlides(slides: SlideConfig[]): SlideConfig[] {
  return JSON.parse(JSON.stringify(slides)) as SlideConfig[];
}

function takeSnapshot(state: StudioSnapshot): StudioSnapshot {
  return {
    projectName: state.projectName,
    canvasPresetId: state.canvasPresetId,
    slides: cloneSlides(state.slides),
    activeSlideId: state.activeSlideId,
  };
}

function finiteOr(val: unknown, fallback: number): number {
  return typeof val === "number" && Number.isFinite(val) ? val : fallback;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

/**
 * Safe localStorage wrapper that handles SSR and QuotaExceededError
 * (e.g. when users upload several large high-res base64 screenshots).
 */
const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(name, value);
    } catch {
      // If quota exceeded due to large base64 screenshots, try saving without screenshot data URLs
      try {
        const parsed = JSON.parse(value) as {
          state?: { slides?: SlideConfig[] };
          version?: number;
        };
        if (parsed?.state?.slides) {
          const stripped = {
            ...parsed,
            state: {
              ...parsed.state,
              slides: parsed.state.slides.map((s) => ({
                ...s,
                assets: {
                  ...s.assets,
                  screenshotUrl: null,
                  darkScreenshotUrl: null,
                  screenshotWidth: null,
                  screenshotHeight: null,
                },
              })),
            },
          };
          window.localStorage.setItem(name, JSON.stringify(stripped));
        }
      } catch {
        // Ignore storage errors gracefully
      }
    }
  },
  removeItem: (name) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(name);
    } catch {
      // Ignore
    }
  },
};

let lastHistoryActionKey: string | null = null;
let lastHistoryTimestamp = 0;

interface StudioState {
  projectName: string;
  canvasPresetId: CanvasPresetId;
  slides: SlideConfig[];
  activeSlideId: string;

  past: StudioSnapshot[];
  future: StudioSnapshot[];

  setProjectName: (name: string) => void;
  setCanvasPresetId: (presetId: CanvasPresetId) => void;
  setActiveSlideId: (slideId: string) => void;

  addSlide: () => void;
  duplicateSlide: (slideId: string) => void;
  deleteSlide: (slideId: string) => void;
  moveSlide: (slideId: string, direction: "up" | "down") => void;

  updateSlideName: (slideId: string, name: string) => void;
  updateActiveLayout: (layout: LayoutTemplateId) => void;
  updateActiveCopy: (partial: Partial<SlideCopyConfig>) => void;
  updateActiveWindow: (partial: Partial<SlideWindowConfig>) => void;
  updateActiveBackground: (partial: Partial<SlideBackgroundConfig>) => void;
  updateActiveAssets: (partial: Partial<SlideAssetsConfig>) => void;
  applyLogoToAllSlides: (logoUrl: string | null) => void;
  updateActiveBentoCard: (
    cardId: string,
    partial: Partial<Omit<BentoCardItem, "id">>
  ) => void;

  undo: () => void;
  redo: () => void;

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

function pushHistory(
  state: StudioState,
  actionKey?: string
): { past: StudioSnapshot[]; future: StudioSnapshot[] } {
  const now = Date.now();
  const shouldCoalesce =
    Boolean(actionKey) &&
    actionKey === lastHistoryActionKey &&
    now - lastHistoryTimestamp < COALESCE_WINDOW_MS;

  lastHistoryActionKey = actionKey ?? null;
  lastHistoryTimestamp = now;

  if (shouldCoalesce) {
    return { past: state.past, future: [] };
  }

  const nextPast = [...state.past, takeSnapshot(state)];
  if (nextPast.length > MAX_HISTORY) {
    nextPast.shift();
  }
  return { past: nextPast, future: [] };
}

export const useStudioStore = create<StudioState>()(
  persist(
    (set, get) => ({
      projectName: DEFAULT_PROJECT.projectName,
      canvasPresetId: DEFAULT_PROJECT.canvasPresetId,
      slides: cloneSlides(DEFAULT_PROJECT.slides),
      activeSlideId: DEFAULT_PROJECT.slides[0].id,
      past: [],
      future: [],

      setProjectName: (name) =>
        set((state) => ({
          ...pushHistory(state, "projectName"),
          projectName: name,
        })),

      setCanvasPresetId: (presetId) =>
        set((state) => {
          if (state.canvasPresetId === presetId) return state;
          return {
            ...pushHistory(state),
            canvasPresetId: presetId,
          };
        }),

      setActiveSlideId: (slideId) => set({ activeSlideId: slideId }),

      addSlide: () =>
        set((state) => {
          const next = createNewSlide(state.slides.length + 1);
          return {
            ...pushHistory(state),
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
            ...(JSON.parse(JSON.stringify(source)) as SlideConfig),
            id: `slide-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: `${source.name} (副本)`,
          };
          const nextSlides = [...state.slides];
          nextSlides.splice(idx + 1, 0, copy);
          return {
            ...pushHistory(state),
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
            ...pushHistory(state),
            slides: nextSlides,
            activeSlideId: nextActive,
          };
        }),

      moveSlide: (slideId, direction) =>
        set((state) => {
          const idx = state.slides.findIndex((s) => s.id === slideId);
          if (idx === -1) return state;
          const targetIdx = direction === "up" ? idx - 1 : idx + 1;
          if (targetIdx < 0 || targetIdx >= state.slides.length) return state;
          const nextSlides = [...state.slides];
          const [item] = nextSlides.splice(idx, 1);
          nextSlides.splice(targetIdx, 0, item);
          return {
            ...pushHistory(state),
            slides: nextSlides,
          };
        }),

      updateSlideName: (slideId, name) =>
        set((state) => ({
          ...pushHistory(state, `slideName:${slideId}`),
          slides: state.slides.map((s) =>
            s.id === slideId ? { ...s, name } : s
          ),
        })),

      updateActiveLayout: (layout) =>
        set((state) => ({
          ...pushHistory(state),
          slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
            ...s,
            layout,
          })),
        })),

      updateActiveCopy: (partial) =>
        set((state) => ({
          ...pushHistory(state, `copy:${state.activeSlideId}:${Object.keys(partial).join(",")}`),
          slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
            ...s,
            copy: { ...s.copy, ...partial },
          })),
        })),

      updateActiveWindow: (partial) =>
        set((state) => {
          const sanitized: Partial<SlideWindowConfig> = {};
          if (partial.cornerStyle !== undefined) {
            sanitized.cornerStyle = partial.cornerStyle;
          }
          if (partial.shadowIntensity !== undefined) {
            sanitized.shadowIntensity = partial.shadowIntensity;
          }
          if (partial.scale !== undefined && Number.isFinite(partial.scale)) {
            sanitized.scale = clamp(partial.scale, 0.4, 1.8);
          }
          if (
            partial.offsetX !== undefined &&
            Number.isFinite(partial.offsetX)
          ) {
            sanitized.offsetX = Math.round(partial.offsetX);
          }
          if (
            partial.offsetY !== undefined &&
            Number.isFinite(partial.offsetY)
          ) {
            sanitized.offsetY = Math.round(partial.offsetY);
          }
          if (
            partial.diagonalSplit !== undefined &&
            Number.isFinite(partial.diagonalSplit)
          ) {
            sanitized.diagonalSplit = clamp(
              Math.round(partial.diagonalSplit),
              15,
              85
            );
          }
          if (
            partial.diagonalSlant !== undefined &&
            Number.isFinite(partial.diagonalSlant)
          ) {
            sanitized.diagonalSlant = clamp(
              Math.round(partial.diagonalSlant),
              -30,
              30
            );
          }
          return {
            ...pushHistory(
              state,
              `window:${state.activeSlideId}:${Object.keys(sanitized).join(",")}`
            ),
            slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
              ...s,
              window: { ...s.window, ...sanitized },
            })),
          };
        }),

      updateActiveBackground: (partial) =>
        set((state) => ({
          ...pushHistory(
            state,
            `bg:${state.activeSlideId}:${Object.keys(partial).join(",")}`
          ),
          slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
            ...s,
            background: { ...s.background, ...partial },
          })),
        })),

      updateActiveAssets: (partial) =>
        set((state) => ({
          ...pushHistory(state),
          slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
            ...s,
            assets: { ...s.assets, ...partial },
          })),
        })),

      applyLogoToAllSlides: (logoUrl) =>
        set((state) => ({
          ...pushHistory(state),
          slides: state.slides.map((s) => ({
            ...s,
            assets: { ...s.assets, logoUrl },
          })),
        })),

      updateActiveBentoCard: (cardId, partial) =>
        set((state) => ({
          ...pushHistory(
            state,
            `bento:${state.activeSlideId}:${cardId}:${Object.keys(partial).join(",")}`
          ),
          slides: mapActiveSlide(state.slides, state.activeSlideId, (s) => ({
            ...s,
            bentoCards: s.bentoCards.map((c) =>
              c.id === cardId ? { ...c, ...partial } : c
            ),
          })),
        })),

      undo: () =>
        set((state) => {
          if (state.past.length === 0) return state;
          const previous = state.past[state.past.length - 1];
          const nextPast = state.past.slice(0, -1);
          const nextFuture = [takeSnapshot(state), ...state.future].slice(
            0,
            MAX_HISTORY
          );
          lastHistoryActionKey = null;
          return {
            ...previous,
            past: nextPast,
            future: nextFuture,
          };
        }),

      redo: () =>
        set((state) => {
          if (state.future.length === 0) return state;
          const next = state.future[0];
          const nextFuture = state.future.slice(1);
          const nextPast = [...state.past, takeSnapshot(state)].slice(
            -MAX_HISTORY
          );
          lastHistoryActionKey = null;
          return {
            ...next,
            past: nextPast,
            future: nextFuture,
          };
        }),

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

          const usedIds = new Set<string>();
          const sanitizedSlides: SlideConfig[] = data.slides.map((s, idx) => {
            const base = createNewSlide(idx + 1);
            const rawId =
              typeof s?.id === "string" && s.id.trim() ? s.id.trim() : base.id;
            let uniqueId = rawId;
            let suffix = 2;
            while (usedIds.has(uniqueId)) {
              uniqueId = `${rawId}-${suffix++}`;
            }
            usedIds.add(uniqueId);

            const layout: LayoutTemplateId =
              s?.layout && VALID_LAYOUTS.has(s.layout)
                ? s.layout
                : "split-left-right";

            const rawCopy = s?.copy ?? {};
            const copy: SlideCopyConfig = {
              badge:
                typeof rawCopy.badge === "string"
                  ? rawCopy.badge
                  : base.copy.badge,
              title:
                typeof rawCopy.title === "string"
                  ? rawCopy.title
                  : base.copy.title,
              subtitle:
                typeof rawCopy.subtitle === "string"
                  ? rawCopy.subtitle
                  : base.copy.subtitle,
              tags: Array.isArray(rawCopy.tags)
                ? rawCopy.tags
                    .filter((t): t is string => typeof t === "string")
                    .map((t) => t.trim())
                    .filter(Boolean)
                : base.copy.tags,
              titleScale: clamp(
                finiteOr(rawCopy.titleScale, base.copy.titleScale),
                0.75,
                1.35
              ),
              textColorMode:
                rawCopy.textColorMode &&
                VALID_TEXT_MODES.has(rawCopy.textColorMode)
                  ? rawCopy.textColorMode
                  : base.copy.textColorMode,
              hideCopy: Boolean(rawCopy.hideCopy),
              caption:
                typeof rawCopy.caption === "string"
                  ? rawCopy.caption.slice(0, 200)
                  : "",
            };

            const rawWin = s?.window ?? {};
            const win: SlideWindowConfig = {
              cornerStyle:
                rawWin.cornerStyle && VALID_CORNERS.has(rawWin.cornerStyle)
                  ? rawWin.cornerStyle
                  : base.window.cornerStyle,
              shadowIntensity:
                rawWin.shadowIntensity &&
                VALID_SHADOWS.has(rawWin.shadowIntensity)
                  ? rawWin.shadowIntensity
                  : base.window.shadowIntensity,
              scale: clamp(finiteOr(rawWin.scale, base.window.scale), 0.4, 1.8),
              offsetX: Math.round(
                finiteOr(rawWin.offsetX, base.window.offsetX)
              ),
              offsetY: Math.round(
                finiteOr(rawWin.offsetY, base.window.offsetY)
              ),
              diagonalSplit:
                rawWin.diagonalSplit !== undefined
                  ? clamp(Math.round(finiteOr(rawWin.diagonalSplit, 52)), 15, 85)
                  : undefined,
              diagonalSlant:
                rawWin.diagonalSlant !== undefined
                  ? clamp(
                      Math.round(finiteOr(rawWin.diagonalSlant, 16)),
                      -30,
                      30
                    )
                  : undefined,
            };

            const rawBg = s?.background ?? {};
            const background: SlideBackgroundConfig = {
              mode:
                rawBg.mode && VALID_BG_MODES.has(rawBg.mode)
                  ? rawBg.mode
                  : base.background.mode,
              presetId:
                rawBg.presetId && rawBg.presetId in BACKGROUND_PRESETS
                  ? (rawBg.presetId as BackgroundPresetId)
                  : base.background.presetId,
              imageId:
                rawBg.imageId && rawBg.imageId in BACKGROUND_IMAGE_PRESETS
                  ? (rawBg.imageId as BackgroundImageId)
                  : base.background.imageId,
              solidColor:
                typeof rawBg.solidColor === "string" && rawBg.solidColor.trim()
                  ? rawBg.solidColor
                  : base.background.solidColor,
              gradientFrom:
                typeof rawBg.gradientFrom === "string" &&
                rawBg.gradientFrom.trim()
                  ? rawBg.gradientFrom
                  : base.background.gradientFrom,
              gradientTo:
                typeof rawBg.gradientTo === "string" && rawBg.gradientTo.trim()
                  ? rawBg.gradientTo
                  : base.background.gradientTo,
              gradientAngle: clamp(
                Math.round(
                  finiteOr(rawBg.gradientAngle, base.background.gradientAngle)
                ),
                0,
                360
              ),
            };

            const rawAssets = s?.assets ?? {};
            const assets: SlideAssetsConfig = {
              screenshotUrl:
                typeof rawAssets.screenshotUrl === "string"
                  ? rawAssets.screenshotUrl
                  : null,
              darkScreenshotUrl:
                typeof rawAssets.darkScreenshotUrl === "string"
                  ? rawAssets.darkScreenshotUrl
                  : null,
              screenshotWidth:
                typeof rawAssets.screenshotWidth === "number" &&
                rawAssets.screenshotWidth > 0
                  ? rawAssets.screenshotWidth
                  : null,
              screenshotHeight:
                typeof rawAssets.screenshotHeight === "number" &&
                rawAssets.screenshotHeight > 0
                  ? rawAssets.screenshotHeight
                  : null,
              logoUrl:
                typeof rawAssets.logoUrl === "string"
                  ? rawAssets.logoUrl
                  : null,
              mockupVariant:
                rawAssets.mockupVariant &&
                VALID_MOCKUPS.has(rawAssets.mockupVariant)
                  ? rawAssets.mockupVariant
                  : base.assets.mockupVariant,
            };

            const bentoCards: BentoCardItem[] =
              Array.isArray(s?.bentoCards) && s.bentoCards.length > 0
                ? s.bentoCards.map((c, ci) => ({
                    id:
                      typeof c?.id === "string" && c.id.trim()
                        ? c.id
                        : `b${ci + 1}`,
                    label: typeof c?.label === "string" ? c.label : "",
                    value: typeof c?.value === "string" ? c.value : "",
                    description:
                      typeof c?.description === "string" ? c.description : "",
                  }))
                : base.bentoCards;

            return {
              id: uniqueId,
              name:
                typeof s?.name === "string" && s.name.trim()
                  ? s.name
                  : base.name,
              layout,
              copy,
              window: win,
              background,
              assets,
              bentoCards,
            };
          });

          set((state) => ({
            ...pushHistory(state),
            projectName:
              typeof data.projectName === "string" && data.projectName.trim()
                ? data.projectName
                : "导入的宣传图项目",
            canvasPresetId: presetId,
            slides: sanitizedSlides,
            activeSlideId: sanitizedSlides[0].id,
          }));

          return { ok: true };
        } catch (err) {
          return {
            ok: false,
            error: err instanceof Error ? err.message : "解析配置失败",
          };
        }
      },

      resetToDefaults: () =>
        set((state) => {
          const freshSlides = cloneSlides(DEFAULT_PROJECT.slides);
          return {
            ...pushHistory(state),
            projectName: DEFAULT_PROJECT.projectName,
            canvasPresetId: DEFAULT_PROJECT.canvasPresetId,
            slides: freshSlides,
            activeSlideId: freshSlides[0].id,
          };
        }),
    }),
    {
      name: "winapp-store-screenshots-v1",
      storage: createJSONStorage(() => safeLocalStorage),
      skipHydration: true,
      partialize: (state) => ({
        projectName: state.projectName,
        canvasPresetId: state.canvasPresetId,
        slides: state.slides,
        activeSlideId: state.activeSlideId,
      }),
    }
  )
);
