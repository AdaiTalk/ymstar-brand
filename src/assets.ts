import type { AdaiPose, DaimaoeggPose } from "./tokens.js";

/**
 * @ymstar/brand — 强类型品牌资产路径注册表与跨端解析器
 *
 * 所有规范路径均相对于仓库 `assets/` 目录：
 * - `wordmarks/...`（公共干笔刷字标）
 * - `mascots/adai/...`（主 IP · 3D 阿呆：三视图、主头像、10 套全身/半身 Pose）
 * - `mascots/daimaoegg/...`（搭档 IP · 呆毛蛋：四视图、辅助头像、影棚主图、设计稿、10 套纯圆手全身/半身 Pose）
 * - `web/webp/...`（与 wordmarks & mascots 严格镜像的 WebP 轻量化版本）
 * - `web/icons/...`（基于 3D 阿呆薄荷主头像生成的多尺寸 Favicon/PWA 图标与 1200×630 双 IP 品牌 OG 卡）
 */

export const BRAND_ASSET_PATHS = {
  wordmarks: {
    "brush-banner": "wordmarks/adai-brush-banner.png",
    "corner-light": "wordmarks/adai-corner-light.png",
    "corner-dark": "wordmarks/adai-corner-dark.png",
  },
  adai: {
    views: {
      front: "mascots/adai/adai-3d-front.png",
      side: "mascots/adai/adai-3d-side.png",
      back: "mascots/adai/adai-3d-back.png",
    },
    poses: {
      "arms-crossed": "mascots/adai/poses/arms-crossed.png",
      "point-screen": "mascots/adai/poses/point-screen.png",
      shrug: "mascots/adai/poses/shrug.png",
      thinking: "mascots/adai/poses/thinking.png",
      "thumbs-up": "mascots/adai/poses/thumbs-up.png",
      "hands-in-pockets": "mascots/adai/poses/hands-in-pockets.png",
      heart: "mascots/adai/poses/heart.png",
      wave: "mascots/adai/poses/wave.png",
      shocked: "mascots/adai/poses/shocked.png",
      "scratch-head": "mascots/adai/poses/scratch-head.png",
    },
    poseBusts: {
      "arms-crossed": "mascots/adai/poses/arms-crossed-bust.png",
      "point-screen": "mascots/adai/poses/point-screen-bust.png",
      shrug: "mascots/adai/poses/shrug-bust.png",
      thinking: "mascots/adai/poses/thinking-bust.png",
      "thumbs-up": "mascots/adai/poses/thumbs-up-bust.png",
      "hands-in-pockets": "mascots/adai/poses/hands-in-pockets-bust.png",
      heart: "mascots/adai/poses/heart-bust.png",
      wave: "mascots/adai/poses/wave-bust.png",
      shocked: "mascots/adai/poses/shocked-bust.png",
      "scratch-head": "mascots/adai/poses/scratch-head-bust.png",
    },
    avatars: {
      dark: "mascots/adai/adai-3d-avatar.png",
      mint: "mascots/adai/adai-3d-avatar-mint.png",
    },
  },
  daimaoegg: {
    views: {
      front: "mascots/daimaoegg/daimaoegg-3d-front.png",
      "three-quarter": "mascots/daimaoegg/daimaoegg-3d-34.png",
      side: "mascots/daimaoegg/daimaoegg-3d-side.png",
      back: "mascots/daimaoegg/daimaoegg-3d-back.png",
    },
    poses: {
      happy: "mascots/daimaoegg/poses/happy.png",
      guide: "mascots/daimaoegg/poses/guide.png",
      proud: "mascots/daimaoegg/poses/proud.png",
      thinking: "mascots/daimaoegg/poses/thinking.png",
      shrug: "mascots/daimaoegg/poses/shrug.png",
      peek: "mascots/daimaoegg/poses/peek.png",
      heart: "mascots/daimaoegg/poses/heart.png",
      wave: "mascots/daimaoegg/poses/wave.png",
      shocked: "mascots/daimaoegg/poses/shocked.png",
      sweat: "mascots/daimaoegg/poses/sweat.png",
    },
    poseBusts: {
      happy: "mascots/daimaoegg/poses/happy-bust.png",
      guide: "mascots/daimaoegg/poses/guide-bust.png",
      proud: "mascots/daimaoegg/poses/proud-bust.png",
      thinking: "mascots/daimaoegg/poses/thinking-bust.png",
      shrug: "mascots/daimaoegg/poses/shrug-bust.png",
      peek: "mascots/daimaoegg/poses/peek-bust.png",
      heart: "mascots/daimaoegg/poses/heart-bust.png",
      wave: "mascots/daimaoegg/poses/wave-bust.png",
      shocked: "mascots/daimaoegg/poses/shocked-bust.png",
      sweat: "mascots/daimaoegg/poses/sweat-bust.png",
    },
    avatars: {
      dark: "mascots/daimaoegg/daimaoegg-avatar-dark.png",
      mint: "mascots/daimaoegg/daimaoegg-avatar-mint.png",
      alpha: "mascots/daimaoegg/daimaoegg-avatar-alpha.png",
    },
    studioFront: "mascots/daimaoegg/daimaoegg-studio-front.png",
    designSheet: "mascots/daimaoegg/daimaoegg-design-sheet.jpg",
  },
  webIcons: {
    "favicon-ico": "web/icons/favicon.ico",
    "favicon-16": "web/icons/favicon-16x16.png",
    "favicon-32": "web/icons/favicon-32x32.png",
    "apple-touch-icon": "web/icons/apple-touch-icon.png",
    "icon-192": "web/icons/icon-192.png",
    "icon-512": "web/icons/icon-512.png",
    "og-brand-card": "web/icons/og-brand-card.png",
  },
} as const;

