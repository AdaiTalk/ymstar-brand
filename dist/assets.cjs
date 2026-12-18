"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBrandResolver = exports.resolveWebIcon = exports.resolveDaimaoeggDesignSheet = exports.resolveDaimaoeggStudioFront = exports.resolveDaimaoeggAvatar = exports.resolveDaimaoeggPose = exports.resolveDaimaoeggView = exports.resolveAdaiAvatar = exports.resolveAdaiPose = exports.resolveAdaiView = exports.resolveWordmark = exports.resolveBrandAsset = exports.toWebpRelativePath = exports.toRemotionRelativePath = exports.BRAND_ASSET_PATHS = void 0;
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
exports.BRAND_ASSET_PATHS = {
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
};
/** 将规范路径映射为 Remotion `public/brand/` 兼容相对路径 */
const toRemotionRelativePath = (canonicalPath) => {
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
exports.toRemotionRelativePath = toRemotionRelativePath;
/** 将规范 PNG/JPG 路径映射为 `web/webp/.../*.webp` 镜像路径 */
const toWebpRelativePath = (canonicalPath) => {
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
exports.toWebpRelativePath = toWebpRelativePath;
const joinPrefix = (prefix, relPath) => {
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
const resolveBrandAsset = (assetPath, options = {}) => {
    const { basePath, baseUrl, format = "png", layout = "canonical" } = options;
    let rel = assetPath.replace(/^\/+/, "");
    if (layout === "remotion") {
        rel = (0, exports.toRemotionRelativePath)(rel);
    }
    else if (format === "webp") {
        rel = (0, exports.toWebpRelativePath)(rel);
    }
    const prefix = baseUrl ?? basePath;
    return joinPrefix(prefix, rel);
};
exports.resolveBrandAsset = resolveBrandAsset;
const resolveWordmark = (variant = "corner-light", options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.wordmarks[variant], options);
exports.resolveWordmark = resolveWordmark;
/** 主 IP · 3D 阿呆三视图解析（仅作 AI 一致性参考） */
const resolveAdaiView = (view = "front", options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.adai.views[view], options);
exports.resolveAdaiView = resolveAdaiView;
/** 主 IP · 3D 阿呆 10 套情绪 Pose 解析（封面 / 片尾 / 主讲圆标） */
const resolveAdaiPose = (pose, variant = "full", options) => (0, exports.resolveBrandAsset)(variant === "bust"
    ? exports.BRAND_ASSET_PATHS.adai.poseBusts[pose]
    : exports.BRAND_ASSET_PATHS.adai.poses[pose], options);
exports.resolveAdaiPose = resolveAdaiPose;
/** 主 IP · 3D 阿呆官方主头像解析 */
const resolveAdaiAvatar = (variant = "mint", options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.adai.avatars[variant], options);
exports.resolveAdaiAvatar = resolveAdaiAvatar;
/** 搭档 IP · 呆毛蛋四视图解析 */
const resolveDaimaoeggView = (view = "front", options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.daimaoegg.views[view], options);
exports.resolveDaimaoeggView = resolveDaimaoeggView;
/** 搭档 IP · 呆毛蛋 10 套纯圆手视频穿插 Pose 解析 */
const resolveDaimaoeggPose = (pose, variant = "full", options) => (0, exports.resolveBrandAsset)(variant === "bust"
    ? exports.BRAND_ASSET_PATHS.daimaoegg.poseBusts[pose]
    : exports.BRAND_ASSET_PATHS.daimaoegg.poses[pose], options);
exports.resolveDaimaoeggPose = resolveDaimaoeggPose;
/** 搭档 IP · 呆毛蛋辅助方形头像解析 */
const resolveDaimaoeggAvatar = (variant = "mint", options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.daimaoegg.avatars[variant], options);
exports.resolveDaimaoeggAvatar = resolveDaimaoeggAvatar;
const resolveDaimaoeggStudioFront = (options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.daimaoegg.studioFront, options);
exports.resolveDaimaoeggStudioFront = resolveDaimaoeggStudioFront;
const resolveDaimaoeggDesignSheet = (options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.daimaoegg.designSheet, options);
exports.resolveDaimaoeggDesignSheet = resolveDaimaoeggDesignSheet;
const resolveWebIcon = (icon, options) => (0, exports.resolveBrandAsset)(exports.BRAND_ASSET_PATHS.webIcons[icon], options);
exports.resolveWebIcon = resolveWebIcon;
/**
 * 创建绑定默认前缀与格式的解析器集合，适合在 Next.js / Astro / Remotion 项目中初始化一次全局复用。
 */
const createBrandResolver = (defaultOptions = {}) => {
    const merge = (override) => override ? { ...defaultOptions, ...override } : defaultOptions;
    return {
        asset: (path, override) => (0, exports.resolveBrandAsset)(path, merge(override)),
        wordmark: (variant, override) => (0, exports.resolveWordmark)(variant, merge(override)),
        adaiView: (view, override) => (0, exports.resolveAdaiView)(view, merge(override)),
        adaiPose: (pose, variant, override) => (0, exports.resolveAdaiPose)(pose, variant, merge(override)),
        adaiAvatar: (variant, override) => (0, exports.resolveAdaiAvatar)(variant, merge(override)),
        daimaoeggView: (view, override) => (0, exports.resolveDaimaoeggView)(view, merge(override)),
        daimaoeggPose: (pose, variant, override) => (0, exports.resolveDaimaoeggPose)(pose, variant, merge(override)),
        daimaoeggAvatar: (variant, override) => (0, exports.resolveDaimaoeggAvatar)(variant, merge(override)),
        daimaoeggStudioFront: (override) => (0, exports.resolveDaimaoeggStudioFront)(merge(override)),
        daimaoeggDesignSheet: (override) => (0, exports.resolveDaimaoeggDesignSheet)(merge(override)),
        webIcon: (icon, override) => (0, exports.resolveWebIcon)(icon, merge(override)),
    };
};
exports.createBrandResolver = createBrandResolver;
