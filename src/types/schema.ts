export type CanvasPresetId =
  | "desktop-1080p"
  | "super-hero-4k"
  | "poster-2x3"
  | "box-1x1";

export interface CanvasPreset {
  id: CanvasPresetId;
  name: string;
  shortName: string;
  ratioLabel: string;
  /** Logical render width in px inside the DOM canvas */
  width: number;
  /** Logical render height in px inside the DOM canvas */
  height: number;
  /** Final exported pixel width */
  exportWidth: number;
  /** Final exported pixel height */
  exportHeight: number;
  /** Multiplier passed to html-to-image (e.g. 2 for 4K Super Hero Art) */
  pixelRatio: number;
  description: string;
}

export type LayoutTemplateId =
  | "split-left-right"
  | "split-right-left"
  | "top-header-full"
  | "poster-spotlight"
  | "fluent-bento-grid"
  | "hero-3d-tilt"
  | "bottom-caption-editorial"
  | "diagonal-day-night"
  | "floating-callout-showcase"
  | "multi-window-cascade"
  | "minimal-gallery-frame";

export interface LayoutTemplateMeta {
  id: LayoutTemplateId;
  name: string;
  englishName: string;
  description: string;
  recommendedRatio: string;
}

export type BackgroundPresetId =
  | "win11-bloom"
  | "aurora-obsidian"
  | "light-mica"
  | "dark-acrylic"
  | "aurora-teal"
  | "warm-sunset"
  | "minimal-white"
  | "minimal-black";

export type BackgroundImageId =
  | "win11-dreamscape-core"
  | "win11-dreamscape-productivity"
  | "win11-dreamscape-premium"
  | "win11-anniversary-dark"
  | "win11-anniversary-light";

export type BackgroundMode =
  | "preset"
  | "image"
  | "custom-solid"
  | "custom-gradient";

export interface BackgroundImagePreset {
  id: BackgroundImageId;
  name: string;
  englishName: string;
  src: string;
  /** Solid fallback color used for guaranteed opaque PNG export */
  fallbackColor: string;
  /** Whether the wallpaper is dark (used when textColorMode === 'auto') */
  isDark: boolean;
}

export interface BackgroundPreset {
  id: BackgroundPresetId;
  name: string;
  englishName: string;
  /** Solid fallback color used for guaranteed opaque PNG export */
  fallbackColor: string;
  /** Base CSS background (color or gradient) */
  backgroundCss: string;
  /** Optional layered radial glow overlays for Fluent depth */
  glowCss?: string;
  /** Whether the background is dark (used when textColorMode === 'auto') */
  isDark: boolean;
  /** Swatch preview CSS */
  swatchCss: string;
}

export type WindowCornerStyle = "rounded" | "sharp";
export type WindowShadowIntensity = "none" | "soft" | "elevated";
export type TextColorMode = "auto" | "light" | "dark";
export type MockupVariant = "workspace" | "analytics" | "command";

export interface BentoCardItem {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface SlideCopyConfig {
  badge: string;
  title: string;
  subtitle: string;
  tags: string[];
  /** Relative font size multiplier, e.g. 0.8 to 1.3 */
  titleScale: number;
  textColorMode: TextColorMode;
  /** When true, hides all text elements for text-free promotional art slots */
  hideCopy?: boolean;
  /** Optional Partner Center screenshot caption (max 200 characters) */
  caption?: string;
}

export interface SlideWindowConfig {
  cornerStyle: WindowCornerStyle;
  shadowIntensity: WindowShadowIntensity;
  /** Relative window scale, e.g. 0.4 to 1.8 */
  scale: number;
  /** Horizontal offset in logical canvas pixels */
  offsetX: number;
  /** Vertical offset in logical canvas pixels */
  offsetY: number;
  /** Diagonal day/night split center position in percent (15 to 85) */
  diagonalSplit?: number;
  /** Diagonal seam slant offset in percent (-30 to 30) */
  diagonalSlant?: number;
}

export interface SlideBackgroundConfig {
  mode: BackgroundMode;
  presetId: BackgroundPresetId;
  imageId: BackgroundImageId;
  solidColor: string;
  gradientFrom: string;
  gradientTo: string;
  gradientAngle: number;
}

export interface SlideAssetsConfig {
  /** Data URL or object URL of uploaded app screenshot; null uses built-in mockup */
  screenshotUrl: string | null;
  /** Optional dark-mode screenshot for diagonal day/night split comparison */
  darkScreenshotUrl?: string | null;
  /** Natural width of uploaded screenshot (for auto-aspect window framing) */
  screenshotWidth?: number | null;
  /** Natural height of uploaded screenshot (for auto-aspect window framing) */
  screenshotHeight?: number | null;
  /** Data URL or object URL of uploaded app logo; null uses built-in vector mark */
  logoUrl: string | null;
  /** Built-in rich CSS/SVG placeholder screen shown when screenshotUrl is null */
  mockupVariant: MockupVariant;
}

export interface SlideConfig {
  id: string;
  name: string;
  layout: LayoutTemplateId;
  copy: SlideCopyConfig;
  window: SlideWindowConfig;
  background: SlideBackgroundConfig;
  assets: SlideAssetsConfig;
  bentoCards: BentoCardItem[];
}

export interface StudioProjectConfig {
  schemaVersion: "1.0";
  projectName: string;
  canvasPresetId: CanvasPresetId;
  slides: SlideConfig[];
}
