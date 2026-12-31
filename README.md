<div align="center">
  <img src="./assets/app-icon.png" alt="WinApp Store Screenshots" width="96" height="96" />
  <h1>WinApp Store Screenshots</h1>
  <p><strong>Microsoft Store 应用宣传图与 Windows 图标一站式生成工作台</strong></p>
  <p>
    配置驱动 · 本地可视化画布 · 11 套商业构图模板 · 严格无透明通道 PNG / ZIP 导出 · 内置 PNG 转 ICO 工具
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Microsoft_Store-Compliant-0078D4?style=flat-square&logo=windows" alt="Microsoft Store Compliant" />
    <img src="https://img.shields.io/badge/License-MIT-22C55E?style=flat-square" alt="MIT License" />
  </p>

  <p>
    <a href="#模板效果一览">模板效果一览</a> •
    <a href="#核心特性">核心特性</a> •
    <a href="#内置-png-转-ico-图标生成器">PNG 转 ICO</a> •
    <a href="#本地环境搭建与启动指南">快速开始</a> •
    <a href="#目录结构">目录结构</a> •
    <a href="#配置文件格式json-schema">JSON Schema</a>
  </p>
</div>

<br />

<p align="center">
  <img src="./assets/dashboard.png" alt="WinApp Store Screenshots 工作台预览" width="100%" />
</p>

