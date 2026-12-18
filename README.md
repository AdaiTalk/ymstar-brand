# @ymstar/brand

「阿呆不废话」**双 IP 协同**跨项目品牌资产与设计令牌唯一真源包（**主 IP · 3D 阿呆** + **搭档 IP · 呆毛蛋**）。

- **零运行时依赖（`"dependencies": {}`）**，框架无关，开箱兼容 **Remotion（`ymstar-remotion`）**、**Next.js（`ymstar-knowledge`）**、**Astro（`blog`）** 及任意静态站 / CDN。
- **主辅协同双 IP 体系**：
  - **主 IP · 3D 阿呆（`adai`）**：承担视频封面主角、固定片尾、左下角主讲圆标（`AdaiHostBadge`）、品牌主视觉、全平台主头像与站点 Favicon。
  - **搭档 IP · 呆毛蛋（`daimaoegg`）**：统一为无手指薄荷绿纯圆手形态，穿插出现在视频正片中承担情绪反应、边角探头观察（`peek`）、侧身引导（`guide`）与互动彩蛋；**不配置主讲圆标**。
- **多端轻量化分发**：内置确定性生成的 WebP 透明镜像（总体积 `18.66 MB → 1.36 MB`，平均节省 **92.7%**）、基于 3D 阿呆薄荷主头像生成的多尺寸 `favicon.ico` / PWA 图标，以及 `1200×630` 双 IP 品牌分享卡 `og-brand-card.png`。
- **完整工程保障**：提供 ESM + CJS + `.d.ts`、`tokens.css`、`manifest.json`（含宽×高、通道、字节数与 `sha256`）、零依赖同步 CLI 与离线可视化品牌预览页。

---

## 双 IP 分工一览

| IP 角色 | 代码标识 | 核心职责 | 专属 Pose（10 套） | 主讲圆标 |
| :--- | :--- | :--- | :--- | :---: |
| **主 IP · 3D 阿呆** | `adai` | 视频封面、固定片尾、左下角主讲圆标、主视觉、主头像与 Favicon | `thumbs-up`, `point-screen`, `arms-crossed`, `thinking`, `shrug`, `hands-in-pockets`, `heart`, `wave`, `shocked`, `scratch-head` | ✅ 10 套 `ADAI_FACE_CROP` |
| **搭档 IP · 呆毛蛋** | `daimaoegg` | 视频正片穿插出场（情绪反应、边角探头、侧身引导、互动彩蛋）、辅助头像 | `happy`, `guide`, `proud`, `thinking`, `shrug`, `peek`, `heart`, `wave`, `shocked`, `sweat`（全套纯圆手无手指） | ❌ 不配置 |

---

## 目录结构

```text
ymstar-brand/
├── assets/
│   ├── wordmarks/                # 手写干笔刷字标（深/浅角标 + 主横幅标）
│   ├── mascots/
│   │   ├── adai/                 # 主 IP · 3D 阿呆：三视图、深海/薄荷主头像、poses/（10 全身 + 10 半身）
│   │   └── daimaoegg/            # 搭档 IP · 呆毛蛋：四视图、辅助头像、影棚主图、设计稿、poses/（10 套纯圆手全身 + 贴底半身）
│   └── web/
│       ├── webp/                 # 与 wordmarks & mascots 严格镜像的 WebP（保留完整 Alpha）
│       └── icons/                # favicon.ico(16/32/48)、16/32/180/192/512 PNG（3D 阿呆主头像）、1200×630 og-brand-card.png
├── src/
│   ├── tokens.ts                 # BRAND_IP_ROLES、双轨色板、字体/字阶、圆角/阴影/动效、ADAI_POSE_META、DAIMAOEGG_POSE_META、ADAI_FACE_CROP
│   ├── assets.ts                 # 强类型路径常量与纯函数解析器（PNG/WebP、canonical/remotion、CDN）
│   └── index.ts
├── dist/                         # 构建产物：index.mjs、index.cjs、index.d.ts、tokens.css、manifest.json
├── bin/
│   └── ymstar-brand-sync.mjs     # 零依赖资产同步 CLI（preset: all|remotion|web|adai|daimaoegg）
├── scripts/
│   ├── build-web-assets.py       # 确定性生成 WebP 镜像、3D 阿呆 Favicon 与双 IP OG 卡
│   ├── build.mjs                 # 编译 TS、生成 tokens.css、manifest.json 与预览数据
│   └── verify.mjs                # 全量校验（tsc、ESM/CJS、PIL 完整性、CLI 全预设实跑）
└── preview/
    └── index.html                # 纯静态离线可视化品牌预览页（直接双击即可打开）
```

