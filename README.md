# @ymstar/brand

「阿呆不废话」（新版 **呆毛蛋** & 旧版 **3D 人形阿呆**）跨项目品牌资产与设计令牌唯一真源包。

- **零运行时依赖（`"dependencies": {}`）**，框架无关，开箱兼容 **Remotion**、**Next.js（`ymstar-knowledge`）**、**Astro（`blog`）** 及任意静态站 / CDN。
- **新旧全迁、互不覆盖**：同时托管新版「呆毛蛋」全套（4 张四视图 + 10 全身 / 10 半身 Pose + 3 版 `1024×1024` 头像 + 影棚主图 + 设计三视图）与旧版 3D 人形阿呆全套（三视图 + 10 全身 / 10 半身 Pose + 2 版 `512×512` 头像）。
- **面向多端轻量化分发**：内置确定性生成的 WebP 透明镜像（总体积 `18.72 MB → 1.36 MB`，平均节省 **92.7%**）、多尺寸 `favicon.ico` / PWA 图标与 `1200×630` Open Graph 分享卡。
- **机器可读清单与全量校验**：提供 ESM + CJS + `.d.ts`、`tokens.css`、`manifest.json`（含尺寸、通道、字节数与 `sha256`）、零依赖同步 CLI 与离线静态品牌预览页。

---

## 目录结构

```text
ymstar-brand/
├── assets/
│   ├── wordmarks/                # 手写干笔刷字标（深/浅角标 + 主横幅标）
│   ├── mascots/
│   │   ├── daimaoegg/            # 新版呆毛蛋：四视图、3 头像、影棚主图、设计稿、poses/（10 全身 + 10 半身）
│   │   └── adai-legacy/          # 旧版 3D 人形阿呆：三视图、2 头像、poses/（10 全身 + 10 半身）
│   └── web/
│       ├── webp/                 # 与 wordmarks & mascots 严格镜像的 WebP（保留完整 Alpha）
│       └── icons/                # favicon.ico(16/32/48)、16/32/180/192/512 PNG、1200×630 OG 卡
├── src/
│   ├── tokens.ts                 # 双轨色板、字体/字阶、圆角/阴影/动效、MASCOT_POSE_META、FACE_CROP
│   ├── assets.ts                 # 强类型路径常量与纯函数解析器（PNG/WebP、canonical/remotion、CDN）
│   └── index.ts
├── dist/                         # 构建产物：index.mjs、index.cjs、index.d.ts、tokens.css、manifest.json
├── bin/
│   └── ymstar-brand-sync.mjs     # 零依赖资产同步 CLI
├── scripts/
│   ├── build-web-assets.py       # 确定性生成 WebP 镜像、Favicon 与 OG 卡
│   ├── build.mjs                 # 编译 TS、生成 tokens.css、manifest.json 与预览数据
│   └── verify.mjs                # 全量校验（tsc、ESM/CJS、PIL 完整性、CLI 实跑）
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

> 包内已预构建 `dist/` 且 `prepare` 脚本支持 `--if-needed` 优雅回退，无论消费方是否安装 TypeScript 均可零构建直接消费。

---

## 三端接入指南

### 1. Remotion 视频工程（`ymstar-remotion`）

1）将完整高保真原图同步到 `public/brand/`（`--preset remotion` 自动映射为 Remotion 既有路径布局，100% 兼容现有 `ADAI_TOKENS.brand.*` 引用）：

```bash
npx ymstar-brand-sync --preset remotion --out public/brand
```

2）在 Remotion 代码中复用设计令牌、`FACE_CROP`、封面自动选姿与路径解析：

```ts
import { Easing, staticFile } from "remotion";
import {
  BRAND_COLOR_PALETTE,
  BRAND_MOTION,
  DAIMAOEGG_FACE_CROP,
  createBrandResolver,
  pickCoverPose,
  shouldFlipCoverPose,
} from "@ymstar/brand";

// 绑定 Remotion 兼容布局 + staticFile 前缀
const brand = createBrandResolver({
  basePath: "brand",
  layout: "remotion",
  format: "png",
});

// 1. 解析图片路径并交给 Remotion staticFile
const logoSrc = staticFile(brand.wordmark("corner-light"));
// -> staticFile("brand/adai-corner-light.png")

const heroSrc = staticFile(brand.daimaoeggPose("thumbs-up", "bust"));
// -> staticFile("brand/mascot/daimaoegg/poses/thumbs-up-bust.png")

// 2. 按封面文案自动匹配 Pose 与朝向翻转
const pose = pickCoverPose("AI 自动剪辑工作流拆解", "一句废话都不多");
const flip = shouldFlipCoverPose(pose);

// 3. 直接接入确定性缓动曲线与精准头部裁切坐标
const primaryEaseOut = Easing.bezier(...BRAND_MOTION.bezier.primary);
const crop = DAIMAOEGG_FACE_CROP[pose]; // { cx, top, size }
const accent = BRAND_COLOR_PALETTE.accentLight; // "#0D7A6F"
```

---

### 2. 知识站（Next.js 15 + Tailwind CSS v4，`ymstar-knowledge`）

1）仅同步站点轻量资产到 `public/brand/`（约 **690 KB**：全部 7 个图标 + WebP 字标、头像与呆毛蛋四视图，避免塞入 18 MB+ 视频大图）：

```bash
pnpm exec ymstar-brand-sync --preset web --out public/brand
```

2）在 `app/globals.css` 顶部引入 `@ymstar/brand/tokens.css`：

```css
@import "tailwindcss";
@import "@ymstar/brand/tokens.css";

