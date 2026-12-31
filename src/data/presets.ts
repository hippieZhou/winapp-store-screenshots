import win11AnniversaryDark from "@/images/win11-anniversary-dark.png";
import win11AnniversaryLight from "@/images/win11-anniversary-light.png";
import win11DreamscapeCore from "@/images/win11-dreamscape-core.png";
import win11DreamscapePremium from "@/images/win11-dreamscape-premium.png";
import win11DreamscapeProductivity from "@/images/win11-dreamscape-productivity.png";
import {
  BackgroundImageId,
  BackgroundImagePreset,
  BackgroundPreset,
  BackgroundPresetId,
  CanvasPreset,
  CanvasPresetId,
  LayoutTemplateMeta,
} from "@/types/schema";

export const CANVAS_PRESETS: Record<CanvasPresetId, CanvasPreset> = {
  "desktop-1080p": {
    id: "desktop-1080p",
    name: "桌面应用截图",
    shortName: "Desktop 16:9",
    ratioLabel: "16:9",
    width: 1920,
    height: 1080,
    exportWidth: 1920,
    exportHeight: 1080,
    pixelRatio: 1,
    description: "Microsoft Store 标准桌面应用详情页截图",
  },
  "super-hero-4k": {
    id: "super-hero-4k",
    name: "超级主视觉图",
    shortName: "Super Hero 4K",
    ratioLabel: "16:9",
    width: 1920,
    height: 1080,
    exportWidth: 3840,
    exportHeight: 2160,
    pixelRatio: 2,
    description: "4K 超清精选横幅（预览 1080p，2x 导出 3840×2160）",
  },
  "poster-2x3": {
    id: "poster-2x3",
    name: "2:3 海报封面",
    shortName: "Poster 2:3",
    ratioLabel: "2:3",
    width: 1440,
    height: 2160,
    exportWidth: 1440,
    exportHeight: 2160,
    pixelRatio: 1,
    description: "Microsoft Store 商店列表页核心转化封面",
  },
  "box-1x1": {
    id: "box-1x1",
    name: "1:1 方形图",
    shortName: "Box Art 1:1",
    ratioLabel: "1:1",
    width: 1080,
    height: 1080,
    exportWidth: 1080,
    exportHeight: 1080,
    pixelRatio: 1,
    description: "应用磁贴、推荐卡片与方形展示图",
  },
};

export const CANVAS_PRESET_LIST: CanvasPreset[] = Object.values(CANVAS_PRESETS);

export const LAYOUT_TEMPLATES: LayoutTemplateMeta[] = [
  {
    id: "split-left-right",
    name: "经典左文右图",
    englishName: "Split Left-Right",
    description: "左侧展示品牌徽章、主副标题与标签，右侧呈现带立体投影的应用窗口",
    recommendedRatio: "16:9",
  },
  {
    id: "split-right-left",
    name: "镜像左图右文",
    englishName: "Split Right-Left",
    description: "与经典左文右图交替使用，打造富有韵律的多页商店画廊节奏",
    recommendedRatio: "16:9",
  },
  {
    id: "hero-3d-tilt",
    name: "3D 悬浮透视",
    englishName: "3D Perspective Hero",
    description: "借鉴 OSG 3D 倾斜构图，为桌面窗口赋予立体纵深感与现代视觉冲击",
    recommendedRatio: "16:9 / 2:3",
  },
  {
    id: "bottom-caption-editorial",
    name: "上图下文画报",
    englishName: "Editorial Bottom Caption",
    description: "杂志感极简留白构图，上方聚焦应用高清界面，底部以高对比度大字收束",
    recommendedRatio: "16:9 / 1:1",
  },
  {
    id: "top-header-full",
    name: "顶部标题居中全景",
    englishName: "Top Header + Full Window",
    description: "顶部居中大标题与副标题，下方完整展示高清应用主界面",
    recommendedRatio: "16:9 / 1:1",
  },
  {
    id: "poster-spotlight",
    name: "2:3 海报冲击构图",
    englishName: "Poster Spotlight",
    description: "顶部品牌 Slogan，中下部放大特写核心窗口并自然裁切溢出，视觉张力更强",
    recommendedRatio: "2:3",
  },
  {
    id: "fluent-bento-grid",
    name: "Bento 特性网格",
    englishName: "Fluent Bento Grid",
    description: "融合 Fluent Design 亚克力卡片，主窗口搭配悬浮核心指标与卖点卡片",
    recommendedRatio: "16:9 / 2:3",
  },
  {
    id: "diagonal-day-night",
    name: "对角线日夜双色对比",
    englishName: "Split-Diagonal Day/Night",
    description:
      "流光暗夜极光底色配居中锐利卡片，双层 DOM + clip-path 精准呈现暖纸日间与黑曜夜间对角穿插对比",
    recommendedRatio: "16:9 / 2:3 / 1:1",
  },
  {
    id: "floating-callout-showcase",
    name: "悬浮卖点标注",
    englishName: "Floating Callouts",
    description:
      "主窗口居中呈现，四周悬浮 3 枚毛玻璃特性标注胶囊与微光指示点，直击核心功能亮点",
    recommendedRatio: "16:9 / 2:3 / 1:1",
  },
  {
    id: "multi-window-cascade",
    name: "双窗叠影景深",
    englishName: "Layered Depth Cascade",
    description:
      "主副双窗口错落叠影呈现桌面级多任务层次感，文字零畸变且极具立体纵深",
    recommendedRatio: "16:9 / 2:3",
  },
  {
    id: "minimal-gallery-frame",
    name: "美术馆画框留白",
    englishName: "Gallery Museum Frame",
    description:
      "瑞士网格级极简细线画框与优雅留白，适合设计工具、写作与效率软件的高级感展示",
    recommendedRatio: "16:9 / 2:3 / 1:1",
  },
];