export type WordmarkVariant = keyof typeof BRAND_ASSET_PATHS.wordmarks;
export type AdaiView = keyof typeof BRAND_ASSET_PATHS.adai.views;
export type AdaiAvatarVariant = keyof typeof BRAND_ASSET_PATHS.adai.avatars;
export type DaimaoeggView = keyof typeof BRAND_ASSET_PATHS.daimaoegg.views;
export type DaimaoeggAvatarVariant = keyof typeof BRAND_ASSET_PATHS.daimaoegg.avatars;
export type WebIconVariant = keyof typeof BRAND_ASSET_PATHS.webIcons;
export type MascotPoseVariant = "full" | "bust";
export type BrandAssetFormat = "png" | "webp";
export type BrandAssetLayout = "canonical" | "remotion";

export interface ResolveBrandAssetOptions {
  /**
   * 相对或站点根路径前缀：
   * - Remotion `staticFile`：`basePath: "brand"`
   * - Next.js / Astro：`basePath: "/brand"`
   * - 不传则返回规范相对路径（如 `"mascots/adai/poses/thumbs-up-bust.png"`）
   */
  readonly basePath?: string;
  /**
   * 完整 CDN 或静态站 URL 前缀（如 `"https://cdn.ymstar.cn/brand"`）。
   * 若同时传入 `baseUrl` 与 `basePath`，优先使用 `baseUrl`。
   */
  readonly baseUrl?: string;
  /**
   * 输出格式：
   * - `"png"`（默认）：原始高保真 PNG/JPG 资产
   * - `"webp"`：自动映射到 `web/webp/.../*.webp` 轻量化镜像（对 `web/icons/*` 保持原样）
   */
  readonly format?: BrandAssetFormat;
  /**
   * 目录映射模式：
   * - `"canonical"`（默认）：保持 `@ymstar/brand` 标准 `assets/` 结构（匹配 `--preset all|web|adai|daimaoegg`）
   * - `"remotion"`：映射为 `ymstar-remotion` 兼容的 `public/brand/` 结构（匹配 `--preset remotion`）
   */
  readonly layout?: BrandAssetLayout;
}

/** 将规范路径映射为 Remotion `public/brand/` 兼容相对路径 */
export const toRemotionRelativePath = (canonicalPath: string): string => {
  const clean = canonicalPath.replace(/^\/+/, "");
  if (clean.startsWith("wordmarks/")) {
    return clean.slice("wordmarks/".length);
  }
  if (clean.startsWith("mascots/adai/adai-3d-avatar")) {
    return clean.slice("mascots/adai/".length);
  }
  if (clean.startsWith("mascots/adai/")) {
    return `mascot/${clean.slice("mascots/adai/".length)}`;
  }
  if (clean.startsWith("mascots/daimaoegg/")) {
    return `mascot/daimaoegg/${clean.slice("mascots/daimaoegg/".length)}`;
  }
  return clean;
};

/** 将规范 PNG/JPG 路径映射为 `web/webp/.../*.webp` 镜像路径 */
export const toWebpRelativePath = (canonicalPath: string): string => {
  const clean = canonicalPath.replace(/^\/+/, "");
  if (clean.startsWith("web/icons/") || clean.endsWith(".ico") || clean.endsWith(".webp")) {
    return clean;
  }
  const withoutWebpPrefix = clean.startsWith("web/webp/")
    ? clean.slice("web/webp/".length)
    : clean;
  const webpPath = withoutWebpPrefix.replace(/\.(png|jpe?g)$/i, ".webp");
  return `web/webp/${webpPath}`;
};

const joinPrefix = (prefix: string | undefined, relPath: string): string => {
  const cleanRel = relPath.replace(/^\/+/, "");
  if (!prefix) {
    return cleanRel;
  }
  const cleanPrefix = prefix.replace(/\/+$/, "");
  if (!cleanPrefix) {
    return `/${cleanRel}`;
  }
  return `${cleanPrefix}/${cleanRel}`;
};