> 灵感参考自 [ParthJadhav/app-store-screenshots](https://github.com/ParthJadhav/app-store-screenshots) 与 [dotnetdreamer/open-screenshot-generator](https://github.com/dotnetdreamer/open-screenshot-generator)，并针对 **Windows 11 桌面生态**、**Fluent Design 设计系统** 与 **Microsoft Partner Center 官方上架规范** 进行了全面定制与增强。

---

## 模板效果一览

内置 **11 套模块化商业构图模板**（均支持 `16:9` / `4K` / `2:3` / `1:1` 全尺寸自适应、画布原位双击编辑与无透明通道高清导出）：

<table>
  <tbody>
    <tr>
      <td align="center" width="50%">
        <img src="./assets/showcase/01-split-left-right.png" alt="经典左文右图" width="100%" /><br />
        <strong>经典左文右图</strong> <code>split-left-right</code><br />
        <sub>左侧品牌徽章、主副标题与标签，右侧带立体投影的应用窗口（推荐 16:9）</sub>
      </td>
      <td align="center" width="50%">
        <img src="./assets/showcase/02-split-right-left.png" alt="镜像左图右文" width="100%" /><br />
        <strong>镜像左图右文</strong> <code>split-right-left</code><br />
        <sub>与左文右图交替排布，打造富有韵律的多页商店画廊节奏（推荐 16:9）</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="50%">
        <img src="./assets/showcase/03-hero-3d-tilt.png" alt="3D 悬浮透视" width="100%" /><br />
        <strong>3D 悬浮透视</strong> <code>hero-3d-tilt</code><br />
        <sub>立体纵深透视构图，赋予桌面应用窗口更强视觉冲击力（推荐 16:9 / 2:3）</sub>
      </td>
      <td align="center" width="50%">
        <img src="./assets/showcase/04-bottom-caption-editorial.png" alt="上图下文画报" width="100%" /><br />
        <strong>上图下文画报</strong> <code>bottom-caption-editorial</code><br />
        <sub>杂志感极简留白构图，上方聚焦高清界面，底部大字收束（推荐 16:9 / 1:1）</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="50%">
        <img src="./assets/showcase/05-top-header-full.png" alt="顶部标题居中全景" width="100%" /><br />
        <strong>顶部标题居中全景</strong> <code>top-header-full</code><br />
        <sub>顶部居中大标题与副标题，下方完整铺展高清应用主界面（推荐 16:9 / 1:1）</sub>
      </td>
      <td align="center" width="50%">
        <img src="./assets/showcase/06-poster-spotlight.png" alt="2:3 海报冲击构图" width="100%" /><br />
        <strong>2:3 海报冲击构图</strong> <code>poster-spotlight</code><br />
        <sub>顶部品牌 Slogan，中下部放大特写核心窗口并自然出血裁切（推荐 2:3）</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="50%">
        <img src="./assets/showcase/07-fluent-bento-grid.png" alt="Bento 特性网格" width="100%" /><br />
        <strong>Bento 特性网格</strong> <code>fluent-bento-grid</code><br />
        <sub>融合 Fluent Design 亚克力卡片，主窗口搭配 3 张核心指标卖点卡片（推荐 16:9 / 2:3）</sub>
      </td>
      <td align="center" width="50%">
        <img src="./assets/showcase/09-floating-callout-showcase.png" alt="悬浮卖点标注" width="100%" /><br />
        <strong>悬浮卖点标注</strong> <code>floating-callout-showcase</code><br />
        <sub>主窗口居中呈现，四周悬浮 3 枚毛玻璃特性标注胶囊与微光指示点（全比例）</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="50%">
        <img src="./assets/showcase/10-multi-window-cascade.png" alt="双窗叠影景深" width="100%" /><br />
        <strong>双窗叠影景深</strong> <code>multi-window-cascade</code><br />
        <sub>主副双窗口错落叠影呈现多任务景深层次，支持独立上传副窗口截图（推荐 16:9 / 2:3）</sub>
      </td>
      <td align="center" width="50%">
        <img src="./assets/showcase/11-minimal-gallery-frame.png" alt="美术馆画框留白" width="100%" /><br />
        <strong>美术馆画框留白</strong> <code>minimal-gallery-frame</code><br />
        <sub>瑞士网格级极简细线画框与优雅留白，适合设计、写作与效率工具展示（全比例）</sub>
      </td>
    </tr>
    <tr>
      <td align="center" colspan="2">
        <img src="./assets/showcase/08-diagonal-day-night.png" alt="对角线日夜双色对比" width="76%" /><br />
        <strong>对角线日夜双色对比</strong> <code>diagonal-day-night</code><br />
        <sub>深邃极光流光背景 + 双层 DOM <code>clip-path</code> 像素级精准反色，支持画布直接拖拽日夜分割线及上传日/夜双截图</sub>
      </td>
    </tr>
  </tbody>
</table>

---

## 核心特性

### 1. Microsoft Store 官方画布规范与合规辅助

| 预设名称 | 比例 | 导出分辨率 | 合规辅助与适用场景 |
| :--- | :---: | :---: | :--- |
| **桌面应用截图** (`desktop-1080p`) | `16:9` | `1920 × 1080` | 满足 ≥ `1366×768` 官方要求；超过 10 张上限自动提醒 |
| **超级主视觉图** (`super-hero-4k`) | `16:9` | `3840 × 2160` (`2x`) | 底部 1/3 遮挡安全线 + **自动提醒无文字规范并支持一键纯视觉模式** |
| **2:3 海报封面** (`poster-2x3`) | `2:3` | `1440 × 2160` | 商店列表页核心转化封面，内置底部 1/3 系统遮挡预警线 |
| **1:1 方形图** (`box-1x1`) | `1:1` | `1080 × 1080` | 应用磁贴与推广卡片，支持一键切换纯视觉模式 |

- **安全区参考线开关**：预览舞台底部可一键开启/关闭官方安全区参考线，仅预览可见、导出时自动隐藏。
- **单页 `Caption` 说明与清单导出**：右侧「文案」面板支持填写 Partner Center 截图说明（≤ 200 字符，实时计数），批量导出 ZIP 时自动生成 `captions.txt`。

### 2. 自适应窗口外壳与画布直觉交互

- **自适应主题色与原图比例 (`<WindowsFrame />` + `<InteractiveWindowSlot />`)**：上传应用截图后自动采样顶部边缘色值与明暗度，智能匹配窗口底色、1px DWM 高光描边与环境投影；外框按截图真实宽高比自动贴合（零裁切、零黑边）。
- **画布拖拽移动与四角缩放**：悬停窗口即可拖拽调整 `offsetX / offsetY`（靠近中心自动磁吸归零，按住 `Alt` 临时关闭磁吸），拖住四角圆点平滑缩放（`40% ~ 180%`），并支持一键复位。
- **原位双击编辑与严格排版控制**：全部模板标题、副标题、角标、标签与指标卡片均可直接在画布双击编辑；**顶部角标与主标题默认严格单行不自动折行，仅在用户显式输入回车换行时折行**。
- **工作台级效率闭环**：内置 `localStorage` 本地自动持久化（含超限自动降级保护）、30 步撤销/重做（`Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z`）、页面上下排序、Logo 一键同步到全部页面，以及高危重置操作二次确认。

### 3. 背景系统与 AI 文案提示词

- **4 种背景模式**：
  - **8 套 Fluent 预设**：Win11 Bloom、深邃极光流光 (`aurora-obsidian`)、Mica 云母浅灰、Acrylic 暗夜深空、极光青绿、暖阳琥珀、极简纯白、极简纯黑。
  - **5 张内置 4K Windows 11 壁纸**：Dreamscape（晨曦柔光 / 蔚蓝效率 / 紫金旗舰）、Win11 周年（暗夜 / 晴空），自动计算文字对比度与实底兜底色。
  - **自定义纯色 / 自定义角度双色线性渐变**。
- **AI 文案提示词生成器**：根据当前画布规格与所选模板自动生成结构化中文商业文案提示词（含字数规范、指标卡片与 ≤ 200 字符 `Caption` 要求），一键复制给任意 AI 应用即可产出高转化文案。

### 4. 严格无透明通道导出与配置 I/O

- **Opaque RGB PNG 导出**：通过视口外 1:1 全分辨率离屏节点渲染并二次合成至 `alpha: false` 实底 Canvas，确保单张 PNG 与全量 ZIP 均严格不含 Alpha 透明通道，直接通过 Microsoft Store 审核。
- **标准 JSON 导入 / 导出**：导出 `.winapp-screenshots.json` 完整保存项目配置与素材，导入时执行严格 Schema 校验与 `slide.id` 自动去重。

---

## 内置 PNG 转 ICO 图标生成器

点击工作台顶部 **「PNG 转 ICO」** 或直接访问 `/ico-converter`，即可纯本地为 Windows 应用生成图标资源：

- **标准多分辨率 `.ico` 打包**：按 Microsoft `ICONDIR` + 32-bit RGBA PNG-in-ICO 规范，自由勾选嵌入 `16` / `24` / `32` / `48` / `64` / `128` / `256` px 尺寸。
- **一键导出 `300×300` Store Logo PNG**：直接生成符合 Partner Center 规格的 `300×300` 商店图标，也可打包导出全部所选尺寸的独立 PNG（ZIP）。
- **微调与实景模拟**：支持居中适应/铺满裁切、安全内边距（`0%~20%`）、圆角裁切（`0%~50%`），并提供 **Win11 任务栏（32px）**、**桌面快捷方式（48px）** 与各尺寸 1:1 真实像素预览。

---

## 技术栈

- **框架**: Next.js 15 (App Router) + React 19 + TypeScript
- **样式与字体**: Tailwind CSS v3 + Lucide React + `next/font/google`（`Inter` & `Lora`）
- **状态管理**: Zustand（`persist` 本地持久化 + Undo/Redo 历史栈）
- **前端导出引擎**: `html-to-image` + `jszip` + 原生 Canvas 二进制 `.ico` 编码器

---

## 目录结构

```text
winapp-store-screenshots/
├── assets/
│   ├── app-icon.png                                # Fluent Design 应用图标
│   ├── welcome.png                                 # 工作台总览截图
│   └── showcase/                                   # 11 套模板标准命名展示图
│       ├── 01-split-left-right.png
│       ├── 02-split-right-left.png
│       ├── 03-hero-3d-tilt.png
│       ├── 04-bottom-caption-editorial.png
│       ├── 05-top-header-full.png
│       ├── 06-poster-spotlight.png
│       ├── 07-fluent-bento-grid.png
│       ├── 08-diagonal-day-night.png
│       ├── 09-floating-callout-showcase.png
│       ├── 10-multi-window-cascade.png
│       └── 11-minimal-gallery-frame.png
├── public/
│   └── app-icon.png                                # 网站顶部品牌图标静态资源
├── src/
│   ├── app/
│   │   ├── globals.css                             # 全局中英文字体栈与工作台样式
│   │   ├── icon.png                                # Next.js 站点 Favicon
│   │   ├── layout.tsx                              # 根布局、字体加载与页面元信息
│   │   ├── page.tsx                                # 三栏式 Studio 主页面、快捷键与离屏导出树
│   │   └── ico-converter/
│   │       └── page.tsx                            # PNG 转 ICO & 300×300 Store Logo 工具页
│   ├── components/
│   │   ├── CanvasRenderer.tsx                      # 画布底座（背景/壁纸/网格/文字色计算与模板分发）
│   │   ├── CanvasStage.tsx                         # 中间预览舞台（自适应缩放 + 安全区 + 4K 合规提醒）
│   │   ├── HeaderToolbar.tsx                       # 顶部栏（品牌图标、ICO 入口、撤销/重做、重置、导入/导出）
│   │   ├── InspectorRight.tsx                      # 右侧属性面板（素材 → 文案/Caption → 窗口 → 背景）
│   │   ├── InteractiveWindowSlot.tsx               # 自适应比例窗口槽位（画布拖拽移动 + 四角缩放 + 复位）
│   │   ├── MockAppPreview.tsx                      # 3 套内置纯 CSS/SVG 占位桌面应用 UI
│   │   ├── SidebarLeft.tsx                         # 左侧栏（Store 尺寸预设 + 页面排序/增删/缩略图列表）
│   │   ├── WindowsFrame.tsx                        # Windows 11 原生窗口外壳（自动采样截图主题色）
│   │   └── templates/                              # 11 套模块化排版模板组件库
│   │       ├── index.ts                            # TEMPLATE_REGISTRY 统一模板注册表
│   │       ├── types.ts                            # TemplateProps 与 TemplateThemeTokens 契约
│   │       ├── TemplatePrimitives.tsx              # 共享积木：EditableText、BrandBadge、TagList
│   │       ├── SplitLeftRightTemplate.tsx          # 经典左文右图
│   │       ├── SplitRightLeftTemplate.tsx          # 镜像左图右文
│   │       ├── Hero3DTiltTemplate.tsx              # 3D 悬浮透视
│   │       ├── BottomCaptionEditorialTemplate.tsx  # 上图下文画报
│   │       ├── TopHeaderFullTemplate.tsx           # 顶部标题居中全景
│   │       ├── PosterSpotlightTemplate.tsx         # 2:3 海报冲击构图
│   │       ├── FluentBentoGridTemplate.tsx         # Bento 特性网格
│   │       ├── DiagonalDayNightTemplate.tsx        # 对角线日夜双色对比
│   │       ├── FloatingCalloutShowcaseTemplate.tsx # 悬浮卖点标注
│   │       ├── MultiWindowCascadeTemplate.tsx      # 双窗叠影景深
│   │       └── MinimalGalleryFrameTemplate.tsx     # 美术馆画框留白
│   ├── data/
│   │   ├── defaults.ts                             # 默认 4 页示例项目与新建页工厂
│   │   └── presets.ts                              # 画布预设、11 套模板元数据、8 套 Fluent 预设与 4K 壁纸
│   ├── images/                                     # 内置 5 张统一命名的 4K Windows 11 候选壁纸
│   ├── store/
│   │   └── useStudioStore.ts                       # Zustand 全局状态、Undo/Redo、本地持久化与 JSON 校验
│   ├── types/
│   │   └── schema.ts                               # 标准项目配置 TypeScript Schema 定义
│   └── utils/
│       ├── export.ts                               # 无透明通道 PNG 导出、ZIP + captions.txt 打包与 JSON 下载
│       ├── ico.ts                                  # 纯前端多尺寸 PNG 转 ICO 编码器 & 300×300 Store Logo 生成
│       └── prompt.ts                               # 基于当前画布与模板动态生成 AI 文案提示词
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## 本地环境搭建与启动指南

### 1. 环境要求

- **Node.js**: `>= 20.17.0`（推荐 Node.js 20 LTS 或 Node.js 22 LTS）
- **包管理器**: `npm >= 10`

### 2. 安装与启动

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev
```

启动完成后访问：
- 宣传图工作台：[http://localhost:3000](http://localhost:3000)
- PNG 转 ICO 图标生成器：[http://localhost:3000/ico-converter](http://localhost:3000/ico-converter)

### 3. 类型检查与生产构建

```bash
# TypeScript 静态类型检查
npx tsc --noEmit

# 构建生产包并启动
npm run build
npm run start
```

---

## 配置文件格式（JSON Schema）

点击顶部工具栏的 **「导出 JSON」** 可保存当前项目为 `.winapp-screenshots.json` 文件，点击 **「导入 JSON」** 可还原整个项目。核心类型定义见 [`src/types/schema.ts`](src/types/schema.ts)：

```json
{
  "schemaVersion": "1.0",
  "projectName": "FlowDesk Studio 宣传图集",
  "canvasPresetId": "desktop-1080p",
  "slides": [
    {
      "id": "slide-1",
      "name": "主视觉 · 智能工作台",
      "layout": "split-left-right",
      "copy": {
        "badge": "Windows 11 原生打造",
        "title": "新一代桌面\n智能效率工作台",
        "subtitle": "融合文档、任务流与本地 AI 助手，原生 Fluent Design 质感。",
        "tags": ["Mica 云母质感", "本地优先", "快捷键驱动"],
        "titleScale": 1,
        "textColorMode": "auto",
        "hideCopy": false,
        "caption": "在原生 Windows 11 桌面工作台中高效管理文档与任务流。"
      },
      "window": {
        "cornerStyle": "rounded",
        "shadowIntensity": "elevated",
        "scale": 1,
        "offsetX": 0,
        "offsetY": 0,
        "diagonalSplit": 52,
        "diagonalSlant": 16
      },
      "background": {
        "mode": "preset",
        "presetId": "win11-bloom",
        "imageId": "win11-anniversary-dark",
        "solidColor": "#0f172a",
        "gradientFrom": "#0f172a",
        "gradientTo": "#1d4ed8",
        "gradientAngle": 135
      },
      "assets": {
        "screenshotUrl": null,
        "darkScreenshotUrl": null,
        "screenshotWidth": null,
        "screenshotHeight": null,
        "logoUrl": null,
        "mockupVariant": "workspace"
      },
      "bentoCards": []
    }
  ]
}
```

---

## 开发注意事项

- **无透明通道保障**: Microsoft Store 审核不允许截图包含透明像素。修改背景或导出逻辑时，请保持 [`src/utils/export.ts`](src/utils/export.ts) 中的 `fallbackColor` 实底填充与 `getContext("2d", { alpha: false })` 合成流程。
- **离屏导出节点**: 编辑画布会根据窗口动态缩放并包含交互辅助元素（选中框、缩放手柄、对角分割手柄、安全区参考线、4K 合规提醒），实际导出使用的是 [`src/app/page.tsx`](src/app/page.tsx) 中挂载在视口外且 `interactive={false}` 的全分辨率原始 DOM 节点。
- **扩展新排版模板**: 在 `src/components/templates/` 新建组件后，依次在 [`src/components/templates/index.ts`](src/components/templates/index.ts)、[`src/types/schema.ts`](src/types/schema.ts)、[`src/data/presets.ts`](src/data/presets.ts) 与 [`src/utils/prompt.ts`](src/utils/prompt.ts) 中注册即可。

---

## License

本项目采用 [MIT License](./LICENSE) 开源许可。