export const BACKGROUND_PRESETS: Record<BackgroundPresetId, BackgroundPreset> = {
  "win11-bloom": {
    id: "win11-bloom",
    name: "Win11 Bloom",
    englishName: "Classic Blue-Violet Glow",
    fallbackColor: "#0a1638",
    backgroundCss:
      "linear-gradient(135deg, #07122e 0%, #0d2359 42%, #1d3f8f 74%, #101b42 100%)",
    glowCss:
      "radial-gradient(ellipse 68% 60% at 72% 48%, rgba(56, 189, 248, 0.42) 0%, rgba(59, 130, 246, 0.24) 38%, transparent 72%), radial-gradient(ellipse 52% 55% at 24% 82%, rgba(139, 92, 246, 0.34) 0%, transparent 68%), radial-gradient(ellipse 40% 38% at 80% 18%, rgba(96, 165, 250, 0.28) 0%, transparent 65%)",
    isDark: true,
    swatchCss: "linear-gradient(135deg, #0b1b4a 0%, #2563eb 55%, #7c3aed 100%)",
  },
  "aurora-obsidian": {
    id: "aurora-obsidian",
    name: "深邃极光流光",
    englishName: "Obsidian Aurora Silk",
    fallbackColor: "#04090e",
    backgroundCss:
      "linear-gradient(145deg, #04090e 0%, #061017 50%, #07131a 100%)",
    glowCss:
      "radial-gradient(ellipse 58% 54% at 16% 86%, rgba(13, 74, 88, 0.55) 0%, transparent 70%), radial-gradient(ellipse 50% 48% at 54% 92%, rgba(10, 54, 58, 0.48) 0%, transparent 70%), radial-gradient(ellipse 44% 42% at 84% 18%, rgba(89, 66, 30, 0.32) 0%, transparent 68%)",
    isDark: true,
    swatchCss:
      "linear-gradient(135deg, #04090e 0%, #0d4a58 55%, #59421e 100%)",
  },
  "light-mica": {
    id: "light-mica",
    name: "Mica 云母浅灰",
    englishName: "Light Mica",
    fallbackColor: "#eef2f7",
    backgroundCss:
      "linear-gradient(145deg, #f5f7fb 0%, #e9eff7 52%, #dfe7f2 100%)",
    glowCss:
      "radial-gradient(ellipse 60% 55% at 15% 15%, rgba(147, 197, 253, 0.35) 0%, transparent 65%), radial-gradient(ellipse 55% 55% at 88% 85%, rgba(196, 181, 253, 0.32) 0%, transparent 68%)",
    isDark: false,
    swatchCss: "linear-gradient(135deg, #f8fafc 0%, #dbeafe 55%, #e2e8f0 100%)",
  },
  "dark-acrylic": {
    id: "dark-acrylic",
    name: "Acrylic 暗夜深空",
    englishName: "Dark Acrylic",
    fallbackColor: "#0c0f17",
    backgroundCss:
      "linear-gradient(140deg, #0a0d14 0%, #111827 50%, #0f172a 100%)",
    glowCss:
      "radial-gradient(ellipse 55% 50% at 78% 22%, rgba(99, 102, 241, 0.26) 0%, transparent 68%), radial-gradient(ellipse 50% 45% at 20% 80%, rgba(14, 165, 233, 0.2) 0%, transparent 65%)",
    isDark: true,
    swatchCss: "linear-gradient(135deg, #090d16 0%, #1e293b 55%, #312e81 100%)",
  },
  "aurora-teal": {
    id: "aurora-teal",
    name: "极光青绿",
    englishName: "Aurora Teal",
    fallbackColor: "#06202b",
    backgroundCss:
      "linear-gradient(135deg, #041b24 0%, #0a3644 48%, #0f5257 100%)",
    glowCss:
      "radial-gradient(ellipse 62% 55% at 74% 35%, rgba(45, 212, 191, 0.36) 0%, transparent 68%), radial-gradient(ellipse 48% 50% at 18% 82%, rgba(56, 189, 248, 0.28) 0%, transparent 66%)",
    isDark: true,
    swatchCss: "linear-gradient(135deg, #042f2e 0%, #0d9488 55%, #38bdf8 100%)",
  },
  "warm-sunset": {
    id: "warm-sunset",
    name: "暖阳琥珀",
    englishName: "Warm Sunset",
    fallbackColor: "#2b1318",
    backgroundCss:
      "linear-gradient(135deg, #27111a 0%, #5c2229 45%, #b45309 100%)",
    glowCss:
      "radial-gradient(ellipse 60% 55% at 76% 32%, rgba(251, 191, 36, 0.34) 0%, transparent 68%), radial-gradient(ellipse 50% 50% at 22% 84%, rgba(244, 63, 94, 0.32) 0%, transparent 68%)",
    isDark: true,
    swatchCss: "linear-gradient(135deg, #450a0a 0%, #ea580c 55%, #fbbf24 100%)",
  },
  "minimal-white": {
    id: "minimal-white",
    name: "极简纯白",
    englishName: "Minimal White",
    fallbackColor: "#ffffff",
    backgroundCss: "#ffffff",
    isDark: false,
    swatchCss: "#ffffff",
  },
  "minimal-black": {
    id: "minimal-black",
    name: "极简纯黑",
    englishName: "Minimal Black",
    fallbackColor: "#09090b",
    backgroundCss: "#09090b",
    isDark: true,
    swatchCss: "#09090b",
  },
};

