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
export declare const BRAND_ASSET_PATHS: {
    readonly wordmarks: {
        readonly "brush-banner": "wordmarks/adai-brush-banner.png";
        readonly "corner-light": "wordmarks/adai-corner-light.png";
        readonly "corner-dark": "wordmarks/adai-corner-dark.png";
    };
    readonly adai: {
        readonly views: {
            readonly front: "mascots/adai/adai-3d-front.png";
            readonly side: "mascots/adai/adai-3d-side.png";
            readonly back: "mascots/adai/adai-3d-back.png";
        };
        readonly poses: {
            readonly "arms-crossed": "mascots/adai/poses/arms-crossed.png";
            readonly "point-screen": "mascots/adai/poses/point-screen.png";
            readonly shrug: "mascots/adai/poses/shrug.png";
            readonly thinking: "mascots/adai/poses/thinking.png";
            readonly "thumbs-up": "mascots/adai/poses/thumbs-up.png";
            readonly "hands-in-pockets": "mascots/adai/poses/hands-in-pockets.png";
            readonly heart: "mascots/adai/poses/heart.png";
            readonly wave: "mascots/adai/poses/wave.png";
            readonly shocked: "mascots/adai/poses/shocked.png";
            readonly "scratch-head": "mascots/adai/poses/scratch-head.png";
        };
        readonly poseBusts: {
            readonly "arms-crossed": "mascots/adai/poses/arms-crossed-bust.png";
            readonly "point-screen": "mascots/adai/poses/point-screen-bust.png";
            readonly shrug: "mascots/adai/poses/shrug-bust.png";
            readonly thinking: "mascots/adai/poses/thinking-bust.png";
            readonly "thumbs-up": "mascots/adai/poses/thumbs-up-bust.png";
            readonly "hands-in-pockets": "mascots/adai/poses/hands-in-pockets-bust.png";
            readonly heart: "mascots/adai/poses/heart-bust.png";
            readonly wave: "mascots/adai/poses/wave-bust.png";
            readonly shocked: "mascots/adai/poses/shocked-bust.png";
            readonly "scratch-head": "mascots/adai/poses/scratch-head-bust.png";
        };
        readonly avatars: {
            readonly dark: "mascots/adai/adai-3d-avatar.png";
            readonly mint: "mascots/adai/adai-3d-avatar-mint.png";
        };
    };
    readonly daimaoegg: {
        readonly views: {
            readonly front: "mascots/daimaoegg/daimaoegg-3d-front.png";
            readonly "three-quarter": "mascots/daimaoegg/daimaoegg-3d-34.png";
            readonly side: "mascots/daimaoegg/daimaoegg-3d-side.png";
            readonly back: "mascots/daimaoegg/daimaoegg-3d-back.png";
        };
        readonly poses: {
            readonly happy: "mascots/daimaoegg/poses/happy.png";
            readonly guide: "mascots/daimaoegg/poses/guide.png";
            readonly proud: "mascots/daimaoegg/poses/proud.png";
            readonly thinking: "mascots/daimaoegg/poses/thinking.png";
            readonly shrug: "mascots/daimaoegg/poses/shrug.png";
            readonly peek: "mascots/daimaoegg/poses/peek.png";
            readonly heart: "mascots/daimaoegg/poses/heart.png";
            readonly wave: "mascots/daimaoegg/poses/wave.png";
            readonly shocked: "mascots/daimaoegg/poses/shocked.png";
            readonly sweat: "mascots/daimaoegg/poses/sweat.png";
        };
        readonly poseBusts: {
            readonly happy: "mascots/daimaoegg/poses/happy-bust.png";
            readonly guide: "mascots/daimaoegg/poses/guide-bust.png";
            readonly proud: "mascots/daimaoegg/poses/proud-bust.png";
            readonly thinking: "mascots/daimaoegg/poses/thinking-bust.png";
            readonly shrug: "mascots/daimaoegg/poses/shrug-bust.png";
            readonly peek: "mascots/daimaoegg/poses/peek-bust.png";
            readonly heart: "mascots/daimaoegg/poses/heart-bust.png";
            readonly wave: "mascots/daimaoegg/poses/wave-bust.png";
            readonly shocked: "mascots/daimaoegg/poses/shocked-bust.png";
            readonly sweat: "mascots/daimaoegg/poses/sweat-bust.png";
        };
        readonly avatars: {
            readonly dark: "mascots/daimaoegg/daimaoegg-avatar-dark.png";
            readonly mint: "mascots/daimaoegg/daimaoegg-avatar-mint.png";
            readonly alpha: "mascots/daimaoegg/daimaoegg-avatar-alpha.png";
        };
        readonly studioFront: "mascots/daimaoegg/daimaoegg-studio-front.png";
        readonly designSheet: "mascots/daimaoegg/daimaoegg-design-sheet.jpg";
    };
    readonly webIcons: {
        readonly "favicon-ico": "web/icons/favicon.ico";
        readonly "favicon-16": "web/icons/favicon-16x16.png";
        readonly "favicon-32": "web/icons/favicon-32x32.png";
        readonly "apple-touch-icon": "web/icons/apple-touch-icon.png";
        readonly "icon-192": "web/icons/icon-192.png";
        readonly "icon-512": "web/icons/icon-512.png";
        readonly "og-brand-card": "web/icons/og-brand-card.png";
    };
};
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
export declare const toRemotionRelativePath: (canonicalPath: string) => string;
/** 将规范 PNG/JPG 路径映射为 `web/webp/.../*.webp` 镜像路径 */
export declare const toWebpRelativePath: (canonicalPath: string) => string;
/** 通用品牌资产路径解析器（纯函数，无框架依赖） */
export declare const resolveBrandAsset: (assetPath: string, options?: ResolveBrandAssetOptions) => string;
export declare const resolveWordmark: (variant?: WordmarkVariant, options?: ResolveBrandAssetOptions) => string;
/** 主 IP · 3D 阿呆三视图解析（仅作 AI 一致性参考） */
export declare const resolveAdaiView: (view?: AdaiView, options?: ResolveBrandAssetOptions) => string;
/** 主 IP · 3D 阿呆 10 套情绪 Pose 解析（封面 / 片尾 / 主讲圆标） */
export declare const resolveAdaiPose: (pose: AdaiPose, variant?: MascotPoseVariant, options?: ResolveBrandAssetOptions) => string;
/** 主 IP · 3D 阿呆官方主头像解析 */
export declare const resolveAdaiAvatar: (variant?: AdaiAvatarVariant, options?: ResolveBrandAssetOptions) => string;
/** 搭档 IP · 呆毛蛋四视图解析 */
export declare const resolveDaimaoeggView: (view?: DaimaoeggView, options?: ResolveBrandAssetOptions) => string;
/** 搭档 IP · 呆毛蛋 10 套纯圆手视频穿插 Pose 解析 */
export declare const resolveDaimaoeggPose: (pose: DaimaoeggPose, variant?: MascotPoseVariant, options?: ResolveBrandAssetOptions) => string;
/** 搭档 IP · 呆毛蛋辅助方形头像解析 */
export declare const resolveDaimaoeggAvatar: (variant?: DaimaoeggAvatarVariant, options?: ResolveBrandAssetOptions) => string;
export declare const resolveDaimaoeggStudioFront: (options?: ResolveBrandAssetOptions) => string;
export declare const resolveDaimaoeggDesignSheet: (options?: ResolveBrandAssetOptions) => string;
export declare const resolveWebIcon: (icon: WebIconVariant, options?: ResolveBrandAssetOptions) => string;
/**
 * 创建绑定默认前缀与格式的解析器集合，适合在 Next.js / Astro / Remotion 项目中初始化一次全局复用。
 */