/* 如需映射给既有变量名 */
:root {
  --bg-canvas: var(--brand-canvas);
  --surface: var(--brand-surface);
  --ink: var(--brand-ink);
  --accent: var(--brand-accent);
  --pop-gold: var(--brand-gold);
}
```

3）在 `app/layout.tsx` 配置 Metadata（Favicon + Apple Touch Icon + OG 卡片）与组件解析器：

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
    images: [{ url: brand.webIcon("og-daimaoegg-card"), width: 1200, height: 630 }],
  },
};

// 页面组件中直接调用轻量 WebP（仅 11~25 KB）
// <img src={brand.daimaoeggAvatar("mint")} alt="呆毛蛋" />
// <img src={brand.wordmark("brush-banner")} alt="阿呆不废话" />
```

---

### 3. 个人网站（Astro 5 + Tailwind CSS v3，`blog`）

1）同步轻量 Web 资产包到 `public/brand/`：

```bash
npx ymstar-brand-sync --preset web --out public/brand
```

2）在基础布局 `src/layouts/BaseLayout.astro` 引入 CSS 令牌与站点图标：

```astro
---
import "@ymstar/brand/tokens.css";
import { BRAND_IDENTITY, createBrandResolver } from "@ymstar/brand";

const brand = createBrandResolver({ basePath: "/brand", format: "webp" });
const ogImage = new URL(brand.webIcon("og-daimaoegg-card"), Astro.site);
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

3）如需在 `tailwind.config.mjs` 复用设计令牌，可直接从 `@ymstar/brand` 导入 `BRAND_COLORS` 与 `BRAND_TYPOGRAPHY`：

```js
import { BRAND_COLORS, BRAND_TYPOGRAPHY } from "@ymstar/brand";

export default {
  theme: {
    extend: {
      colors: {
        brand: {
          canvas: BRAND_COLORS.light.canvas,
          accent: BRAND_COLORS.light.accent,
          gold: BRAND_COLORS.light.gold,
          ink: BRAND_COLORS.light.ink,
        },
      },
      fontFamily: {
        sans: [BRAND_TYPOGRAPHY.families.sans],
        serif: [BRAND_TYPOGRAPHY.families.display],
      },
    },
  },
};
```

> 若使用独立图床或 OSS/CDN，只需改传 `createBrandResolver({ baseUrl: "https://cdn.adai.dev/brand", format: "webp" })`。

---

## `ymstar-brand-sync` CLI 参考

```bash
ymstar-brand-sync --out <dir> [--preset <name>] [--format <png|webp|both>] [--clean] [--dry-run] [--json]
```

| Preset | 默认格式 | 文件数 | 典型体积 | 适用场景 |
| :--- | :--- | ---: | ---: | :--- |
| `all` | `both` | 121 | ~20.5 MB | 全量归档、私有 CDN 镜像上传 |
| `remotion` | `png` | 57 | ~18.7 MB | `ymstar-remotion` 的 `public/brand/`（兼容旧路径） |
| `web` | `webp` | 19 | ~690 KB | Next.js 知识站 / Astro 个人站（icons + 字标 + 头像 + 呆毛蛋四视图） |
| `daimaoegg` | `both` | 71 | ~14.7 MB | 仅需新版呆毛蛋全套与公共字标/图标的项目 |
| `legacy` | `png` | 28 | ~6.4 MB | 仅需旧版 3D 人形阿呆的兼容工程 |

---

## 离线可视化品牌预览

在浏览器中直接打开 [`preview/index.html`](./preview/index.html)（无需启动任何开发服务器）：

- 浅色「纸与青玉」与深色「深海墨青」一键切换
- 色板点击复制 Hex / CSS 变量
- 字标、四视图、10 套全身/半身 Pose 浅底/深底/透明格实时检验
- 3 版头像圆形/圆角/方形预览 + 10 套 `DAIMAOEGG_FACE_CROP` 主讲圆标实机校准
- PNG vs WebP 逐文件体积压缩对比、Favicon 浏览器页签模拟与 OG 卡片预览

---

## 3D 源工程归档与资产更新流程

Blender 3D 源工程体积较大，**严禁提交入 Git 仓库**（已在 `.gitignore` 中排除 `*.blend`），仅在本机归档维护：


### 新增或替换资产后的标准更新流

```bash
# 1. 将新导出的高保真 PNG/JPG 放入 assets/wordmarks/ 或 assets/mascots/
# 2. 确定性重建全部 WebP 镜像、Favicon 与 OG 分享卡
npm run build:web

# 3. 重新编译 TS、生成 dist/tokens.css、dist/manifest.json 与预览数据
npm run build

# 4. 运行全量校验（类型检查 + ESM/CJS 冒烟 + PIL 图像完整性 + CLI 实跑）
npm run verify
```
