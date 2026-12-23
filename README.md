# WinApp Store Screenshots — Microsoft Store 应用宣传图生成器

一个**配置驱动 + 本地可视化画布 + 纯浏览器端高清导出**的 Web 应用，专门用于快速制作符合 **Microsoft Store** 上架规范的应用宣传图（Screenshots & Promotional Art）。

灵感参考自 [ParthJadhav/app-store-screenshots](https://github.com/ParthJadhav/app-store-screenshots) 与 [dotnetdreamer/open-screenshot-generator](https://github.com/dotnetdreamer/open-screenshot-generator)，并针对 Windows 11 桌面生态、Fluent Design 设计系统与 Microsoft Partner Center 官方规范进行了全面定制。

![WinApp Store Screenshots 工作台预览](./assets/welcome.png)

---

## 核心特性

- **Microsoft Store 官方画布尺寸与合规辅助**
  - **桌面应用截图 (16:9)**：`1920 × 1080`（超过官方 10 张上限时左侧栏自动提醒）
  - **超级主视觉图 (16:9)**：`3840 × 2160`（画布按 1080p 流畅预览，导出时通过 `pixelRatio: 2` 输出 4K 超清图像）
  - **2:3 海报封面 (2:3)**：`1440 × 2160`（商店列表页核心转化封面）
  - **1:1 方形图 (1:1)**：`1080 × 1080`
  - **官方安全区参考线开关**：预览舞台底部支持一键开启/关闭安全区辅助线（`2:3 海报` 与 `Super Hero 4K` 标出底部 1/3 系统遮挡预警区；`16:9` 与 `1:1` 标出 5% 安全边距），仅预览可见、导出自动隐藏。
- **自适应窗口外壳与画布直觉交互**
  - **自适应主题色与原图比例 (`<WindowsFrame />` + `<InteractiveWindowSlot />`)**：直接完整呈现用户上传的应用截图，自动采样截图顶部边缘色值与明暗度，自适应匹配窗口底色、1px DWM 高光描边与环境投影；外框按截图真实宽高比自动贴合（零裁切、零黑边）。
  - **主画布直接拖拽移动与四角缩放**：悬停窗口即可按住拖拽调整 `offsetX / offsetY`（靠近默认位置自动轻微磁吸归零，按住 `Alt` 临时关闭磁吸）、拖住四角圆点平滑缩放（`40% ~ 180%`），并可在窗口顶部内侧悬浮条或右侧面板一键复位。
  - **画布文本双击原位编辑 (`<EditableText />`)**：全部模板的主标题、副标题、顶部角标、特性标签及 Bento 指标卡片均支持在主画布直接双击修改并自动保存（单行 `Enter` 保存、多行 `Enter` 换行 / `Cmd/Ctrl + Enter` 保存、`Esc` 撤销），与右侧面板实时双向同步。
- **7 套模块化构图模板 + 一键模板组合**
  - **7 套独立封装模板组件**（位于 `src/components/templates/`，通过 `TEMPLATE_REGISTRY` 统一注册）：
    - 经典左文右图 (`split-left-right`)
    - 镜像左图右文 (`split-right-left`)
    - 3D 悬浮透视 (`hero-3d-tilt`)
    - 上图下文画报 (`bottom-caption-editorial`)
    - 顶部标题居中全景 (`top-header-full`)
    - 2:3 海报冲击构图 (`poster-spotlight`)
    - Bento 特性网格 (`fluent-bento-grid`)
  - **2 套「宣传图模板组合」一键切换**：内置 **Fluent 经典套组（3 页）** 与 **OSG 旗舰转化套组（4 页）**，切换组合时自动保留已上传的应用 Logo。
  - **纯视觉模式（隐藏全部文案）**：支持一键隐藏图内全部文字，满足 Microsoft Store 部分 1:1 推广方图禁止包含标题文字的规范。
- **4 种背景模式（含 5 张内置 4K Windows 11 壁纸）**
  - **Fluent 预设**：7 套内置风格（Win11 Bloom、Light Mica、Dark Acrylic、Aurora Teal、Warm Sunset、极简纯白、极简纯黑）。
  - **壁纸图片**：内置 `src/images/` 下的 5 张 4K Windows 11 官方风格壁纸（Dreamscape 晨曦柔光 / 蔚蓝效率 / 紫金旗舰、Win11 周年暗夜 / 晴空），自动匹配文字深浅对比度与无透明通道兜底色。
  - **自定义纯色 / 自定义角度双色线性渐变**。
- **AI 文案提示词生成器**
  - 在右侧「文案」页签底部，根据当前画布规格与排版模板动态生成结构化 AI 提示词（含字段字数规范、Bento 卡片要求与 Partner Center ≤ 200 字符的 `Caption` 说明），支持一键复制发给任意 AI 应用快速生成高转化文案。
- **严格无透明通道 (Opaque RGB) PNG 导出 & 批量 ZIP 打包**
  - 导出管线通过离屏全分辨率节点渲染并二次合成至 `alpha: false` 的实底 Canvas，确保导出 PNG 不含 Alpha 透明通道，符合 Microsoft Store 审核规范；同时支持标准 `.winapp-screenshots.json` 配置导入/导出。

---

## 技术栈

- **框架**: Next.js 15 (App Router) + React 19 + TypeScript
- **样式**: Tailwind CSS v3 + Lucide React
- **状态管理**: Zustand
- **前端导出引擎**: `html-to-image` + `jszip`

---

## 目录结构

```text
winapp-store-screenshots/
├── docs/
│   └── PROMPT.md                             # 初始产品与技术设计需求文档
├── src/
│   ├── app/
│   │   ├── globals.css                       # 全局中英文字体栈与工作台样式
│   │   ├── layout.tsx                        # 根布局与页面元信息
│   │   └── page.tsx                          # 三栏式 Studio 主页面与离屏全分辨率导出树
│   ├── components/
│   │   ├── CanvasRenderer.tsx                # 画布底座（背景/壁纸/网格/文字色计算与模板分发）
│   │   ├── CanvasStage.tsx                   # 中间预览舞台（自适应缩放 + 安全区参考线开关）
│   │   ├── HeaderToolbar.tsx                 # 顶部栏（项目名、JSON 导入/导出、PNG/ZIP 导出）
│   │   ├── InspectorRight.tsx                # 右侧属性面板（素材 → 文案 → 窗口 → 背景）
│   │   ├── InteractiveWindowSlot.tsx         # 自适应比例窗口槽位（画布拖拽移动 + 四角缩放 + 复位）
│   │   ├── MockAppPreview.tsx                # 3 套内置纯 CSS/SVG 占位桌面应用 UI
│   │   ├── SidebarLeft.tsx                   # 左侧栏（Store 尺寸预设 + 模板组合切换 + 页面列表）
│   │   ├── WindowsFrame.tsx                  # Windows 11 原生窗口外壳（自动采样截图主题色）
│   │   └── templates/                        # 模块化排版模板组件库
│   │       ├── index.ts                      # TEMPLATE_REGISTRY 统一模板注册表
│   │       ├── types.ts                      # TemplateProps 与 TemplateThemeTokens 契约
│   │       ├── TemplatePrimitives.tsx        # 共享积木：EditableText、BrandBadge、TagList
│   │       ├── SplitLeftRightTemplate.tsx    # 经典左文右图
│   │       ├── SplitRightLeftTemplate.tsx    # 镜像左图右文
│   │       ├── Hero3DTiltTemplate.tsx        # 3D 悬浮透视
│   │       ├── BottomCaptionEditorialTemplate.tsx # 上图下文画报
│   │       ├── TopHeaderFullTemplate.tsx     # 顶部标题居中全景
│   │       ├── PosterSpotlightTemplate.tsx   # 2:3 海报冲击构图
│   │       └── FluentBentoGridTemplate.tsx   # Bento 特性网格
│   ├── data/
│   │   ├── defaults.ts                       # 默认页面、TEMPLATE_PACKS 模板组合与新建页工厂
│   │   └── presets.ts                        # 画布预设、模板元数据、Fluent 预设与 4K 壁纸配置
│   ├── images/                               # 内置 5 张统一命名的 4K Windows 11 候选壁纸
│   │   ├── win11-anniversary-dark.png
│   │   ├── win11-anniversary-light.png
│   │   ├── win11-dreamscape-core.png
│   │   ├── win11-dreamscape-premium.png
│   │   └── win11-dreamscape-productivity.png
│   ├── store/
│   │   └── useStudioStore.ts                 # Zustand 全局状态管理、模板组合切换与 JSON 校验
│   ├── types/
│   │   └── schema.ts                         # 标准项目配置 TypeScript Schema 定义
│   └── utils/
│       ├── export.ts                         # 无透明通道 PNG 导出、ZIP 打包与 JSON 下载
│       └── prompt.ts                         # 基于当前画布与模板动态生成 AI 文案提示词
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
- **包管理器**: `npm`（随 Node.js 附带，推荐 `>= 10`）

可通过以下命令确认本地环境版本：

```bash
node -v
npm -v
```

### 2. 安装依赖

进入项目根目录并安装依赖：

```bash
npm install
```

### 3. 启动本地开发服务器

```bash
npm run dev
```

启动完成后，在浏览器中打开 [http://localhost:3000](http://localhost:3000) 即可进入 WinApp Store Screenshots 工作台。

### 4. 类型检查、代码检查与生产构建

```bash
# TypeScript 静态类型检查
npx tsc --noEmit

# ESLint 代码规范检查
npm run lint

# 构建生产包
npm run build

# 启动生产服务（需先执行 npm run build）
npm run start
```

---

## 配置文件格式（JSON Schema）

点击顶部工具栏的 **「导出 JSON」** 可保存当前项目为 `.winapp-screenshots.json` 文件，点击 **「导入 JSON」** 可还原整个项目。核心结构定义见 [`src/types/schema.ts`](src/types/schema.ts)：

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
        "hideCopy": false
      },
      "window": {
        "cornerStyle": "rounded",
        "shadowIntensity": "elevated",
        "scale": 1,
        "offsetX": 0,
        "offsetY": 0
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
- **离屏导出节点**: 编辑画布会根据浏览器窗口动态缩放显示并包含交互辅助元素（选中框、缩放手柄、安全区参考线），而实际导出使用的是 [`src/app/page.tsx`](src/app/page.tsx) 中挂载在视口外且 `interactive={false}` 的全分辨率原始 DOM 节点，以确保导出图片纯净、无辅助线且严格对齐目标像素分辨率。
- **扩展新排版模板**: 只需在 `src/components/templates/` 中新建独立组件，在 [`src/components/templates/index.ts`](src/components/templates/index.ts) 的 `TEMPLATE_REGISTRY` 中注册，并在 [`src/types/schema.ts`](src/types/schema.ts) 与 [`src/data/presets.ts`](src/data/presets.ts) 补充类型和元数据即可，无需修改 `CanvasRenderer.tsx`。
- **离线构建友好**: 项目采用现代无衬线系统字体栈（`Inter` / `Segoe UI Variable` / `Microsoft YaHei` / `PingFang SC`），不依赖构建期外部字体下载，在离线或受限网络环境中也可直接构建运行。

---

## License

本项目采用 [MIT License](./LICENSE) 开源许可。
