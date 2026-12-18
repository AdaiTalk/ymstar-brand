"use strict";
/**
 * @ymstar/brand — 「阿呆不废话」跨项目设计令牌
 *
 * 零运行时依赖、框架无关：供 ymstar-remotion、ymstar-knowledge（Next.js）、个人网站（Astro）统一复用。
 *
 * 视觉体系：
 * - 浅色主轨「纸与青玉 × 点睛金」：宣纸暖白 (#F5F7F4) + 翡翠青玉 (#0D7A6F) + 点睛金 (#F2C94C)
 * - 深色副轨「深海墨青」：深海墨青 (#0C1311 / #131D1A) + 冰川薄荷翡 (#2BB5A4) + 点睛金 (#F2C94C)
 * - 警示与划重点：砖红 (#C93B32) 仅用于划掉「废话/智商税」、红章与差评叉号
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BRAND_TOKENS = exports.mutedOn = exports.inkOn = exports.accentOn = exports.getFaceCrop = exports.FACE_CROP = exports.LEGACY_ADAI_FACE_CROP = exports.DAIMAOEGG_FACE_CROP = exports.FACE_CROP_SOURCE_HEIGHT = exports.shouldFlipCoverPose = exports.pickCoverPose = exports.MASCOT_POSE_META = exports.MASCOT_POSES = exports.BRAND_STAGE = exports.BRAND_MOTION = exports.BRAND_SHADOW = exports.BRAND_RADIUS = exports.BRAND_TYPOGRAPHY = exports.BRAND_COLOR_PALETTE = exports.BRAND_COLORS = exports.BRAND_IDENTITY = void 0;
exports.BRAND_IDENTITY = {
    name: "阿呆不废话",
    handle: "@阿呆不废话",
    slogan: "复杂的事，一句说清",
    motto: "一句废话都不多",
    siteDomain: "adai.dev",
    siteLabel: "阿呆知识站 · 笔记 / Skill / 实战包免费领",
    blogDomain: "ymstar.cn",
    mascotPrimary: "daimaoegg",
    mascotLegacy: "adai-legacy",
};
exports.BRAND_COLORS = {
    light: {
        canvas: "#F5F7F4",
        canvasMineral: "#F5F7F4",
        surface: "#FFFFFF",
        surfaceSubtle: "#EDF2EE",
        surfaceInk: "#101A18",
        ink: "#111A17",
        inkBody: "#2F403A",
        inkMuted: "#52635D",
        inkFaint: "#74857F",
        accent: "#0D7A6F",
        accentHover: "#095E55",
        accentSoft: "#E3F3F0",
        onAccent: "#FFFFFF",
        gold: "#F2C94C",
        goldSoft: "rgba(242, 201, 76, 0.24)",
        hairline: "rgba(17, 26, 23, 0.08)",
    },
    dark: {
        canvas: "#0C1311",
        surface: "#131D1A",
        surfaceElevated: "#1A2723",
        windowBody: "#131D1A",
        windowBar: "#0C1311",
        ink: "#F3F7F5",
        inkBody: "#D6E2DE",
        inkMuted: "#8FA79F",
        inkFaint: "#74857F",
        accent: "#2BB5A4",
        accentHover: "#39CBB9",
        accentAlt: "#8FA79F",
        accentSoft: "rgba(43, 181, 164, 0.14)",
        onAccent: "#0C1311",
        gold: "#F2C94C",
        goldSoft: "rgba(242, 201, 76, 0.20)",
        hairline: "rgba(116, 133, 127, 0.16)",
    },
    semantic: {
        strikeRed: "#C93B32",
        strikeRedSoft: "#F8E3E1",
        goodTeal: "#0D7A6F",
        midAmber: "#B4690E",
    },
};
/** 扁平色板（与 ymstar-remotion 的 ADAI_TOKENS.color 键名 1:1 对齐，方便直接迁移） */
exports.BRAND_COLOR_PALETTE = {
    canvasLight: exports.BRAND_COLORS.light.canvas,
    canvasMineral: exports.BRAND_COLORS.light.canvasMineral,
    surfaceLight: exports.BRAND_COLORS.light.surface,
    surfaceSubtle: exports.BRAND_COLORS.light.surfaceSubtle,
    surfaceInk: exports.BRAND_COLORS.light.surfaceInk,
    ink: exports.BRAND_COLORS.light.ink,
    inkBody: exports.BRAND_COLORS.light.inkBody,
    inkMuted: exports.BRAND_COLORS.light.inkMuted,
    inkFaint: exports.BRAND_COLORS.light.inkFaint,
    canvasDark: exports.BRAND_COLORS.dark.canvas,
    surfaceDark: exports.BRAND_COLORS.dark.surface,
    surfaceDarkElevated: exports.BRAND_COLORS.dark.surfaceElevated,
    windowBody: exports.BRAND_COLORS.dark.windowBody,
    windowBar: exports.BRAND_COLORS.dark.windowBar,
    accentLight: exports.BRAND_COLORS.light.accent,
    accentLightHover: exports.BRAND_COLORS.light.accentHover,
    accentLightSoft: exports.BRAND_COLORS.light.accentSoft,
    gold: exports.BRAND_COLORS.light.gold,
    goldSoft: exports.BRAND_COLORS.light.goldSoft,
    accentDark: exports.BRAND_COLORS.dark.accent,
    accentDarkAlt: exports.BRAND_COLORS.dark.accentAlt,
    accentDarkSoft: exports.BRAND_COLORS.dark.accentSoft,
    strikeRed: exports.BRAND_COLORS.semantic.strikeRed,
    strikeRedSoft: exports.BRAND_COLORS.semantic.strikeRedSoft,
    goodTeal: exports.BRAND_COLORS.semantic.goodTeal,
    midAmber: exports.BRAND_COLORS.semantic.midAmber,
    hairlineLight: exports.BRAND_COLORS.light.hairline,
    hairlineDark: exports.BRAND_COLORS.dark.hairline,
};
exports.BRAND_TYPOGRAPHY = {
    families: {
        sans: '"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
        display: '"Adai Serif", "Noto Serif SC", "Songti SC", serif',
        subtitle: '"Adai Smiley", "Smiley Sans", "Noto Sans SC", "PingFang SC", sans-serif',
        mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    },
    scale: {
        xs: { size: "0.75rem", px: 12, lineHeight: 1.45, weight: 500, letterSpacing: "0.01em" },
        sm: { size: "0.875rem", px: 14, lineHeight: 1.55, weight: 500, letterSpacing: "0em" },
        base: { size: "1rem", px: 16, lineHeight: 1.65, weight: 400, letterSpacing: "0em" },
        lg: { size: "1.125rem", px: 18, lineHeight: 1.55, weight: 500, letterSpacing: "-0.005em" },
        xl: { size: "1.375rem", px: 22, lineHeight: 1.38, weight: 700, letterSpacing: "-0.01em" },
        "2xl": { size: "1.75rem", px: 28, lineHeight: 1.28, weight: 700, letterSpacing: "-0.018em" },
        "3xl": { size: "2.25rem", px: 36, lineHeight: 1.2, weight: 900, letterSpacing: "-0.025em" },
        "4xl": { size: "3rem", px: 48, lineHeight: 1.12, weight: 900, letterSpacing: "-0.03em" },
        display: { size: "4rem", px: 64, lineHeight: 1.08, weight: 900, letterSpacing: "-0.03em" },
        hero: { size: "7.5rem", px: 120, lineHeight: 1.06, weight: 900, letterSpacing: "-0.03em" },
    },
};
exports.BRAND_RADIUS = {
    sm: 14,
    card: 24,
    panel: 32,
    window: 34,
    pill: 999,
};
exports.BRAND_SHADOW = {
    cardLight: "0 16px 44px rgba(16, 26, 24, 0.06), 0 2px 6px rgba(16, 26, 24, 0.03)",
    cardFloating: "0 22px 54px rgba(16, 26, 24, 0.10), 0 4px 12px rgba(16, 26, 24, 0.04)",
    capsule: "0 14px 32px rgba(16, 26, 24, 0.18)",
    windowLight: "0 22px 54px rgba(16, 26, 24, 0.10)",
    windowDark: "0 22px 54px rgba(16, 26, 24, 0.16)",
};
exports.BRAND_MOTION = {
    easing: {
        primary: "cubic-bezier(0.16, 1, 0.3, 1)",
        gallery: "cubic-bezier(0.22, 1, 0.36, 1)",
        chapterWipe: "cubic-bezier(0.65, 0, 0.2, 1)",
        exit: "cubic-bezier(0.55, 0, 1, 0.45)",
    },
    bezier: {
        primary: [0.16, 1, 0.3, 1],
        gallery: [0.22, 1, 0.36, 1],
        chapterWipe: [0.65, 0, 0.2, 1],
        exit: [0.55, 0, 1, 0.45],
    },
    durationMs: {
        fast: 180,
        base: 320,
        settle: 520,
        impact: 480,
        camera: 600,
    },
    staggerSec: 0.06,
};
exports.BRAND_STAGE = {
    landscape: {
        width: 1920,
        height: 1080,
        cornerBrand: { left: 1534, top: 30, width: 344, height: 116 },
        mainWindow: { x: 60, y: 34, w: 1800, h: 1012 },
        subtitleBottom: 26,
        safeBottomY: 910,
    },
    portrait: {
        width: 1080,
        height: 1920,
        cornerBrand: { left: 736, top: 58, width: 298, height: 102 },
        mainWindow: { x: 48, y: 240, w: 984, h: 1320 },
        subtitleBottom: 168,
        safeBottomY: 1640,
    },
};
/** 10 套标准情绪 Pose 键名（新版呆毛蛋与旧版 3D 人形阿呆 1:1 语义对齐） */
exports.MASCOT_POSES = [
    "arms-crossed",
    "point-screen",
    "shrug",
    "thinking",
    "thumbs-up",
    "hands-in-pockets",
    "heart",
    "wave",
    "shocked",
    "scratch-head",
];
exports.MASCOT_POSE_META = {
    shocked: {
        key: "shocked",
        labelZh: "震惊",
        summary: "突发热点 / 反直觉数据",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 1,
        coverKeywords: [
            "震惊", "暴涨", "暴跌", "离谱", "炸了", "崩了", "突发",
            "没想到", "竟然", "惊人", "疯了", "爆火", "封神",
        ],
    },
    "scratch-head": {
        key: "scratch-head",
        labelZh: "挠头",
        summary: "踩坑报错 / 自嘲翻车",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 2,
        coverKeywords: [
            "踩坑", "报错", "翻车", "头疼", "卡住", "不会",
            "搞不定", "新手", "出错", "失败", "崩溃",
        ],
    },
    heart: {
        key: "heart",
        labelZh: "捧心",
        summary: "福利免费领 / 暖心收尾",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 3,
        coverKeywords: [
            "免费", "福利", "领取", "感谢", "粉丝", "暖心", "送你", "白嫖", "开源平替",
        ],
    },
    shrug: {
        key: "shrug",
        labelZh: "摊手",
        summary: "吐槽无奈 / 避坑对比",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 4,
        coverKeywords: [
            "智商税", "割韭菜", "吐槽", "无奈", "别再", "没用", "鸡肋", "骗局", "坑人", "劝退",
        ],
    },
    thinking: {
        key: "thinking",
        labelZh: "托腮",
        summary: "悬念提问 / 深度解读",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 5,
        coverKeywords: [
            "为什么", "怎么", "如何", "揭秘", "真相", "思考", "棋局",
            "深度", "解读", "商业", "背后", "逻辑", "到底",
        ],
    },
    wave: {
        key: "wave",
        labelZh: "招手",
        summary: "开场问候 / 5.5s 知识站中插",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 6,
        coverKeywords: [
            "大家好", "欢迎", "开场", "入门", "第一期", "新系列", "自我介绍", "你好",
        ],
    },
    "point-screen": {
        key: "point-screen",
        labelZh: "指屏幕",
        summary: "3/4 朝右引导（放右侧或封面时自动水平翻转）",
        facing: "right",
        flipOnRightCover: true,
        coverPriority: 7,
        coverKeywords: [
            "教程", "实操", "工作流", "流水线", "生产线", "拆解",
            "步骤", "流程", "手把手", "搭建", "配置", "组件", "自动",
        ],
    },
    "thumbs-up": {
        key: "thumbs-up",
        labelZh: "竖大拇指",
        summary: "认可点赞 / 默认主讲",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 8,
        coverKeywords: [
            "实测", "好评", "推荐", "最强", "神榜", "神级",
            "收藏", "必看", "宝藏", "好用", "top", "榜",
        ],
        caseInsensitive: true,
    },
    "hands-in-pockets": {
        key: "hands-in-pockets",
        labelZh: "从容微笑",
        summary: "轻松破冰 / 日常类比",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 9,
        coverKeywords: ["日常", "轻松", "随手", "类比", "闲聊", "简单", "不难"],
    },
    "arms-crossed": {
        key: "arms-crossed",
        labelZh: "抱臂",
        summary: "自信落定 / 封面默认兜底",
        facing: "front",
        flipOnRightCover: false,
        coverPriority: 10,
        coverKeywords: ["团队", "做成了", "上线了", "搞定了"],
    },
};
/** 按封面匹配优先级排好序的规则列表（与 CoverKit.tsx 行为完全一致） */
const ORDERED_COVER_RULES = Object.values(exports.MASCOT_POSE_META)
    .slice()
    .sort((a, b) => a.coverPriority - b.coverPriority)
    .map((meta) => ({
    pose: meta.key,
    regex: new RegExp(meta.coverKeywords
        .map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|"), meta.caseInsensitive ? "i" : ""),
}));
const matchFirstCoverPose = (text) => {
    for (const rule of ORDERED_COVER_RULES) {
        if (rule.regex.test(text)) {
            return rule.pose;
        }
    }
    return undefined;
};
/**
 * 按封面标题与副文案自动挑选最契合的情绪 Pose。
 * 优先匹配标题，再回退到标题 + 副文案，都未命中时兜底返回 `"arms-crossed"`。
 */
const pickCoverPose = (title, rest = "") => matchFirstCoverPose(title) ??
    matchFirstCoverPose(`${title} ${rest}`) ??
    "arms-crossed";
exports.pickCoverPose = pickCoverPose;
/** 封面右侧锚点是否应水平翻转该 Pose（当前仅 point-screen 朝右，需翻转指向左侧标题/窗口） */
const shouldFlipCoverPose = (pose) => exports.MASCOT_POSE_META[pose].flipOnRightCover;
exports.shouldFlipCoverPose = shouldFlipCoverPose;
/** 圆形主讲头像的头部裁切坐标系基准高度（全身 Pose 统一高 1080px） */
exports.FACE_CROP_SOURCE_HEIGHT = 1080;
/** 新版「呆毛蛋」10 套 Pose 实测眼镜中心锁定裁切坐标（切换 Pose 零跳动） */
exports.DAIMAOEGG_FACE_CROP = {
    "thumbs-up": { cx: 433, top: 0, size: 840 },
    thinking: { cx: 406, top: 12, size: 840 },
    "point-screen": { cx: 448, top: -15, size: 840 },
    shrug: { cx: 531, top: 12, size: 840 },
    "arms-crossed": { cx: 387, top: -20, size: 840 },
    "hands-in-pockets": { cx: 414, top: -11, size: 840 },
    heart: { cx: 396, top: -2, size: 840 },
    wave: { cx: 442, top: 4, size: 840 },
    shocked: { cx: 486, top: -1, size: 840 },
    "scratch-head": { cx: 433, top: 0, size: 840 },
};
/** 旧版 3D 人形阿呆 10 套 Pose 实测头部裁切坐标 */
exports.LEGACY_ADAI_FACE_CROP = {
    "thumbs-up": { cx: 202, top: 43, size: 235 },
    thinking: { cx: 175, top: 42, size: 235 },
    "point-screen": { cx: 128, top: 49, size: 235 },
    shrug: { cx: 251, top: 45, size: 235 },
    "arms-crossed": { cx: 147, top: 42, size: 235 },
    "hands-in-pockets": { cx: 155, top: 48, size: 235 },
    heart: { cx: 193, top: 47, size: 235 },
    wave: { cx: 198, top: 47, size: 235 },
    shocked: { cx: 228, top: 47, size: 235 },
    "scratch-head": { cx: 208, top: 48, size: 235 },
};
/** 双角色圆形主讲头像裁切坐标表 */
exports.FACE_CROP = {
    sourceHeight: exports.FACE_CROP_SOURCE_HEIGHT,
    daimaoegg: exports.DAIMAOEGG_FACE_CROP,
    "adai-legacy": exports.LEGACY_ADAI_FACE_CROP,
    /** 兼容别名 */
    adai: exports.LEGACY_ADAI_FACE_CROP,
};
const getFaceCrop = (character, pose) => character === "daimaoegg"
    ? exports.DAIMAOEGG_FACE_CROP[pose]
    : exports.LEGACY_ADAI_FACE_CROP[pose];
exports.getFaceCrop = getFaceCrop;
/** 浅/深承载面自适应主强调色 */
const accentOn = (darkCarrier) => darkCarrier ? exports.BRAND_COLORS.dark.accent : exports.BRAND_COLORS.light.accent;
exports.accentOn = accentOn;
/** 浅/深承载面自适应主字色 */
const inkOn = (darkCarrier) => darkCarrier ? "#FFFFFF" : exports.BRAND_COLORS.light.ink;
exports.inkOn = inkOn;
/** 浅/深承载面自适应次级字色 */
const mutedOn = (darkCarrier) => darkCarrier ? exports.BRAND_COLORS.dark.inkFaint : exports.BRAND_COLORS.light.inkMuted;
exports.mutedOn = mutedOn;
exports.BRAND_TOKENS = {
    identity: exports.BRAND_IDENTITY,
    colors: exports.BRAND_COLORS,
    color: exports.BRAND_COLOR_PALETTE,
    typography: exports.BRAND_TYPOGRAPHY,
    radius: exports.BRAND_RADIUS,
    shadow: exports.BRAND_SHADOW,
    motion: exports.BRAND_MOTION,
    stage: exports.BRAND_STAGE,
    poses: exports.MASCOT_POSE_META,
    faceCrop: exports.FACE_CROP,
};
