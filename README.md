<p align="center">
  <img src="./docs/readme/hero.png" width="100%" alt="多端品牌资产与设计令牌开源样板：Fork 后换上你的形象与色板，一套真源同步驱动视频、知识站与博客（内置阿呆不废话双 IP 实战范例）">
</p>

<p align="center">
  <a href="#为什么用这套样板">设计思路</a> ·
  <a href="#内置实战范例阿呆不废话">实战范例</a> ·
  <a href="#5-分钟改造成你自己的品牌套件">定制改造指南</a> ·
  <a href="#让-ai-编程助手帮你一键改造">AI 一键改造</a> ·
  <a href="#改造后接入你的多端项目">接入你的项目</a> ·
  <a href="#开源协议与使用边界">双许可边界</a>
</p>

> **先说定位**：这不是一个供第三方直接安装引用的图库包，而是「[阿呆不废话](https://ymstar.cn)」正在真实运行于 **Remotion 视频工程、Next.js 知识站与 Astro 博客** 的**个人品牌中枢开源样板**。你可以直接 Fork 或克隆，把角色、字标与配色换成自己的，几分钟拥有一套零依赖、多端同步的品牌资产与设计令牌工程。

---

## 为什么用这套样板

如果你同时维护视频频道、个人博客、文档站或独立产品，最头疼的往往是同一套问题：改一次主色要翻三个仓库；高清 PNG 原图拖慢网站加载；每次给剪辑师或 AI 助手交代视觉规范都要翻找零散文件夹。

<p align="center">
  <img src="./docs/readme/system-flow.svg" width="100%" alt="3 步改造成你自己的品牌套件：01 替换 tokens.ts 配色与 assets/ 原图，02 运行一键自动构建产出双格式包、tokens.css、WebP 镜像与图标，03 推送到你的仓库并按需同步给视频与网站">
</p>

这套开源架构把整套工程抽象成了**零运行时依赖（`"dependencies": {}`）的可复用样板**：

- **改一处，全端同步**：品牌名、浅/深双轨色板、字阶、圆角与动效曲线全部写在 `src/tokens.ts`，构建时自动输出 `tokens.css`、ESM、CJS 与 TypeScript 类型。
- **原图进，轻量出**：只需要维护一份高清 PNG/JPG 原图，构建脚本确定性生成透明 WebP 镜像（实测 `18.66 MB → 1.36 MB`，平均压缩 **92.7%**）、7 尺寸 Favicon/PWA 图标与 `1200×630` Open Graph 分享卡。
- **自带按需同步 CLI 与离线品牌手册**：内置零依赖同步命令，视频端拉高清 PNG、Web 端只拉 ~830 KB 轻量 WebP；双击 [`preview/index.html`](./preview/index.html) 无需起服务就能查看完整品牌规范并点击复制色值。

---

## 内置实战范例：阿呆不废话

仓库里保留了「阿呆不废话」的完整线上配置作为**活体参考范例（Live Example）**，你可以直接打开看一套双 IP 品牌体系是怎样落地的：

<p align="center">
  <img src="./docs/readme/dual-ip-specimen.png" width="100%" alt="内置实战范例：上排为主 IP 3D 阿呆的主讲圆标、官方主头像与封面姿势，下排为搭档 IP 呆毛蛋的辅助头像与无手指纯圆手正片穿插姿势">
</p>

| 范例角色结构 | 代码标识 | 在范例中的分工 | 你改造时可以怎么做 |
| :--- | :--- | :--- | :--- |
| **主 IP（3D 阿呆）** | `adai` | 视频封面主角、固定片尾、左下角主讲圆标（10 套 `ADAI_FACE_CROP`）、主头像与 Favicon | 替换成你的主角色、真人抠图头像或主 Logo；不需要圆标裁切可直接精简 |
| **搭档 IP（呆毛蛋）** | `daimaoegg` | 视频正片穿插情绪反应（10 套无手指纯圆手 Pose）、边角探头与辅助头像 | 若你的品牌只有一个形象，可直接删除搭档模块，仅保留单角色或纯字标 |

> **离线预览范例**：克隆后直接用浏览器双击 [`preview/index.html`](./preview/index.html)，即可切换浅/深主题、测试主讲圆标裁切坐标并核对全部 121 项资产的 WebP 压缩比。

---

## 5 分钟改造成你自己的品牌套件

运行环境需要 **Node.js `>= 18`** 与 **Python 3（安装 `Pillow`：`pip install pillow`）**。

### 第 1 步：拉取样板并初始化为你的仓库

```bash
git clone --depth 1 https://github.com/AdaiTalk/ymstar-brand.git my-brand
cd my-brand
rm -rf .git && git init
pnpm install   # 或 npm install
```

### 第 2 步：按改造清单替换为你的品牌与资产

不需要全仓摸黑找文件，把下面 6 处换成你的内容即可：

| 文件 / 目录 | 改成你自己的内容 | 自动联动的效果 |
| :--- | :--- | :--- |
| `package.json` | 改包名（如 `@yourname/brand`）、CLI 名（如 `my-brand-sync`）、作者与你的仓库地址 | 下游安装名与同步命令同步切换 |
| `src/tokens.ts` | 改品牌名、口号、域名、浅/深双轨色板、字体栈、动效档位及角色 Pose 元数据 | 自动驱动 `dist/tokens.css` 与所有 JS/TS 导出 |
| `assets/wordmarks/` 与 `assets/mascots/` | 删除范例原图，放入你自己的字标、主头像与角色原图（透明底 PNG 最佳） | 作为全部 WebP 与站点图标的唯一原图真源 |
| `src/assets.ts` 与 `bin/ymstar-brand-sync.mjs` | 按你的新文件名更新强类型路径注册表、同步 Preset 与目录映射规则 | 保证强类型路径提示与 CLI 同步零断链 |
| `scripts/build-web-assets.py` | 替换 Favicon 源图路径与 `1200×630` OG 分享卡上的标题、副标与域名 | 每次换图后确定性重建整套图标与分享卡 |
| `preview/index.html` | 更新离线品牌手册中的色卡清单与展示分组（同步删除范例图片，并更新 `ASSETS_LICENSE.md`） | 双击即可离线预览你自己的品牌手册 |

> 3D 源工程（`*.blend`）等超大原始文件已在 `.gitignore` 中默认排除，建议仅留在本机素材库维护，不提交进 Git。

### 第 3 步：一键生成你的全套衍生资产并校验

替换完成后，顺序执行构建与校验三连：

```bash
# 1. 自动生成透明 WebP 镜像、7 尺寸 Favicon/PWA 图标与 1200×630 OG 分享卡
npm run build:web

# 2. 编译 ESM / CJS / .d.ts，生成 dist/tokens.css、dist/manifest.json 与预览数据
npm run build

# 3. 运行全量校验（类型检查、双格式导出、PIL 逐图完整性验证、CLI 全预设实跑）
npm run verify
```

> 如果你增减了原图数量或目录结构，同步调整 `scripts/verify.mjs` 里的资产数量与文件名断言即可让校验全绿通过。

---

## 让 AI 编程助手帮你一键改造

不想手动逐个改文件？把你的字标、头像和角色图放进新目录后，直接把下面这段指令交给 Cursor / Claude Code / Codex：

```text
请帮我把当前仓库改造成我自己的品牌资产与设计令牌套件：
1. 品牌名：「你的品牌名」，口号：「你的口号」，主域名：「example.com」，包名改为 `@yourname/brand`，CLI 改为 `yourname-brand-sync`。
2. 浅色主轨主色改为 `#XXXXXX`、强调色 `#XXXXXX`；深色副轨按同一色系自动配平高对比度。
3. 我的新原图在 `./my-assets/` 下，请清理 `assets/` 中原有的阿呆与呆毛蛋范例图并替换为我的原图，同时同步更新 `src/assets.ts`、`bin/`、`scripts/build-web-assets.py`、`scripts/verify.mjs` 与 `preview/index.html`。
4. 完成后顺序运行 `npm run build:web`、`npm run build` 与 `npm run verify` 直到全部通过，并汇报改动摘要。
```

---

## 改造后接入你的多端项目

将改造好的仓库推送到**你自己的 GitHub 仓库**（私有或公开均可），就可以在视频和网站项目里像标准包一样安装与同步：

```bash
# 在你的视频或网站项目中安装你自己改造好的品牌仓
pnpm add github:<your-org>/<your-brand>

# Web 站点同步轻量包（约 830 KB WebP + 全套图标）
npx yourname-brand-sync --preset web --out public/brand

# Remotion 视频工程同步高保真 PNG 原图
npx yourname-brand-sync --preset remotion --out public/brand
```

<details>
<summary><strong>查看三端接入代码模板（Remotion / Next.js / Astro）</strong></summary>

#### Remotion 视频工程

```ts
import { Easing, staticFile } from "remotion";
import { BRAND_COLOR_PALETTE, BRAND_MOTION, createBrandResolver } from "@yourname/brand";

const brand = createBrandResolver({ basePath: "brand", layout: "remotion", format: "png" });
const wordmarkSrc = staticFile(brand.wordmark("corner-light"));
const easePrimary = Easing.bezier(...BRAND_MOTION.bezier.primary);
const accent = BRAND_COLOR_PALETTE.accentLight;
```

#### Next.js（App Router + Tailwind CSS v4）

```css
/* app/globals.css */
@import "tailwindcss";
@import "@yourname/brand/tokens.css";
```

```ts
// app/layout.tsx
import type { Metadata } from "next";
import { BRAND_IDENTITY, createBrandResolver } from "@yourname/brand";

export const brand = createBrandResolver({ basePath: "/brand", format: "webp" });

export const metadata: Metadata = {
  title: `${BRAND_IDENTITY.name} · ${BRAND_IDENTITY.slogan}`,
  icons: {
    icon: [{ url: brand.webIcon("favicon-ico"), sizes: "any" }],
    apple: brand.webIcon("apple-touch-icon"),
  },
  openGraph: {
    images: [{ url: brand.webIcon("og-brand-card"), width: 1200, height: 630 }],
  },
};
```

#### Astro / 静态站点（支持切换独立 CDN）

```astro
---
import "@yourname/brand/tokens.css";
import { createBrandResolver } from "@yourname/brand";

// 托管于独立 CDN 时改传 baseUrl: "https://cdn.example.com/brand" 即可
const brand = createBrandResolver({ basePath: "/brand", format: "webp" });
---
<html lang="zh-CN" data-brand-theme="light">
  <head>
    <link rel="icon" href={brand.webIcon("favicon-ico")} sizes="any" />
  </head>
  <body style="background: var(--brand-canvas); color: var(--brand-ink);">
    <img src={brand.wordmark("corner-light")} alt="你的品牌字标" height="36" />
  </body>
</html>
```

</details>

---

## 开源协议与使用边界

本仓库采用**代码与品牌资产双许可**，明确区分「可以拿去改造成自己项目的代码框架」与「仅作演示范例的品牌形象」：

- **源代码、设计令牌框架、构建脚本、同步 CLI 与离线预览页模板**（`src/`、`dist/`、`bin/`、`scripts/`、`preview/`）：基于 [**MIT License**](./LICENSE) 开源，欢迎自由 Fork、定制修改并用于个人或商业项目。
- **示例品牌资产与角色 IP**（`assets/` 下 3D 阿呆、呆毛蛋、手写干笔刷字标、头像、站点图标与品牌分享卡）：**保留所有权利（All Rights Reserved）**，详见 [**ASSETS_LICENSE.md**](./ASSETS_LICENSE.md)。请仅将其作为样板参考；在你发布或商用自己定制的品牌套件前，务必将 `assets/` 替换为你的原创视觉资产。
