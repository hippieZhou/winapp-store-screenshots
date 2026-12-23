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
];

export interface TemplatePack {
  id: string;
  name: string;
  badge: string;
  description: string;
  slides: SlideConfig[];
}

export const OSG_WINDOWS_FLAGSHIP_SLIDES: SlideConfig[] = [
  {
    id: "osg-slide-1",
    name: "3D 主视觉 · 旗舰登场",
    layout: "hero-3d-tilt",
    copy: {
      badge: "Windows 11 旗舰级体验",
      title: "重新构想你的\n桌面生产力中心",
      subtitle:
        "参考现代商店高转化 3D 透视构图，第一眼呈现应用核心界面与专业级 Fluent 视觉质感。",
      tags: ["3D 悬浮透视", "原生 WinUI 3", "高刷丝滑"],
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
      solidColor: "#0a1638",
      gradientFrom: "#07122e",
      gradientTo: "#1d3f8f",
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
        description: "原生编译，即点即用",
      },
      {
        id: "b2",
        label: "离线可用",
        value: "100%",
        description: "本地加密，安全可控",
      },
      {
        id: "b3",
        label: "硬件加速",
        value: "NPU + GPU",
        description: "丝滑流畅低功耗",
      },
    ],
  },
  {
    id: "osg-slide-2",
    name: "镜像节奏 · 实时洞察",
    layout: "split-right-left",
    copy: {
      badge: "全局数据与专注看板",
      title: "关键进度与效能\n一眼清晰可见",
      subtitle:
        "左图右文镜像构图与首图形成交替节奏，让用户在翻阅商店画廊时保持视觉新鲜感。",
      tags: ["实时遥测", "自定义视图", "一键导出"],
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
      gradientFrom: "#041b24",
      gradientTo: "#0f5257",
      gradientAngle: 135,
    },
    assets: {
      screenshotUrl: null,
      logoUrl: null,
      mockupVariant: "analytics",
    },
    bentoCards: [
      {
        id: "b1",
        label: "专注提升",
        value: "+42%",
        description: "智能免打扰联动",
      },
      {
        id: "b2",
        label: "自动化规则",
        value: "120+",
        description: "跨工具无缝协作",
      },
      {
        id: "b3",
        label: "内存占用",
        value: "< 85MB",
        description: "轻盈常驻不卡顿",
      },
    ],
  },
  {
    id: "osg-slide-3",
    name: "极简画报 · 快捷指令",
    layout: "bottom-caption-editorial",
    copy: {
      badge: "Editorial 杂志级留白",
      title: "指尖轻敲，复杂操作一步直达",
      subtitle:
        "上方大画幅呈现清晰完整的桌面界面，底部高对比度排版聚焦核心卖点，适合深度功能展示。",
      tags: ["Alt + Space 呼出", "12ms 本地检索", "丰富插件"],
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
      gradientFrom: "#f5f7fb",
      gradientTo: "#dfe7f2",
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
        label: "检索延迟",
        value: "12ms",
        description: "百万文档瞬时命中",
      },
      {
        id: "b2",
        label: "插件扩展",
        value: "80+",
        description: "开放生态按需安装",
      },
      {
        id: "b3",
        label: "主题适配",
        value: "深浅自动",
        description: "跟随系统无缝切换",
      },
    ],
  },
  {
    id: "osg-slide-4",
    name: "Bento 指标 · 强力收口",
    layout: "fluent-bento-grid",
    copy: {
      badge: "Microsoft Store 精选架构",
      title: "为重度桌面创作者而生",
      subtitle:
        "用直观的量化数据卡片配合主界面完成最后一击，显著提升商店详情页下载转化率。",
      tags: ["ARM64 原生", "企业级加密", "零广告打扰"],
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
      gradientFrom: "#0a0d14",
      gradientTo: "#0f172a",
      gradientAngle: 140,
    },
    assets: {
      screenshotUrl: null,
      logoUrl: null,
      mockupVariant: "workspace",
    },
    bentoCards: [
      {
        id: "b1",
        label: "启动耗时",
        value: "0.18s",
        description: "原生 WinUI 3 极速渲染",
      },
      {
        id: "b2",
        label: "用户好评",
        value: "4.9 ★",
        description: "Microsoft Store 高分口碑",
      },
      {
        id: "b3",
        label: "隐私保障",
        value: "100% 本地",
        description: "核心数据离线端到端加密",
      },
    ],
  },
];

export const TEMPLATE_PACKS: TemplatePack[] = [
  {
    id: "fluent-classic",
    name: "Fluent 经典套组",
    badge: "3 页",
    description: "左文右图 + 顶部全景 + Bento 网格，稳健百搭",
    slides: DEFAULT_SLIDES,
  },
  {
    id: "osg-windows-flagship",
    name: "OSG 旗舰转化套组",
    badge: "4 页 · 新",
    description: "3D 透视 + 镜像左图右文 + 极简画报 + Bento 指标收口",
    slides: OSG_WINDOWS_FLAGSHIP_SLIDES,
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