export const BACKGROUND_PRESET_LIST: BackgroundPreset[] =
  Object.values(BACKGROUND_PRESETS);

export const BACKGROUND_IMAGE_PRESETS: Record<
  BackgroundImageId,
  BackgroundImagePreset
> = {
  "win11-dreamscape-core": {
    id: "win11-dreamscape-core",
    name: "Dreamscape 晨曦柔光",
    englishName: "Dreamscape Core",
    src: win11DreamscapeCore.src,
    fallbackColor: "#e6edf7",
    isDark: false,
  },
  "win11-dreamscape-productivity": {
    id: "win11-dreamscape-productivity",
    name: "Dreamscape 蔚蓝效率",
    englishName: "Dreamscape Productivity",
    src: win11DreamscapeProductivity.src,
    fallbackColor: "#1453b8",
    isDark: true,
  },
  "win11-dreamscape-premium": {
    id: "win11-dreamscape-premium",
    name: "Dreamscape 紫金旗舰",
    englishName: "Dreamscape Premium",
    src: win11DreamscapePremium.src,
    fallbackColor: "#3b2c6e",
    isDark: true,
  },
  "win11-anniversary-dark": {
    id: "win11-anniversary-dark",
    name: "Win11 周年暗夜",
    englishName: "11th Anniversary Dark",
    src: win11AnniversaryDark.src,
    fallbackColor: "#0b1c47",
    isDark: true,
  },
  "win11-anniversary-light": {
    id: "win11-anniversary-light",
    name: "Win11 周年晴空",
    englishName: "11th Anniversary Light",
    src: win11AnniversaryLight.src,
    fallbackColor: "#dbeafe",
    isDark: false,
  },
};

export const BACKGROUND_IMAGE_LIST: BackgroundImagePreset[] = Object.values(
  BACKGROUND_IMAGE_PRESETS
);

/** Helper to compute relative luminance of a hex color to decide auto text contrast */
export function isHexColorDark(hex: string): boolean {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return true;
  }
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.58;
}