/** 通用品牌资产路径解析器（纯函数，无框架依赖） */
export const resolveBrandAsset = (
  assetPath: string,
  options: ResolveBrandAssetOptions = {},
): string => {
  const { basePath, baseUrl, format = "png", layout = "canonical" } = options;
  let rel = assetPath.replace(/^\/+/, "");

  if (layout === "remotion") {
    rel = toRemotionRelativePath(rel);
  } else if (format === "webp") {
    rel = toWebpRelativePath(rel);
  }

  const prefix = baseUrl ?? basePath;
  return joinPrefix(prefix, rel);
};

export const resolveWordmark = (
  variant: WordmarkVariant = "corner-light",
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.wordmarks[variant], options);

/** 主 IP · 3D 阿呆三视图解析（仅作 AI 一致性参考） */
export const resolveAdaiView = (
  view: AdaiView = "front",
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.adai.views[view], options);

/** 主 IP · 3D 阿呆 10 套情绪 Pose 解析（封面 / 片尾 / 主讲圆标） */
export const resolveAdaiPose = (
  pose: AdaiPose,
  variant: MascotPoseVariant = "full",
  options?: ResolveBrandAssetOptions,
): string =>
  resolveBrandAsset(
    variant === "bust"
      ? BRAND_ASSET_PATHS.adai.poseBusts[pose]
      : BRAND_ASSET_PATHS.adai.poses[pose],
    options,
  );

/** 主 IP · 3D 阿呆官方主头像解析 */
export const resolveAdaiAvatar = (
  variant: AdaiAvatarVariant = "mint",
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.adai.avatars[variant], options);

/** 搭档 IP · 呆毛蛋四视图解析 */
export const resolveDaimaoeggView = (
  view: DaimaoeggView = "front",
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.views[view], options);

/** 搭档 IP · 呆毛蛋 10 套纯圆手视频穿插 Pose 解析 */
export const resolveDaimaoeggPose = (
  pose: DaimaoeggPose,
  variant: MascotPoseVariant = "full",
  options?: ResolveBrandAssetOptions,
): string =>
  resolveBrandAsset(
    variant === "bust"
      ? BRAND_ASSET_PATHS.daimaoegg.poseBusts[pose]
      : BRAND_ASSET_PATHS.daimaoegg.poses[pose],
    options,
  );

/** 搭档 IP · 呆毛蛋辅助方形头像解析 */
export const resolveDaimaoeggAvatar = (
  variant: DaimaoeggAvatarVariant = "mint",
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.avatars[variant], options);

export const resolveDaimaoeggStudioFront = (
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.studioFront, options);

export const resolveDaimaoeggDesignSheet = (
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.designSheet, options);

export const resolveWebIcon = (
  icon: WebIconVariant,
  options?: ResolveBrandAssetOptions,
): string => resolveBrandAsset(BRAND_ASSET_PATHS.webIcons[icon], options);

/**
 * 创建绑定默认前缀与格式的解析器集合，适合在 Next.js / Astro / Remotion 项目中初始化一次全局复用。
 */
export const createBrandResolver = (defaultOptions: ResolveBrandAssetOptions = {}) => {
  const merge = (override?: ResolveBrandAssetOptions): ResolveBrandAssetOptions =>
    override ? { ...defaultOptions, ...override } : defaultOptions;

  return {
    asset: (path: string, override?: ResolveBrandAssetOptions) =>
      resolveBrandAsset(path, merge(override)),
    wordmark: (variant?: WordmarkVariant, override?: ResolveBrandAssetOptions) =>
      resolveWordmark(variant, merge(override)),
    adaiView: (view?: AdaiView, override?: ResolveBrandAssetOptions) =>
      resolveAdaiView(view, merge(override)),
    adaiPose: (
      pose: AdaiPose,
      variant?: MascotPoseVariant,
      override?: ResolveBrandAssetOptions,
    ) => resolveAdaiPose(pose, variant, merge(override)),
    adaiAvatar: (variant?: AdaiAvatarVariant, override?: ResolveBrandAssetOptions) =>
      resolveAdaiAvatar(variant, merge(override)),
    daimaoeggView: (view?: DaimaoeggView, override?: ResolveBrandAssetOptions) =>
      resolveDaimaoeggView(view, merge(override)),
    daimaoeggPose: (
      pose: DaimaoeggPose,
      variant?: MascotPoseVariant,
      override?: ResolveBrandAssetOptions,
    ) => resolveDaimaoeggPose(pose, variant, merge(override)),
    daimaoeggAvatar: (
      variant?: DaimaoeggAvatarVariant,
      override?: ResolveBrandAssetOptions,
    ) => resolveDaimaoeggAvatar(variant, merge(override)),
    daimaoeggStudioFront: (override?: ResolveBrandAssetOptions) =>
      resolveDaimaoeggStudioFront(merge(override)),
    daimaoeggDesignSheet: (override?: ResolveBrandAssetOptions) =>
      resolveDaimaoeggDesignSheet(merge(override)),
    webIcon: (icon: WebIconVariant, override?: ResolveBrandAssetOptions) =>
      resolveWebIcon(icon, merge(override)),
  };
};
