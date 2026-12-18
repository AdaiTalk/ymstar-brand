/**
 * @ymstar/brand — 强类型品牌资产路径注册表与跨端解析器
 *
 * 所有规范路径均相对于仓库 `assets/` 目录：
 * - `wordmarks/...`
 * - `mascots/daimaoegg/...`
 * - `mascots/adai-legacy/...`
 * - `web/webp/...`（与 wordmarks & mascots 严格镜像的 WebP 轻量化版本）
 * - `web/icons/...`（多尺寸 favicon、apple-touch-icon、PWA icon 与 1200×630 OG 卡）
 */
export const BRAND_ASSET_PATHS = {
    wordmarks: {
        "brush-banner": "wordmarks/adai-brush-banner.png",
        "corner-light": "wordmarks/adai-corner-light.png",
        "corner-dark": "wordmarks/adai-corner-dark.png",
    },
    daimaoegg: {
        views: {
            front: "mascots/daimaoegg/daimaoegg-3d-front.png",
            "three-quarter": "mascots/daimaoegg/daimaoegg-3d-34.png",
            side: "mascots/daimaoegg/daimaoegg-3d-side.png",
            back: "mascots/daimaoegg/daimaoegg-3d-back.png",
        },
        poses: {
            "arms-crossed": "mascots/daimaoegg/poses/arms-crossed.png",
            "point-screen": "mascots/daimaoegg/poses/point-screen.png",
            shrug: "mascots/daimaoegg/poses/shrug.png",
            thinking: "mascots/daimaoegg/poses/thinking.png",
            "thumbs-up": "mascots/daimaoegg/poses/thumbs-up.png",
            "hands-in-pockets": "mascots/daimaoegg/poses/hands-in-pockets.png",
            heart: "mascots/daimaoegg/poses/heart.png",
            wave: "mascots/daimaoegg/poses/wave.png",
            shocked: "mascots/daimaoegg/poses/shocked.png",
            "scratch-head": "mascots/daimaoegg/poses/scratch-head.png",
        },
        poseBusts: {
            "arms-crossed": "mascots/daimaoegg/poses/arms-crossed-bust.png",
            "point-screen": "mascots/daimaoegg/poses/point-screen-bust.png",
            shrug: "mascots/daimaoegg/poses/shrug-bust.png",
            thinking: "mascots/daimaoegg/poses/thinking-bust.png",
            "thumbs-up": "mascots/daimaoegg/poses/thumbs-up-bust.png",
            "hands-in-pockets": "mascots/daimaoegg/poses/hands-in-pockets-bust.png",
            heart: "mascots/daimaoegg/poses/heart-bust.png",
            wave: "mascots/daimaoegg/poses/wave-bust.png",
            shocked: "mascots/daimaoegg/poses/shocked-bust.png",
            "scratch-head": "mascots/daimaoegg/poses/scratch-head-bust.png",
        },
        avatars: {
            dark: "mascots/daimaoegg/daimaoegg-avatar-dark.png",
            mint: "mascots/daimaoegg/daimaoegg-avatar-mint.png",
            alpha: "mascots/daimaoegg/daimaoegg-avatar-alpha.png",
        },
        studioFront: "mascots/daimaoegg/daimaoegg-studio-front.png",
        designSheet: "mascots/daimaoegg/daimaoegg-design-sheet.jpg",
    },
    legacyAdai: {
        views: {
            front: "mascots/adai-legacy/adai-3d-front.png",
            side: "mascots/adai-legacy/adai-3d-side.png",
            back: "mascots/adai-legacy/adai-3d-back.png",
        },
        poses: {
            "arms-crossed": "mascots/adai-legacy/poses/arms-crossed.png",
            "point-screen": "mascots/adai-legacy/poses/point-screen.png",
            shrug: "mascots/adai-legacy/poses/shrug.png",
            thinking: "mascots/adai-legacy/poses/thinking.png",
            "thumbs-up": "mascots/adai-legacy/poses/thumbs-up.png",
            "hands-in-pockets": "mascots/adai-legacy/poses/hands-in-pockets.png",
            heart: "mascots/adai-legacy/poses/heart.png",
            wave: "mascots/adai-legacy/poses/wave.png",
            shocked: "mascots/adai-legacy/poses/shocked.png",
            "scratch-head": "mascots/adai-legacy/poses/scratch-head.png",
        },
        poseBusts: {
            "arms-crossed": "mascots/adai-legacy/poses/arms-crossed-bust.png",
            "point-screen": "mascots/adai-legacy/poses/point-screen-bust.png",
            shrug: "mascots/adai-legacy/poses/shrug-bust.png",
            thinking: "mascots/adai-legacy/poses/thinking-bust.png",
            "thumbs-up": "mascots/adai-legacy/poses/thumbs-up-bust.png",
            "hands-in-pockets": "mascots/adai-legacy/poses/hands-in-pockets-bust.png",
            heart: "mascots/adai-legacy/poses/heart-bust.png",
            wave: "mascots/adai-legacy/poses/wave-bust.png",
            shocked: "mascots/adai-legacy/poses/shocked-bust.png",
            "scratch-head": "mascots/adai-legacy/poses/scratch-head-bust.png",
        },
        avatars: {
            dark: "mascots/adai-legacy/adai-3d-avatar.png",
            mint: "mascots/adai-legacy/adai-3d-avatar-mint.png",
        },
    },
    webIcons: {
        "favicon-ico": "web/icons/favicon.ico",
        "favicon-16": "web/icons/favicon-16x16.png",
        "favicon-32": "web/icons/favicon-32x32.png",
        "apple-touch-icon": "web/icons/apple-touch-icon.png",
        "icon-192": "web/icons/icon-192.png",
        "icon-512": "web/icons/icon-512.png",
        "og-daimaoegg-card": "web/icons/og-daimaoegg-card.png",
    },
};
/** 将规范路径映射为 Remotion `public/brand/` 兼容相对路径 */
export const toRemotionRelativePath = (canonicalPath) => {
    const clean = canonicalPath.replace(/^\/+/, "");
    if (clean.startsWith("wordmarks/")) {
        return clean.slice("wordmarks/".length);
    }
    if (clean.startsWith("mascots/adai-legacy/adai-3d-avatar")) {
        return clean.slice("mascots/adai-legacy/".length);
    }
    if (clean.startsWith("mascots/adai-legacy/")) {
        return `mascot/${clean.slice("mascots/adai-legacy/".length)}`;
    }
    if (clean.startsWith("mascots/daimaoegg/")) {
        return `mascot/daimaoegg/${clean.slice("mascots/daimaoegg/".length)}`;
    }
    return clean;
};
/** 将规范 PNG/JPG 路径映射为 `web/webp/.../*.webp` 镜像路径 */
export const toWebpRelativePath = (canonicalPath) => {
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
/**
 * 通用品牌资产路径解析器（纯函数，无框架依赖）。
 */
export const resolveBrandAsset = (assetPath, options = {}) => {
    const { basePath, baseUrl, format = "png", layout = "canonical" } = options;
    let rel = assetPath.replace(/^\/+/, "");
    if (layout === "remotion") {
        rel = toRemotionRelativePath(rel);
    }
    else if (format === "webp") {
        rel = toWebpRelativePath(rel);
    }
    const prefix = baseUrl ?? basePath;
    return joinPrefix(prefix, rel);
};
export const resolveWordmark = (variant = "corner-light", options) => resolveBrandAsset(BRAND_ASSET_PATHS.wordmarks[variant], options);
export const resolveDaimaoeggView = (view = "front", options) => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.views[view], options);
export const resolveDaimaoeggPose = (pose, variant = "full", options) => resolveBrandAsset(variant === "bust"
    ? BRAND_ASSET_PATHS.daimaoegg.poseBusts[pose]
    : BRAND_ASSET_PATHS.daimaoegg.poses[pose], options);
