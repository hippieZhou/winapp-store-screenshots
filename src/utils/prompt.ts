import { LAYOUT_TEMPLATES } from "@/data/presets";
import { CanvasPreset, LayoutTemplateId, SlideConfig } from "@/types/schema";

const TEMPLATES_WITH_TAGS = new Set<LayoutTemplateId>([
  "split-left-right",
  "split-right-left",
  "hero-3d-tilt",
  "bottom-caption-editorial",
  "poster-spotlight",
  "multi-window-cascade",
  "minimal-gallery-frame",
]);

const TEMPLATES_WITHOUT_SQUARE_TAGS = new Set<LayoutTemplateId>([
  "split-left-right",
  "split-right-left",
  "hero-3d-tilt",
  "multi-window-cascade",
  "minimal-gallery-frame",
]);

export function templateSupportsTags(
  layout: LayoutTemplateId,
  isSquare: boolean
): boolean {
  if (!TEMPLATES_WITH_TAGS.has(layout)) return false;
  if (isSquare && TEMPLATES_WITHOUT_SQUARE_TAGS.has(layout)) return false;
  return true;
}

export function templateSupportsSubtitle(
  layout: LayoutTemplateId,
  isSquare: boolean
): boolean {
  if (
    isSquare &&
    (layout === "fluent-bento-grid" || layout === "floating-callout-showcase")
  ) {
    return false;
  }
  return true;
}

/**
 * Generates a ready-to-copy AI prompt tailored to the currently active
 * Microsoft Store canvas preset and layout template.
 */
export function buildCopyPrompt(
  slide: SlideConfig,
  preset: CanvasPreset
): string {
  const tpl =
    LAYOUT_TEMPLATES.find((t) => t.id === slide.layout) ?? LAYOUT_TEMPLATES[0];
  const isSquare = preset.width === preset.height;
  const hasTags = templateSupportsTags(slide.layout, isSquare);
  const hasSubtitle = templateSupportsSubtitle(slide.layout, isSquare);
  const hasBento =
    slide.layout === "fluent-bento-grid" ||
    slide.layout === "floating-callout-showcase";

  const fieldRules: string[] = [
    `- **顶部角标 (badge)**：4~10 个字，提炼定位或平台亮点（如「Windows 11 原生打造」）。`,
    `- **主标题 (title)**：8~16 个字，简洁有力、直击核心价值；如需视觉换行，可使用 1 个换行符拆成 2 行。`,
  ];

  if (hasSubtitle) {
    fieldRules.push(
      `- **副标题说明 (subtitle)**：18~36 个字，补充说明核心能力与使用场景，避免空泛套话。`
    );
  }

  if (hasTags) {
    fieldRules.push(
      `- **特性标签 (tags)**：3 个短标签，每个 3~6 个字，用中文逗号分隔（例如：Mica 质感，本地优先，快捷键驱动）。`
    );
  }

  if (hasBento) {
    fieldRules.push(
      `- **Bento 悬浮指标卡片 (3 张)**：每张包含「指标名 (4~6 字)」「核心数值 (极短，如 0.18s / +42% / 100%)」「简短说明 (8~14 字)」。`
    );
  }

  fieldRules.push(
    `- **商店后台截图说明 (Caption)**：≤ 200 字符的一句话无障碍/功能描述，用于填写在 Partner Center 截图说明栏。`
  );

  const outputLines: string[] = [`顶部角标：...`, `主标题：...`];
  if (hasSubtitle) {
    outputLines.push(`副标题：...`);
  }
  if (hasTags) {
    outputLines.push(`特性标签：标签1, 标签2, 标签3`);
  }
  if (hasBento) {
    outputLines.push(
      `卡片 1：指标名 | 核心数值 | 简短说明`,
      `卡片 2：指标名 | 核心数值 | 简短说明`,
      `卡片 3：指标名 | 核心数值 | 简短说明`
    );
  }
  outputLines.push(`商店后台 Caption（≤200 字符）：...`);

  return [
    `你是一名资深 Microsoft Store 桌面应用增长文案专家。请结合我接下来提供的应用介绍/上下文，为当前宣传图生成高转化的中文商业文案。`,
    ``,
    `【当前画布与模板】`,
    `- 画布规格：${preset.name}（${preset.ratioLabel}，${preset.exportWidth} × ${preset.exportHeight}）`,
    `- 排版模板：${tpl.name}（${tpl.englishName}）`,
    `- 构图特点：${tpl.description}`,
    ``,
    `【文案字段与字数要求】`,
    ...fieldRules,
    ``,
    `【输出格式要求】`,
    `请直接按以下格式输出 2 组不同风格的候选文案（风格 A：专业克制；风格 B：强转化卖点），不要输出多余解释：`,
    ...outputLines,
    ``,
    `【我的应用上下文】`,
    `（请在此粘贴你的应用简介、核心功能或本页截图对应的亮点）`,
  ].join("\n");
}
