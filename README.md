<p align="center">
  <img src="./docs/readme/hero.png" width="100%" alt="@ymstar/brand — 阿呆不废话双 IP（3D 阿呆 × 呆毛蛋）跨项目品牌资产与设计令牌中枢，零运行时依赖，支持 Remotion、Next.js 与 Astro">
</p>

<p align="center">
  <a href="#双-ip-协同">双 IP 协同</a> ·
  <a href="#架构与双轨色板">架构与色板</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#三端接入示例">三端接入</a> ·
  <a href="#离线可视化预览">离线预览</a> ·
  <a href="#开源协议与品牌版权">双许可说明</a>
</p>

**`@ymstar/brand`** 是「[阿呆不废话](https://ymstar.cn)」的跨项目品牌资产与设计令牌单一真源包。它把双 IP 形象、手写干笔刷字标、浅/深双轨色板、字体字阶与动效曲线打包为零运行时依赖（`"dependencies": {}`）的标准套件，让视频工程与多个 Web 站点共享同一套视觉基准。

---

## 双 IP 协同

<p align="center">
  <img src="./docs/readme/dual-ip-specimen.png" width="100%" alt="双 IP 角色标本墙：上排为主 IP 3D 阿呆的主讲圆标、官方主头像与封面姿势，下排为搭档 IP 呆毛蛋的辅助头像与无手指纯圆手正片穿插姿势">
</p>

| IP 角色 | 代码标识 | 核心职责 | 专属 Pose（10 + 10） | 主讲圆标 |
| :--- | :--- | :--- | :--- | :---: |
| **主 IP · 3D 阿呆** | `adai` | 视频封面主角、固定片尾、左下角主讲圆标、全平台主头像与站点 Favicon | `thumbs-up`, `point-screen`, `arms-crossed`, `thinking`, `shrug`, `hands-in-pockets`, `heart`, `wave`, `shocked`, `scratch-head` | ✅ 10 套 `ADAI_FACE_CROP` |
| **搭档 IP · 呆毛蛋** | `daimaoegg` | 视频正片穿插互动（情绪反应、边角探头、侧身引导、彩蛋）与辅助头像 | `happy`, `guide`, `proud`, `thinking`, `shrug`, `peek`, `heart`, `wave`, `shocked`, `sweat`（全套纯圆手无手指） | — |

---

## 架构与双轨色板

<p align="center">
  <img src="./docs/readme/system-flow.svg" width="100%" alt="@ymstar/brand 工作流：从一份设计令牌与 57 张原图真源出发，经确定性构建输出 ESM/CJS/CSS/WebP 与图标，再由零依赖 CLI 按需同步到 Remotion、Next.js 与 Astro，附纸与青玉浅轨和深海墨青深轨色板">
</p>

- **零运行时依赖，框架无关**：同时输出 ESM、CJS、TypeScript 类型声明、双轨 `tokens.css`（`:root` 浅轨 + `[data-brand-theme="dark"]` 深轨）与机器可读 `manifest.json`。
- **确定性轻量化分发**：内置与原图 1:1 镜像的 WebP 透明资产（`18.66 MB → 1.36 MB`，平均节省 **92.7%**），附基于 3D 阿呆主头像生成的 7 尺寸 Favicon / PWA 图标及 `1200×630` 双 IP Open Graph 分享卡。
- **确定性动效与封面规则**：导出统一时长档位（`BRAND_MOTION.tempoSec`）、缓动曲线与标题自动选姿函数（`pickCoverPose`），避免多端动画节奏和配色漂移。

---

## 快速开始

需要 Node.js `>= 18.0.0`。

### 1. 安装套件

```bash
# pnpm
pnpm add github:AdaiTalk/ymstar-brand

# npm
npm install github:AdaiTalk/ymstar-brand
```

### 2. 一键同步品牌资产到项目目录

内置零依赖同步命令 `ymstar-brand-sync`，按使用端拉取对应体积的预设包：

```bash
# Web 站点（Next.js / Astro）：仅同步 ~830 KB 轻量 WebP + 图标
npx ymstar-brand-sync --preset web --out public/brand

# Remotion 视频工程：同步高保真 PNG 原图到兼容目录结构
npx ymstar-brand-sync --preset remotion --out public/brand
```

| Preset | 默认格式 | 文件数 | 典型体积 | 适用场景 |
| :--- | :--- | ---: | ---: | :--- |
| `web` | `webp` | 21 | ~830 KB | Next.js / Astro / 静态站点（图标 + 字标 + 双方头像 + 呆毛蛋探头） |
| `remotion` | `png` | 57 | ~18.7 MB | Remotion 视频工程 `public/brand/` 高保真目录 |
| `adai` | `both` | 63 | ~7.6 MB | 主 IP 3D 阿呆全套 + 字标 + 站点图标 |
| `daimaoegg` | `both` | 64 | ~13.7 MB | 搭档 IP 呆毛蛋全套（10 套纯圆手 Pose）+ 字标 |
| `all` | `both` | 121 | ~20.5 MB | 全量分发与独立 CDN / OSS 镜像上传 |

> 可追加 `--clean`（同步前清空目标子目录）或 `--dry-run`（仅预览清单不写盘）。

---

## 三端接入示例

### Remotion 视频工程

```ts
import { Easing, staticFile } from "remotion";
import {
  ADAI_FACE_CROP,
  BRAND_COLOR_PALETTE,
  BRAND_MOTION,
  createBrandResolver,
  pickCoverPose,
  shouldFlipCoverPose,
} from "@ymstar/brand";

const brand = createBrandResolver({
  basePath: "brand",
  layout: "remotion",
  format: "png",
});

// 主 IP 3D 阿呆：按标题自动选姿 + 左下角主讲圆标精准裁切
const coverPose = pickCoverPose("AI 自动剪辑工作流拆解", "一句废话都不多");
const coverSrc = staticFile(brand.adaiPose(coverPose, "bust"));
const coverFlip = shouldFlipCoverPose(coverPose);
const hostCrop = ADAI_FACE_CROP[coverPose]; // { cx, top, size: 235 }

// 搭档 IP 呆毛蛋：视频正片边角探头与引导彩蛋
const peekSrc = staticFile(brand.daimaoeggPose("peek", "bust"));

// 确定性缓动与品牌强调色
const easePrimary = Easing.bezier(...BRAND_MOTION.bezier.primary);
const accent = BRAND_COLOR_PALETTE.accentLight; // "#0D7A6F"
```

### Next.js（App Router + Tailwind CSS v4）

在 `app/globals.css` 引入双轨 CSS 令牌：

```css
@import "tailwindcss";
@import "@ymstar/brand/tokens.css";
```

在 `app/layout.tsx` 复用站点图标、OG 分享卡与轻量 WebP 解析器：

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
```

### Astro / 静态站点与 CDN

```astro
---
import "@ymstar/brand/tokens.css";
import { BRAND_IDENTITY, createBrandResolver } from "@ymstar/brand";

const brand = createBrandResolver({ basePath: "/brand", format: "webp" });
// 若托管于独立图床或 CDN，改传 baseUrl 即可：
// const brand = createBrandResolver({ baseUrl: "https://cdn.example.com/brand", format: "webp" });
---
<html lang="zh-CN" data-brand-theme="light">
  <head>
    <link rel="icon" href={brand.webIcon("favicon-ico")} sizes="any" />
    <link rel="apple-touch-icon" href={brand.webIcon("apple-touch-icon")} />
  </head>
  <body style="background: var(--brand-canvas); color: var(--brand-ink);">
    <img src={brand.wordmark("corner-light")} alt="阿呆不废话" height="36" />
  </body>
</html>
```

---

## 离线可视化预览

无需启动本地服务器，直接在浏览器打开 [`preview/index.html`](./preview/index.html) 即可浏览完整品牌手册：

- 一键切换浅色「纸与青玉」与深色「深海墨青」主题，点击任意色板复制 Hex 或 CSS 变量
- 实机核验 3D 阿呆 10 套 `ADAI_FACE_CROP` 主讲圆标裁切、三视图与 10 套封面 Pose
- 切换查看呆毛蛋 10 套纯圆手全身 / 贴底半身 Pose，以及全部 57 项 PNG 与 WebP 体积对比

---

## 开源协议与品牌版权

本仓库采用**代码与品牌资产双许可**：

- **源代码、设计令牌、CLI 与静态预览页**（`src/`、`dist/`、`bin/`、`scripts/`、`preview/`）：基于 [**MIT License**](./LICENSE) 开源，欢迎自由学习、参考架构与复用代码。
- **品牌视觉资产与角色 IP**（`assets/` 下 3D 阿呆、呆毛蛋角色形象、手写干笔刷字标、头像、站点图标与品牌分享卡）：**保留所有权利（All Rights Reserved）**，详见 [**ASSETS_LICENSE.md**](./ASSETS_LICENSE.md)。允许学习浏览及注明出处（`AdaiTalk / 阿呆不废话`）的非商业展示，未经书面许可禁止商业使用、二次修改分发或冒充官方账号。