export const resolveDaimaoeggAvatar = (variant = "mint", options) => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.avatars[variant], options);
export const resolveDaimaoeggStudioFront = (options) => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.studioFront, options);
export const resolveDaimaoeggDesignSheet = (options) => resolveBrandAsset(BRAND_ASSET_PATHS.daimaoegg.designSheet, options);
export const resolveLegacyAdaiView = (view = "front", options) => resolveBrandAsset(BRAND_ASSET_PATHS.legacyAdai.views[view], options);
export const resolveLegacyAdaiPose = (pose, variant = "full", options) => resolveBrandAsset(variant === "bust"
    ? BRAND_ASSET_PATHS.legacyAdai.poseBusts[pose]
    : BRAND_ASSET_PATHS.legacyAdai.poses[pose], options);
export const resolveLegacyAdaiAvatar = (variant = "mint", options) => resolveBrandAsset(BRAND_ASSET_PATHS.legacyAdai.avatars[variant], options);
/**
 * 统一角色 Pose 解析器：支持新版 `"daimaoegg"` 与旧版 `"adai-legacy"`（兼容别名 `"adai"`）。
 */
export const resolveMascotPose = (pose, variant = "full", mascot = "daimaoegg", options) => mascot === "daimaoegg"
    ? resolveDaimaoeggPose(pose, variant, options)
    : resolveLegacyAdaiPose(pose, variant, options);
export const resolveWebIcon = (icon, options) => resolveBrandAsset(BRAND_ASSET_PATHS.webIcons[icon], options);
/**
 * 创建一个绑定默认前缀/格式的解析器集合，适合在 Next.js / Astro / Remotion 项目中初始化一次全局复用。
 */
export const createBrandResolver = (defaultOptions = {}) => {
    const merge = (override) => override ? { ...defaultOptions, ...override } : defaultOptions;
    return {
        asset: (path, override) => resolveBrandAsset(path, merge(override)),
        wordmark: (variant, override) => resolveWordmark(variant, merge(override)),
        daimaoeggView: (view, override) => resolveDaimaoeggView(view, merge(override)),
        daimaoeggPose: (pose, variant, override) => resolveDaimaoeggPose(pose, variant, merge(override)),
        daimaoeggAvatar: (variant, override) => resolveDaimaoeggAvatar(variant, merge(override)),
        daimaoeggStudioFront: (override) => resolveDaimaoeggStudioFront(merge(override)),
        daimaoeggDesignSheet: (override) => resolveDaimaoeggDesignSheet(merge(override)),
        legacyAdaiView: (view, override) => resolveLegacyAdaiView(view, merge(override)),
        legacyAdaiPose: (pose, variant, override) => resolveLegacyAdaiPose(pose, variant, merge(override)),
        legacyAdaiAvatar: (variant, override) => resolveLegacyAdaiAvatar(variant, merge(override)),
        mascotPose: (pose, variant, mascot, override) => resolveMascotPose(pose, variant, mascot, merge(override)),
        webIcon: (icon, override) => resolveWebIcon(icon, merge(override)),
    };
};