export declare const createBrandResolver: (defaultOptions?: ResolveBrandAssetOptions) => {
    asset: (path: string, override?: ResolveBrandAssetOptions) => string;
    wordmark: (variant?: WordmarkVariant, override?: ResolveBrandAssetOptions) => string;
    adaiView: (view?: AdaiView, override?: ResolveBrandAssetOptions) => string;
    adaiPose: (pose: AdaiPose, variant?: MascotPoseVariant, override?: ResolveBrandAssetOptions) => string;
    adaiAvatar: (variant?: AdaiAvatarVariant, override?: ResolveBrandAssetOptions) => string;
    daimaoeggView: (view?: DaimaoeggView, override?: ResolveBrandAssetOptions) => string;
    daimaoeggPose: (pose: DaimaoeggPose, variant?: MascotPoseVariant, override?: ResolveBrandAssetOptions) => string;
    daimaoeggAvatar: (variant?: DaimaoeggAvatarVariant, override?: ResolveBrandAssetOptions) => string;
    daimaoeggStudioFront: (override?: ResolveBrandAssetOptions) => string;
    daimaoeggDesignSheet: (override?: ResolveBrandAssetOptions) => string;
    webIcon: (icon: WebIconVariant, override?: ResolveBrandAssetOptions) => string;
};