---

## 安装方式

### 本地仓库直连（当前阶段推荐）

```bash
# pnpm
pnpm add file:../ymstar-brand

# npm
npm install file:../ymstar-brand
```

### GitHub 仓库安装（后续推远端后）

```bash
pnpm add github:ymstar/ymstar-brand
```

---

## 三端接入指南

### 1. Remotion 视频工程（`ymstar-remotion`）

1）将完整高保真原图同步到 `public/brand/`（`--preset remotion` 自动映射为 Remotion `public/brand/` 路径结构）：

```bash
npx ymstar-brand-sync --preset remotion --out public/brand
```

2）主 IP 3D 阿呆负责封面/片尾/左下角主讲圆标，搭档 IP 呆毛蛋负责正片穿插互动：

```ts
import { Easing, staticFile } from "remotion";
import {
  ADAI_FACE_CROP,
  BRAND_COLOR_PALETTE,
  BRAND_MOTION,
  createBrandResolver,
  pickCoverPose,
  shouldFlipCoverPose,
  shouldFlipDaimaoeggStagePose,
} from "@ymstar/brand";

const brand = createBrandResolver({
  basePath: "brand",
  layout: "remotion",
  format: "png",
});

// 1. 主 IP 3D 阿呆：封面自动选姿 + 主讲圆标精准坐标
const coverPose = pickCoverPose("AI 自动剪辑工作流拆解", "一句废话都不多");
const coverSrc = staticFile(brand.adaiPose(coverPose, "bust"));
const coverFlip = shouldFlipCoverPose(coverPose);
const hostCrop = ADAI_FACE_CROP[coverPose]; // { cx, top, size: 235 }

// 2. 搭档 IP 呆毛蛋：视频正片穿插出场（纯圆手专属 Pose）
const peekSrc = staticFile(brand.daimaoeggPose("peek", "bust"));
const guideSrc = staticFile(brand.daimaoeggPose("guide", "full"));
const guideFlip = shouldFlipDaimaoeggStagePose("guide");

// 3. 确定性缓动与品牌色
const primaryEaseOut = Easing.bezier(...BRAND_MOTION.bezier.primary);
const accent = BRAND_COLOR_PALETTE.accentLight; // "#0D7A6F"
```

---

### 2. 知识站（Next.js 15 + Tailwind CSS v4，`ymstar-knowledge`）

1）同步站点轻量包到 `public/brand/`（约 **0.83 MB**：全部 7 个图标 + WebP 字标、双方头像、3D 阿呆主半身与呆毛蛋四视图/探头）：

```bash
pnpm exec ymstar-brand-sync --preset web --out public/brand
```

2）在 `app/globals.css` 顶部引入 `@ymstar/brand/tokens.css`：

```css
@import "tailwindcss";
@import "@ymstar/brand/tokens.css";
```

3）在 `app/layout.tsx` 配置站点 Metadata（主 IP Favicon + 双 IP OG 卡）与组件解析器：

```ts
import type { Metadata } from "next";
import { BRAND_IDENTITY, createBrandResolver } from "@ymstar/brand";

export const brand = createBrandResolver({
  basePath: "/brand",
  format: "webp",
});

export const metadata: Metadata = {
  title: `${BRAND_IDENTITY.name} · ${BRAND_IDENTITY.slogan}`,
  description: BRAND_IDENTITY.siteLabel,
  icons: {
    icon: [
      { url: brand.webIcon("favicon-ico"), sizes: "any" },
      { url: brand.webIcon("favicon-32"), sizes: "32x32", type: "image/png" },
    ],
    apple: brand.webIcon("apple-touch-icon"),
  },
  openGraph: {
    images: [{ url: brand.webIcon("og-brand-card"), width: 1200, height: 630 }],
  },
};

// 页面中直接消费轻量 WebP
// <img src={brand.adaiAvatar("mint")} alt="3D 阿呆" />
// <img src={brand.daimaoeggPose("peek", "bust")} alt="呆毛蛋探头" />
```

