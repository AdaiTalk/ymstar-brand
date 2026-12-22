"use strict";
/**
 * @ymstar/brand — 「阿呆不废话」跨项目设计令牌
 *
 * 零运行时依赖、框架无关：供 ymstar-remotion、ymstar-knowledge（Next.js）、个人网站（Astro）统一复用。
 *
 * 双 IP 协同体系（主辅组合，共同使用）：
 * - 主 IP · 3D 阿呆（`adai`）：负责视频封面、固定片尾、左下角主讲圆标（AdaiHostBadge）、品牌主视觉与主头像
 * - 搭档 IP · 呆毛蛋（`daimaoegg`）：负责穿插出现在视频正片中（情绪反应、探头观察、侧身引导、互动彩蛋），不设主讲圆标
 *
 * 视觉体系：
 * - 浅色主轨「纸与青玉 × 点睛金」：宣纸暖白 (#F5F7F4) + 翡翠青玉 (#0D7A6F) + 点睛金 (#F2C94C)
 * - 深色副轨「深海墨青」：深海墨青 (#0C1311 / #131D1A) + 冰川薄荷翡 (#2BB5A4) + 点睛金 (#F2C94C)
 * - 警示与划重点：砖红 (#C93B32) 仅用于划掉「废话/智商税」、红章与差评叉号
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BRAND_TOKENS = exports.mutedOn = exports.inkOn = exports.accentOn = exports.getHostBadgeFaceCrop = exports.HOST_BADGE_FACE_CROP = exports.ADAI_FACE_CROP = exports.FACE_CROP_SOURCE_HEIGHT = exports.shouldFlipDaimaoeggStagePose = exports.DAIMAOEGG_POSE_META = exports.DAIMAOEGG_POSES = exports.shouldFlipCoverPose = exports.pickCoverPose = exports.ADAI_POSE_META = exports.ADAI_POSES = exports.BRAND_STAGE = exports.BRAND_MOTION = exports.BRAND_SHADOW = exports.BRAND_RADIUS = exports.BRAND_TYPOGRAPHY = exports.BRAND_COLOR_PALETTE = exports.BRAND_COLORS = exports.BRAND_IP_ROLES = exports.BRAND_IDENTITY = void 0;
exports.BRAND_IDENTITY = {
    name: "阿呆不废话",
    handle: "@阿呆不废话",
    slogan: "复杂的事，一句说清",
    motto: "一句废话都不多",
    siteDomain: "knowledge.ymstar.cn",
    siteLabel: "阿呆知识站 · 笔记 / Skill / 实战包免费领",
    blogDomain: "ymstar.cn",
    primaryIp: "adai",
    partnerIp: "daimaoegg",
};
/** 双 IP 协同定位与分工声明 */
exports.BRAND_IP_ROLES = {
    adai: {
        id: "adai",
        name: "3D 阿呆",
        role: "primary",
        titleZh: "主 IP · 3D 阿呆",
        summary: "品牌主形象，承担封面主角、固定片尾、主讲圆标与全平台官方主头像",
        responsibilities: [
            "视频封面主角（3:4 / 4:3 高点击率封面）",
            "固定片尾封底与品牌主视觉锚点",
            "左下角主讲圆标（AdaiHostBadge，10 套精准人脸裁切）",
            "全平台主头像、站点 Favicon 与 Open Graph 主视觉",
        ],
        hasHostBadge: true,
        poseCount: 10,
    },
    daimaoegg: {
        id: "daimaoegg",
        name: "呆毛蛋",
        role: "partner",
        titleZh: "搭档 IP · 呆毛蛋",
        summary: "纯圆手无手指 3D 卡通搭档，穿插出现在视频正片中承担情绪反应与互动彩蛋",
        responsibilities: [
            "视频正片穿插出场：情绪反应（欢呼 / 震惊 / 摊手 / 汗颜）",
            "画面边角探头观察（peek）与暖心彩蛋（heart / wave）",
            "侧身纯圆手引导（guide）与节奏调剂",
            "辅助方形头像与内容配图点缀（不设主讲圆标）",
        ],
        hasHostBadge: false,
        poseCount: 10,
    },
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
/** 扁平色板（与 ymstar-remotion 的 ADAI_TOKENS.color 键名 1:1 对齐） */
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
        camera: 850,
        cinematic: 1300,
        exit: 360,
    },
    /** 视频与跨端动效唯一时长档位真源（秒） */
    tempoSec: {
        snappy: 0.32,
        standard: 0.52,
        camera: 0.85,
        cinematic: 1.3,
        exit: 0.36,
    },
    /** 回弹与曲线约束参数（超调严格 ≤ 8%） */
    curves: {
        backOutDefault: 1.3,
        backOutNumber: 1.25,
        backOutMascot: 1.2,
        backOutMax: 1.5,
    },
    staggerSec: 0.06,
    staggerCharSec: 0.04,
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
// ============================================================================
// 主 IP · 3D 阿呆（adai）10 套姿势元数据（封面 / 片尾 / 主讲圆标）
// ============================================================================
exports.ADAI_POSES = [
    "thumbs-up",
    "point-screen",
    "arms-crossed",
    "thinking",
    "shrug",
    "hands-in-pockets",
    "heart",
    "wave",
    "shocked",
    "scratch-head",
];
exports.ADAI_POSE_META = {
    shocked: {
        key: "shocked",
        labelZh: "震惊",
        summary: "突发热点 / 反直觉数据封面",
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
        summary: "踩坑报错 / 自嘲翻车封面",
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
        labelZh: "比心",
        summary: "福利免费领 / 暖心片尾",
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
        summary: "吐槽无奈 / 避坑对比封面",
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
        summary: "悬念提问 / 深度解读封面",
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
        summary: "开场问候 / 知识站中插",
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
        summary: "朝右引导（放右侧或封面时自动水平翻转）",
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
        summary: "认可点赞 / 默认主讲与主视觉",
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
        labelZh: "插兜微笑",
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
const ORDERED_COVER_RULES = Object.values(exports.ADAI_POSE_META)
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
 * 按封面标题与副文案自动挑选最契合的 3D 阿呆封面 Pose。
 * 优先匹配标题，再回退到标题 + 副文案，都未命中时兜底返回 `"arms-crossed"`。
 */
const pickCoverPose = (title, rest = "") => matchFirstCoverPose(title) ??
    matchFirstCoverPose(`${title} ${rest}`) ??
    "arms-crossed";
exports.pickCoverPose = pickCoverPose;
/** 封面右侧锚点是否应水平翻转该 3D 阿呆 Pose（point-screen 朝右，需翻转指向左侧标题/窗口） */
const shouldFlipCoverPose = (pose) => exports.ADAI_POSE_META[pose].flipOnRightCover;
exports.shouldFlipCoverPose = shouldFlipCoverPose;
// ============================================================================
// 搭档 IP · 呆毛蛋（daimaoegg）10 套纯圆手无手指专属视频穿插姿势元数据
// ============================================================================
exports.DAIMAOEGG_POSES = [
    "happy",
    "guide",
    "proud",
    "thinking",
    "shrug",
    "peek",
    "heart",
    "wave",
    "shocked",
    "sweat",
];
exports.DAIMAOEGG_POSE_META = {
    happy: {
        key: "happy",
        labelZh: "开心欢呼",
        gesture: "双圆手高举",
        summary: "任务跑通 / 实测效果惊艳时的庆祝反应",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["结果跑通庆祝", "效率翻倍欢呼", "好消息彩蛋"],
    },
    guide: {
        key: "guide",
        labelZh: "侧身引导",
        gesture: "朝右圆手引导",
        summary: "在录屏或卡片旁侧身指路，把观众视线引向关键操作区",
        facing: "right",
        flipOnRightStage: true,
        insertScenes: ["代码行引导", "界面按钮提示", "步骤流程串联"],
    },
    proud: {
        key: "proud",
        labelZh: "抱胸自信",
        gesture: "双圆手抱胸",
        summary: "总结金句 / 给出稳妥方案后的笃定表态",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["核心结论落定", "方案对比胜出", "轻松搞定表态"],
    },
    thinking: {
        key: "thinking",
        labelZh: "托腮思索",
        gesture: "圆手托腮 · 问号呆毛",
        summary: "提出反问、抛出悬念或拆解底层逻辑时的思考反应",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["悬念反问", "原理拆解过渡", "方案权衡"],
    },
    shrug: {
        key: "shrug",
        labelZh: "摊手无奈",
        gesture: "双圆手摊开 · 耷拉呆毛",
        summary: "吐槽低效老办法、智商税或荒诞现象的摊手反应",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["吐槽低效做法", "智商税对比", "无奈摊手"],
    },
    peek: {
        key: "peek",
        labelZh: "探头观察",
        gesture: "双圆手扒边 · 暗中观察",
        summary: "视频正片卡片/窗口边缘探头彩蛋，强化陪伴感与节奏趣味",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["窗口边缘探头", "字幕条上方偷看", "小贴士彩蛋"],
    },
    heart: {
        key: "heart",
        labelZh: "暖心捧心",
        gesture: "双圆手捧小红心",
        summary: "分享免费开源工具、提示词礼包与感谢观众时的暖心互动",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["免费工具分享", "开源平替安利", "暖心感谢提示"],
    },
    wave: {
        key: "wave",
        labelZh: "招手问候",
        gesture: "高举圆手挥手",
        summary: "正片开场露脸、章节切换打招呼与中插引流伴随",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["开场露脸打招呼", "章节切换问候", "知识站中插伴随"],
    },
    shocked: {
        key: "shocked",
        labelZh: "抱头震惊",
        gesture: "双圆手抱头 · 闪电呆毛",
        summary: "出现反直觉数据、离谱报错或行业重磅变化时的夸张反应",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["反直觉数据冲击", "突发事件反应", "离谱对比彩蛋"],
    },
    sweat: {
        key: "sweat",
        labelZh: "挠头汗颜",
        gesture: "圆手挠头 · 蓝汗珠",
        summary: "演示踩坑报错、配置翻车或自嘲小尴尬时的趣味反应",
        facing: "front",
        flipOnRightStage: false,
        insertScenes: ["踩坑报错警示", "翻车自嘲", "避坑提醒气泡"],
    },
};
const shouldFlipDaimaoeggStagePose = (pose) => exports.DAIMAOEGG_POSE_META[pose].flipOnRightStage;
exports.shouldFlipDaimaoeggStagePose = shouldFlipDaimaoeggStagePose;
// ============================================================================
// 左下角主讲圆标（AdaiHostBadge）人脸裁切坐标 — 仅用于主 IP 3D 阿呆
// ============================================================================
/** 圆形主讲头像的头部裁切坐标系基准高度（3D 阿呆全身 Pose 统一高 1080px） */
exports.FACE_CROP_SOURCE_HEIGHT = 1080;
/** 3D 阿呆 10 套 Pose 实测头部裁切坐标（核自 ymstar-remotion HostBadge.tsx） */
exports.ADAI_FACE_CROP = {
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
/** 主讲圆标裁切配置（仅主 IP 3D 阿呆配置主讲圆标；呆毛蛋不设主讲圆标） */
exports.HOST_BADGE_FACE_CROP = {
    character: "adai",
    sourceHeight: exports.FACE_CROP_SOURCE_HEIGHT,
    poses: exports.ADAI_FACE_CROP,
};
const getHostBadgeFaceCrop = (pose) => exports.ADAI_FACE_CROP[pose];
exports.getHostBadgeFaceCrop = getHostBadgeFaceCrop;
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
    ipRoles: exports.BRAND_IP_ROLES,
    colors: exports.BRAND_COLORS,
    color: exports.BRAND_COLOR_PALETTE,
    typography: exports.BRAND_TYPOGRAPHY,
    radius: exports.BRAND_RADIUS,
    shadow: exports.BRAND_SHADOW,
    motion: exports.BRAND_MOTION,
    stage: exports.BRAND_STAGE,
    adaiPoses: exports.ADAI_POSE_META,
    daimaoeggPoses: exports.DAIMAOEGG_POSE_META,
    hostBadgeFaceCrop: exports.HOST_BADGE_FACE_CROP,
};
