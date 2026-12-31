import { SlideConfig, StudioProjectConfig } from "@/types/schema";

export const DEFAULT_SLIDES: SlideConfig[] = [
  {
    id: "slide-1",
    name: "主视觉 · 智能工作台",
    layout: "split-left-right",
    copy: {
      badge: "Windows 11 原生打造",
      title: "新一代桌面\n智能效率工作台",
      subtitle:
        "融合文档、任务流与本地 AI 助手，原生 Fluent Design 质感，启动快至毫秒级。",
      tags: ["Mica 云母质感", "本地优先", "快捷键驱动"],
      titleScale: 1,
      textColorMode: "auto",
    },
    window: {
      cornerStyle: "rounded",
      shadowIntensity: "elevated",
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    },
    background: {
      mode: "preset",
      presetId: "win11-bloom",
      imageId: "win11-anniversary-dark",
      solidColor: "#0f172a",
      gradientFrom: "#0f172a",
      gradientTo: "#1d4ed8",
      gradientAngle: 135,
    },
    assets: {
      screenshotUrl: null,
      logoUrl: null,
      mockupVariant: "workspace",
    },
    bentoCards: [
      {
        id: "b1",
        label: "冷启动速度",
        value: "0.18s",
        description: "原生 WinUI 3 渲染管线",
      },
      {
        id: "b2",
        label: "离线可用",
        value: "100%",
        description: "端到端加密本地数据库",
      },
      {
        id: "b3",
        label: "多端同步",
        value: "实时",
        description: "OneDrive 与局域网秒级同步",
      },
    ],
  },
  {
    id: "slide-2",
    name: "全景展示 · 数据洞察",
    layout: "top-header-full",
    copy: {
      badge: "实时遥测与专注分析",
      title: "全景工作流洞察，一屏尽在掌握",
      subtitle:
        "自动汇总团队里程碑、代码交付节奏与深度专注时长，让每一次复盘都有据可依。",
      tags: ["实时图表", "自定义看板", "一键导出报告"],
      titleScale: 1,
      textColorMode: "auto",
    },
    window: {
      cornerStyle: "rounded",
      shadowIntensity: "elevated",
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    },
    background: {
      mode: "preset",
      presetId: "dark-acrylic",
      imageId: "win11-dreamscape-premium",
      solidColor: "#0c0f17",
      gradientFrom: "#0f172a",
      gradientTo: "#312e81",
      gradientAngle: 140,
    },
    assets: {
      screenshotUrl: null,
      logoUrl: null,
      mockupVariant: "analytics",
    },
    bentoCards: [
      {
        id: "b1",
        label: "专注时长提升",
        value: "+42%",
        description: "智能免打扰与番茄钟联动",
      },
      {
        id: "b2",
        label: "自动化规则",
        value: "120+",
        description: "支持 Webhook 与脚本触发",
      },
      {
        id: "b3",
        label: "内存占用",
        value: "< 85MB",
        description: "轻量驻留，不拖慢系统",
      },
    ],
  },
  {
    id: "slide-3",
    name: "Bento 卖点 · 命令面板",
    layout: "fluent-bento-grid",
    copy: {
      badge: "Fluent Design System",
      title: "指尖轻敲，万物即达",
      subtitle:
        "全局命令面板与多维亚克力卡片协同，为你带来丝滑流畅的 Windows 11 桌面体验。",
      tags: ["Alt + Space 呼出", "插件生态", "深浅主题自适应"],
      titleScale: 1,
      textColorMode: "auto",
    },
    window: {
      cornerStyle: "rounded",
      shadowIntensity: "soft",
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    },
    background: {
      mode: "preset",
      presetId: "light-mica",
      imageId: "win11-dreamscape-core",
      solidColor: "#eef2f7",
      gradientFrom: "#f8fafc",
      gradientTo: "#dbeafe",
      gradientAngle: 145,
    },
    assets: {
      screenshotUrl: null,
      logoUrl: null,
      mockupVariant: "command",
    },
    bentoCards: [
      {
        id: "b1",
        label: "全局检索延迟",
        value: "12ms",
        description: "毫秒级索引百万条本地笔记",
      },
      {
        id: "b2",
        label: "生态扩展",
        value: "80+ 插件",
        description: "直连 GitHub、Notion 与日历",
      },
      {
        id: "b3",
        label: "视觉体验",
        value: "120Hz",
        description: "完整支持高刷丝滑过渡动画",
      },
    ],
  },
  {
    id: "slide-4",
    name: "日夜双色 · 对角对比",
    layout: "diagonal-day-night",
    copy: {
      badge: "日夜双色主题 · 阅读级排版",
      title: "晨光暖纸与暗夜黑曜，一划切换",
      subtitle:
        "专为长时间沉浸阅读与桌面写作调校的双色光影系统，无论白昼或深夜皆清晰舒适。",
      tags: ["暖纸护眼模式", "黑曜暗墨主题", "书籍级衬线排版"],
      titleScale: 1,
      textColorMode: "auto",
    },
    window: {
      cornerStyle: "sharp",
      shadowIntensity: "elevated",
      scale: 1,
      offsetX: 0,
      offsetY: 0,
      diagonalSplit: 52,
      diagonalSlant: 16,
    },
    background: {
      mode: "preset",
      presetId: "aurora-obsidian",
      imageId: "win11-anniversary-dark",
      solidColor: "#04090e",
      gradientFrom: "#04090e",
      gradientTo: "#0d4a58",
      gradientAngle: 145,
    },
    assets: {
      screenshotUrl: null,
      darkScreenshotUrl: null,
      logoUrl: null,
      mockupVariant: "workspace",
    },
    bentoCards: [
      {
        id: "b1",
        label: "对比度调校",
        value: "AAA",
        description: "暖纸与暗墨双色科学护眼",
      },
      {
        id: "b2",
        label: "字体排版",
        value: "Serif",
        description: "出版级行距与字重层次",
      },
      {
        id: "b3",
        label: "主题跟随",
        value: "自动",
        description: "随 Windows 11 日落自动切换",
      },
    ],
  },
];