---

### 3. 个人网站（Astro 5 + Tailwind CSS v3，`blog`）

1）同步轻量 Web 资产包到 `public/brand/`：

```bash
npx ymstar-brand-sync --preset web --out public/brand
```

2）在 `src/layouts/BaseLayout.astro` 引入 CSS 令牌与站点图标：

```astro
---
import "@ymstar/brand/tokens.css";
import { BRAND_IDENTITY, createBrandResolver } from "@ymstar/brand";

const brand = createBrandResolver({ basePath: "/brand", format: "webp" });
const ogImage = new URL(brand.webIcon("og-brand-card"), Astro.site);
---
<html lang="zh-CN" data-brand-theme="light">
  <head>
    <link rel="icon" href={brand.webIcon("favicon-ico")} sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href={brand.webIcon("favicon-32")} />
    <link rel="apple-touch-icon" href={brand.webIcon("apple-touch-icon")} />
    <meta property="og:image" content={ogImage} />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body style="background: var(--brand-canvas); color: var(--brand-ink);">
    <header>
      <img src={brand.wordmark("corner-light")} alt={BRAND_IDENTITY.name} height="36" />
    </header>
    <slot />
  </body>
</html>
```

> 若使用独立图床或 OSS/CDN，只需改传 `createBrandResolver({ baseUrl: "https://cdn.ymstar.cn/brand", format: "webp" })`。

---

## `ymstar-brand-sync` CLI 参考

```bash
ymstar-brand-sync --out <dir> [--preset <name>] [--format <png|webp|both>] [--clean] [--dry-run] [--json]
```

| Preset | 默认格式 | 文件数 | 典型体积 | 适用场景 |
| :--- | :--- | ---: | ---: | :--- |
| `all` | `both` | 121 | ~20.5 MB | 全量分发、私有 CDN 镜像上传 |
| `remotion` | `png` | 57 | ~18.7 MB | `ymstar-remotion` 的 `public/brand/` 兼容目录 |
| `web` | `webp` | 21 | ~830 KB | Next.js 知识站 / Astro 个人站（icons + 字标 + 双方头像 + 呆毛蛋四视图与 `peek`） |
| `adai` | `both` | 63 | ~7.6 MB | 主 IP 3D 阿呆全套 + 字标 + 站点 icons |
| `daimaoegg` | `both` | 64 | ~13.7 MB | 搭档 IP 呆毛蛋全套（含 10 套纯圆手 Pose）+ 字标 |

---

## 离线可视化品牌预览

在浏览器中直接打开 [`preview/index.html`](./preview/index.html)（无需启动服务器）：

- 首屏展示 **3D 阿呆（主视觉）× 呆毛蛋（角落探头搭档）** 与双 IP 分工矩阵
- 浅色「纸与青玉」与深色「深海墨青」一键切换、色板点击复制 Hex / CSS 变量
- 主 IP 3D 阿呆主区：官方主头像、10 套 `ADAI_FACE_CROP` 主讲圆标实机校准、三视图与 10 套封面/片尾 Pose
- 搭档 IP 呆毛蛋区：10 套纯圆手无手指专属视频穿插 Pose（全身/方案 A 贴底半身切换）、四视图与辅助头像
- 基于 3D 阿呆薄荷主头像的 Favicon 模拟、双 IP `og-brand-card.png` 与 PNG vs WebP 体积对比

---

## 3D 源工程与资产更新流程

Blender 3D 源工程体积较大，**严禁提交入 Git 仓库**（已在 `.gitignore` 中排除 `*.blend`），仅在本机素材库维护：


### 新增或替换资产后的标准更新流

```bash
# 1. 更新 assets/wordmarks/、assets/mascots/adai/ 或 assets/mascots/daimaoegg/ 原图
# 2. 确定性重建全部 WebP 镜像、3D 阿呆 Favicon 与双 IP OG 分享卡
npm run build:web

# 3. 重新编译 TS、生成 dist/tokens.css、dist/manifest.json 与预览数据
npm run build

# 4. 运行全量校验（tsc + ESM/CJS + PIL 图像完整性 + CLI 全预设实跑）
npm run verify
```