export const DEFAULT_PROJECT: StudioProjectConfig = {
  schemaVersion: "1.0",
  projectName: "FlowDesk Studio 宣传图集",
  canvasPresetId: "desktop-1080p",
  slides: DEFAULT_SLIDES,
};

export function createNewSlide(index: number): SlideConfig {
  const id = `slide-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    name: `宣传页 ${index}`,
    layout: "poster-spotlight",
    copy: {
      badge: "Microsoft Store 精选",
      title: "重新定义你的\nWindows 桌面体验",
      subtitle: "专为高效创作者打造的现代桌面应用，兼具美学与极致性能。",
      tags: ["原生性能", "极简设计"],
      titleScale: 1,
      textColorMode: "auto",
    },
    window: {
      cornerStyle: "rounded",
      shadowIntensity: "elevated",
      scale: 1,
      offsetX: 0,
      offsetY: 0,
    },
    background: {
      mode: "preset",
      presetId: "aurora-teal",
      imageId: "win11-dreamscape-productivity",
      solidColor: "#06202b",
      gradientFrom: "#042f2e",
      gradientTo: "#0284c7",
      gradientAngle: 135,
    },
    assets: {
      screenshotUrl: null,
      logoUrl: null,
      mockupVariant: "workspace",
    },
    bentoCards: [
      {
        id: "b1",
        label: "启动速度",
        value: "0.2s",
        description: "原生编译，即点即开",
      },
      {
        id: "b2",
        label: "用户评分",
        value: "4.9 ★",
        description: "深受效率用户喜爱",
      },
      {
        id: "b3",
        label: "安全可靠",
        value: "本地加密",
        description: "隐私数据完全由你掌控",
      },
    ],
  };
}
