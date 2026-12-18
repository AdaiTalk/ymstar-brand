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
export declare const BRAND_IDENTITY: {
    readonly name: "阿呆不废话";
    readonly handle: "@阿呆不废话";
    readonly slogan: "复杂的事，一句说清";
    readonly motto: "一句废话都不多";
    readonly siteDomain: "adai.dev";
    readonly siteLabel: "阿呆知识站 · 笔记 / Skill / 实战包免费领";
    readonly blogDomain: "ymstar.cn";
    readonly mascotPrimary: "daimaoegg";
    readonly mascotLegacy: "adai-legacy";
};
export declare const BRAND_COLORS: {
    readonly light: {
        readonly canvas: "#F5F7F4";
        readonly canvasMineral: "#F5F7F4";
        readonly surface: "#FFFFFF";
        readonly surfaceSubtle: "#EDF2EE";
        readonly surfaceInk: "#101A18";
        readonly ink: "#111A17";
        readonly inkBody: "#2F403A";
        readonly inkMuted: "#52635D";
        readonly inkFaint: "#74857F";
        readonly accent: "#0D7A6F";
        readonly accentHover: "#095E55";
        readonly accentSoft: "#E3F3F0";
        readonly onAccent: "#FFFFFF";
        readonly gold: "#F2C94C";
        readonly goldSoft: "rgba(242, 201, 76, 0.24)";
        readonly hairline: "rgba(17, 26, 23, 0.08)";
    };
    readonly dark: {
        readonly canvas: "#0C1311";
        readonly surface: "#131D1A";
        readonly surfaceElevated: "#1A2723";
        readonly windowBody: "#131D1A";
        readonly windowBar: "#0C1311";
        readonly ink: "#F3F7F5";
        readonly inkBody: "#D6E2DE";
        readonly inkMuted: "#8FA79F";
        readonly inkFaint: "#74857F";
        readonly accent: "#2BB5A4";
        readonly accentHover: "#39CBB9";
        readonly accentAlt: "#8FA79F";
        readonly accentSoft: "rgba(43, 181, 164, 0.14)";
        readonly onAccent: "#0C1311";
        readonly gold: "#F2C94C";
        readonly goldSoft: "rgba(242, 201, 76, 0.20)";
        readonly hairline: "rgba(116, 133, 127, 0.16)";
    };
    readonly semantic: {
        readonly strikeRed: "#C93B32";
        readonly strikeRedSoft: "#F8E3E1";
        readonly goodTeal: "#0D7A6F";
        readonly midAmber: "#B4690E";
    };
};
/** 扁平色板（与 ymstar-remotion 的 ADAI_TOKENS.color 键名 1:1 对齐，方便直接迁移） */
export declare const BRAND_COLOR_PALETTE: {
    readonly canvasLight: "#F5F7F4";
    readonly canvasMineral: "#F5F7F4";
    readonly surfaceLight: "#FFFFFF";
    readonly surfaceSubtle: "#EDF2EE";
    readonly surfaceInk: "#101A18";
    readonly ink: "#111A17";
    readonly inkBody: "#2F403A";
    readonly inkMuted: "#52635D";
    readonly inkFaint: "#74857F";
    readonly canvasDark: "#0C1311";
    readonly surfaceDark: "#131D1A";
    readonly surfaceDarkElevated: "#1A2723";
    readonly windowBody: "#131D1A";
    readonly windowBar: "#0C1311";
    readonly accentLight: "#0D7A6F";
    readonly accentLightHover: "#095E55";
    readonly accentLightSoft: "#E3F3F0";
    readonly gold: "#F2C94C";
    readonly goldSoft: "rgba(242, 201, 76, 0.24)";
    readonly accentDark: "#2BB5A4";
    readonly accentDarkAlt: "#8FA79F";
    readonly accentDarkSoft: "rgba(43, 181, 164, 0.14)";
    readonly strikeRed: "#C93B32";
    readonly strikeRedSoft: "#F8E3E1";
    readonly goodTeal: "#0D7A6F";
    readonly midAmber: "#B4690E";
    readonly hairlineLight: "rgba(17, 26, 23, 0.08)";
    readonly hairlineDark: "rgba(116, 133, 127, 0.16)";
};
export declare const BRAND_TYPOGRAPHY: {
    readonly families: {
        readonly sans: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif";
        readonly display: "\"Adai Serif\", \"Noto Serif SC\", \"Songti SC\", serif";
        readonly subtitle: "\"Adai Smiley\", \"Smiley Sans\", \"Noto Sans SC\", \"PingFang SC\", sans-serif";
        readonly mono: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, monospace";
    };
    readonly scale: {
        readonly xs: {
            readonly size: "0.75rem";
            readonly px: 12;
            readonly lineHeight: 1.45;
            readonly weight: 500;
            readonly letterSpacing: "0.01em";
        };
        readonly sm: {
            readonly size: "0.875rem";
            readonly px: 14;
            readonly lineHeight: 1.55;
            readonly weight: 500;
            readonly letterSpacing: "0em";
        };
        readonly base: {
            readonly size: "1rem";
            readonly px: 16;
            readonly lineHeight: 1.65;
            readonly weight: 400;
            readonly letterSpacing: "0em";
        };
        readonly lg: {
            readonly size: "1.125rem";
            readonly px: 18;
            readonly lineHeight: 1.55;
            readonly weight: 500;
            readonly letterSpacing: "-0.005em";
        };
        readonly xl: {
            readonly size: "1.375rem";
            readonly px: 22;
            readonly lineHeight: 1.38;
            readonly weight: 700;
            readonly letterSpacing: "-0.01em";
        };
        readonly "2xl": {
            readonly size: "1.75rem";
            readonly px: 28;
            readonly lineHeight: 1.28;
            readonly weight: 700;
            readonly letterSpacing: "-0.018em";
        };
        readonly "3xl": {
            readonly size: "2.25rem";
            readonly px: 36;
            readonly lineHeight: 1.2;
            readonly weight: 900;
            readonly letterSpacing: "-0.025em";
        };
        readonly "4xl": {
            readonly size: "3rem";
            readonly px: 48;
            readonly lineHeight: 1.12;
            readonly weight: 900;
            readonly letterSpacing: "-0.03em";
        };
        readonly display: {
            readonly size: "4rem";
            readonly px: 64;
            readonly lineHeight: 1.08;
            readonly weight: 900;
            readonly letterSpacing: "-0.03em";
        };
        readonly hero: {
            readonly size: "7.5rem";
            readonly px: 120;
            readonly lineHeight: 1.06;
            readonly weight: 900;
            readonly letterSpacing: "-0.03em";
        };
    };
};
export declare const BRAND_RADIUS: {
    readonly sm: 14;
    readonly card: 24;
    readonly panel: 32;
    readonly window: 34;
    readonly pill: 999;
};
export declare const BRAND_SHADOW: {
    readonly cardLight: "0 16px 44px rgba(16, 26, 24, 0.06), 0 2px 6px rgba(16, 26, 24, 0.03)";
    readonly cardFloating: "0 22px 54px rgba(16, 26, 24, 0.10), 0 4px 12px rgba(16, 26, 24, 0.04)";
    readonly capsule: "0 14px 32px rgba(16, 26, 24, 0.18)";
    readonly windowLight: "0 22px 54px rgba(16, 26, 24, 0.10)";
    readonly windowDark: "0 22px 54px rgba(16, 26, 24, 0.16)";
};
export declare const BRAND_MOTION: {
    readonly easing: {
        readonly primary: "cubic-bezier(0.16, 1, 0.3, 1)";
        readonly gallery: "cubic-bezier(0.22, 1, 0.36, 1)";
        readonly chapterWipe: "cubic-bezier(0.65, 0, 0.2, 1)";
        readonly exit: "cubic-bezier(0.55, 0, 1, 0.45)";
    };
    readonly bezier: {
        readonly primary: readonly [0.16, 1, 0.3, 1];
        readonly gallery: readonly [0.22, 1, 0.36, 1];
        readonly chapterWipe: readonly [0.65, 0, 0.2, 1];
        readonly exit: readonly [0.55, 0, 1, 0.45];
    };
    readonly durationMs: {
        readonly fast: 180;
        readonly base: 320;
        readonly settle: 520;
        readonly impact: 480;
        readonly camera: 600;
    };
    readonly staggerSec: 0.06;
};
export declare const BRAND_STAGE: {
    readonly landscape: {
        readonly width: 1920;
        readonly height: 1080;
        readonly cornerBrand: {
            readonly left: 1534;
            readonly top: 30;
            readonly width: 344;
            readonly height: 116;
        };
        readonly mainWindow: {
            readonly x: 60;
            readonly y: 34;
            readonly w: 1800;
            readonly h: 1012;
        };
        readonly subtitleBottom: 26;
        readonly safeBottomY: 910;
    };
    readonly portrait: {
        readonly width: 1080;
        readonly height: 1920;
        readonly cornerBrand: {
            readonly left: 736;
            readonly top: 58;
            readonly width: 298;
            readonly height: 102;
        };
        readonly mainWindow: {
            readonly x: 48;
            readonly y: 240;
            readonly w: 984;
            readonly h: 1320;
        };
        readonly subtitleBottom: 168;
        readonly safeBottomY: 1640;
    };
};
/** 10 套标准情绪 Pose 键名（新版呆毛蛋与旧版 3D 人形阿呆 1:1 语义对齐） */
export declare const MASCOT_POSES: readonly ["arms-crossed", "point-screen", "shrug", "thinking", "thumbs-up", "hands-in-pockets", "heart", "wave", "shocked", "scratch-head"];
export type MascotPose = (typeof MASCOT_POSES)[number];
export type MascotCharacter = "daimaoegg" | "adai-legacy";
/** 兼容旧版 ymstar-remotion 角色入参别名（"adai" 等价于 "adai-legacy"） */
export type MascotCharacterInput = MascotCharacter | "adai";
export type BrandVisualMode = "daylight" | "intelligence";
export interface MascotPoseMeta {
    readonly key: MascotPose;
    readonly labelZh: string;
    readonly summary: string;
    readonly facing: "front" | "right";
    /** 封面站在右侧时是否需要水平镜像翻转以朝向左侧标题/窗口 */
    readonly flipOnRightCover: boolean;
    /** 封面自动匹配优先级（1 最高，10 为兜底前最后规则） */
    readonly coverPriority: number;
    /** 封面文案自动触发关键词（源自 CoverKit COVER_POSE_RULES） */
    readonly coverKeywords: readonly string[];
    /** 是否忽略大小写匹配英文关键词 */
    readonly caseInsensitive?: boolean;
}
export declare const MASCOT_POSE_META: Record<MascotPose, MascotPoseMeta>;
/**
 * 按封面标题与副文案自动挑选最契合的情绪 Pose。
 * 优先匹配标题，再回退到标题 + 副文案，都未命中时兜底返回 `"arms-crossed"`。
 */
export declare const pickCoverPose: (title: string, rest?: string) => MascotPose;
/** 封面右侧锚点是否应水平翻转该 Pose（当前仅 point-screen 朝右，需翻转指向左侧标题/窗口） */
export declare const shouldFlipCoverPose: (pose: MascotPose) => boolean;
/** 圆形主讲头像的头部裁切坐标系基准高度（全身 Pose 统一高 1080px） */
export declare const FACE_CROP_SOURCE_HEIGHT = 1080;
export interface FaceCropBox {
    /** 头部水平中心 X（像素，基于 H=1080 全身图） */
    readonly cx: number;
    /** 头顶基准 Y（像素，基于 H=1080 全身图；允许小负值以保留呆毛尖余量） */
    readonly top: number;
    /** 正方形裁切边长（像素） */
    readonly size: number;
}
/** 新版「呆毛蛋」10 套 Pose 实测眼镜中心锁定裁切坐标（切换 Pose 零跳动） */
export declare const DAIMAOEGG_FACE_CROP: Record<MascotPose, FaceCropBox>;
/** 旧版 3D 人形阿呆 10 套 Pose 实测头部裁切坐标 */
export declare const LEGACY_ADAI_FACE_CROP: Record<MascotPose, FaceCropBox>;
/** 双角色圆形主讲头像裁切坐标表 */
export declare const FACE_CROP: {
    readonly sourceHeight: 1080;
    readonly daimaoegg: Record<"arms-crossed" | "point-screen" | "shrug" | "thinking" | "thumbs-up" | "hands-in-pockets" | "heart" | "wave" | "shocked" | "scratch-head", FaceCropBox>;
    readonly "adai-legacy": Record<"arms-crossed" | "point-screen" | "shrug" | "thinking" | "thumbs-up" | "hands-in-pockets" | "heart" | "wave" | "shocked" | "scratch-head", FaceCropBox>;
    /** 兼容别名 */
    readonly adai: Record<"arms-crossed" | "point-screen" | "shrug" | "thinking" | "thumbs-up" | "hands-in-pockets" | "heart" | "wave" | "shocked" | "scratch-head", FaceCropBox>;
};
export declare const getFaceCrop: (character: MascotCharacterInput, pose: MascotPose) => FaceCropBox;
/** 浅/深承载面自适应主强调色 */
export declare const accentOn: (darkCarrier: boolean) => string;
/** 浅/深承载面自适应主字色 */
export declare const inkOn: (darkCarrier: boolean) => string;
/** 浅/深承载面自适应次级字色 */
export declare const mutedOn: (darkCarrier: boolean) => string;
export declare const BRAND_TOKENS: {
    readonly identity: {
        readonly name: "阿呆不废话";
        readonly handle: "@阿呆不废话";
        readonly slogan: "复杂的事，一句说清";
        readonly motto: "一句废话都不多";
        readonly siteDomain: "adai.dev";
        readonly siteLabel: "阿呆知识站 · 笔记 / Skill / 实战包免费领";
        readonly blogDomain: "ymstar.cn";
        readonly mascotPrimary: "daimaoegg";
        readonly mascotLegacy: "adai-legacy";
    };
    readonly colors: {
        readonly light: {
            readonly canvas: "#F5F7F4";
            readonly canvasMineral: "#F5F7F4";
            readonly surface: "#FFFFFF";
            readonly surfaceSubtle: "#EDF2EE";
            readonly surfaceInk: "#101A18";
            readonly ink: "#111A17";
            readonly inkBody: "#2F403A";
            readonly inkMuted: "#52635D";
            readonly inkFaint: "#74857F";
            readonly accent: "#0D7A6F";
            readonly accentHover: "#095E55";
            readonly accentSoft: "#E3F3F0";
            readonly onAccent: "#FFFFFF";
            readonly gold: "#F2C94C";
            readonly goldSoft: "rgba(242, 201, 76, 0.24)";
            readonly hairline: "rgba(17, 26, 23, 0.08)";
        };
        readonly dark: {
            readonly canvas: "#0C1311";
            readonly surface: "#131D1A";
            readonly surfaceElevated: "#1A2723";
            readonly windowBody: "#131D1A";
            readonly windowBar: "#0C1311";
            readonly ink: "#F3F7F5";
            readonly inkBody: "#D6E2DE";
            readonly inkMuted: "#8FA79F";
            readonly inkFaint: "#74857F";
            readonly accent: "#2BB5A4";
            readonly accentHover: "#39CBB9";
            readonly accentAlt: "#8FA79F";
            readonly accentSoft: "rgba(43, 181, 164, 0.14)";
            readonly onAccent: "#0C1311";
            readonly gold: "#F2C94C";
            readonly goldSoft: "rgba(242, 201, 76, 0.20)";
            readonly hairline: "rgba(116, 133, 127, 0.16)";
        };
        readonly semantic: {
            readonly strikeRed: "#C93B32";
            readonly strikeRedSoft: "#F8E3E1";
            readonly goodTeal: "#0D7A6F";
            readonly midAmber: "#B4690E";
        };
    };
    readonly color: {
        readonly canvasLight: "#F5F7F4";
        readonly canvasMineral: "#F5F7F4";
        readonly surfaceLight: "#FFFFFF";
        readonly surfaceSubtle: "#EDF2EE";
        readonly surfaceInk: "#101A18";
        readonly ink: "#111A17";
        readonly inkBody: "#2F403A";
        readonly inkMuted: "#52635D";
        readonly inkFaint: "#74857F";
        readonly canvasDark: "#0C1311";
        readonly surfaceDark: "#131D1A";
        readonly surfaceDarkElevated: "#1A2723";
        readonly windowBody: "#131D1A";
        readonly windowBar: "#0C1311";
        readonly accentLight: "#0D7A6F";
        readonly accentLightHover: "#095E55";
        readonly accentLightSoft: "#E3F3F0";
        readonly gold: "#F2C94C";
        readonly goldSoft: "rgba(242, 201, 76, 0.24)";
        readonly accentDark: "#2BB5A4";
        readonly accentDarkAlt: "#8FA79F";
        readonly accentDarkSoft: "rgba(43, 181, 164, 0.14)";
        readonly strikeRed: "#C93B32";
        readonly strikeRedSoft: "#F8E3E1";
        readonly goodTeal: "#0D7A6F";
        readonly midAmber: "#B4690E";
        readonly hairlineLight: "rgba(17, 26, 23, 0.08)";
        readonly hairlineDark: "rgba(116, 133, 127, 0.16)";
    };
    readonly typography: {
        readonly families: {
            readonly sans: "\"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif";
            readonly display: "\"Adai Serif\", \"Noto Serif SC\", \"Songti SC\", serif";
            readonly subtitle: "\"Adai Smiley\", \"Smiley Sans\", \"Noto Sans SC\", \"PingFang SC\", sans-serif";
            readonly mono: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, monospace";
        };
        readonly scale: {
            readonly xs: {
                readonly size: "0.75rem";
                readonly px: 12;
                readonly lineHeight: 1.45;
                readonly weight: 500;
                readonly letterSpacing: "0.01em";
            };
            readonly sm: {
                readonly size: "0.875rem";
                readonly px: 14;
                readonly lineHeight: 1.55;
                readonly weight: 500;
                readonly letterSpacing: "0em";
            };
            readonly base: {
                readonly size: "1rem";
                readonly px: 16;
                readonly lineHeight: 1.65;
                readonly weight: 400;
                readonly letterSpacing: "0em";
            };
            readonly lg: {
                readonly size: "1.125rem";
                readonly px: 18;
                readonly lineHeight: 1.55;
                readonly weight: 500;
                readonly letterSpacing: "-0.005em";
            };
            readonly xl: {
                readonly size: "1.375rem";
                readonly px: 22;
                readonly lineHeight: 1.38;
                readonly weight: 700;
                readonly letterSpacing: "-0.01em";
            };
            readonly "2xl": {
                readonly size: "1.75rem";
                readonly px: 28;
                readonly lineHeight: 1.28;
                readonly weight: 700;
                readonly letterSpacing: "-0.018em";
            };
            readonly "3xl": {
                readonly size: "2.25rem";
                readonly px: 36;
                readonly lineHeight: 1.2;
                readonly weight: 900;
                readonly letterSpacing: "-0.025em";
            };
            readonly "4xl": {
                readonly size: "3rem";
                readonly px: 48;
                readonly lineHeight: 1.12;
                readonly weight: 900;
                readonly letterSpacing: "-0.03em";
            };
            readonly display: {
                readonly size: "4rem";
                readonly px: 64;
                readonly lineHeight: 1.08;
                readonly weight: 900;
                readonly letterSpacing: "-0.03em";
            };
            readonly hero: {
                readonly size: "7.5rem";
                readonly px: 120;
                readonly lineHeight: 1.06;
                readonly weight: 900;
                readonly letterSpacing: "-0.03em";
            };
        };
    };
    readonly radius: {
        readonly sm: 14;
        readonly card: 24;
        readonly panel: 32;
        readonly window: 34;
        readonly pill: 999;
    };
    readonly shadow: {
        readonly cardLight: "0 16px 44px rgba(16, 26, 24, 0.06), 0 2px 6px rgba(16, 26, 24, 0.03)";
        readonly cardFloating: "0 22px 54px rgba(16, 26, 24, 0.10), 0 4px 12px rgba(16, 26, 24, 0.04)";
        readonly capsule: "0 14px 32px rgba(16, 26, 24, 0.18)";
        readonly windowLight: "0 22px 54px rgba(16, 26, 24, 0.10)";
        readonly windowDark: "0 22px 54px rgba(16, 26, 24, 0.16)";
    };
    readonly motion: {
        readonly easing: {
            readonly primary: "cubic-bezier(0.16, 1, 0.3, 1)";
            readonly gallery: "cubic-bezier(0.22, 1, 0.36, 1)";
            readonly chapterWipe: "cubic-bezier(0.65, 0, 0.2, 1)";
            readonly exit: "cubic-bezier(0.55, 0, 1, 0.45)";
        };
        readonly bezier: {
            readonly primary: readonly [0.16, 1, 0.3, 1];
            readonly gallery: readonly [0.22, 1, 0.36, 1];
            readonly chapterWipe: readonly [0.65, 0, 0.2, 1];
            readonly exit: readonly [0.55, 0, 1, 0.45];
        };
        readonly durationMs: {
            readonly fast: 180;
            readonly base: 320;
            readonly settle: 520;
            readonly impact: 480;
            readonly camera: 600;
        };
        readonly staggerSec: 0.06;
    };
    readonly stage: {
        readonly landscape: {
            readonly width: 1920;
            readonly height: 1080;
            readonly cornerBrand: {
                readonly left: 1534;
                readonly top: 30;
                readonly width: 344;
                readonly height: 116;
            };
            readonly mainWindow: {
                readonly x: 60;
                readonly y: 34;
                readonly w: 1800;
                readonly h: 1012;
            };
            readonly subtitleBottom: 26;
            readonly safeBottomY: 910;
        };
        readonly portrait: {
            readonly width: 1080;
            readonly height: 1920;
            readonly cornerBrand: {
                readonly left: 736;
                readonly top: 58;
                readonly width: 298;
                readonly height: 102;
            };
            readonly mainWindow: {
                readonly x: 48;
                readonly y: 240;
                readonly w: 984;
                readonly h: 1320;
            };
            readonly subtitleBottom: 168;
            readonly safeBottomY: 1640;
        };
    };
    readonly poses: Record<"arms-crossed" | "point-screen" | "shrug" | "thinking" | "thumbs-up" | "hands-in-pockets" | "heart" | "wave" | "shocked" | "scratch-head", MascotPoseMeta>;
    readonly faceCrop: {
        readonly sourceHeight: 1080;
        readonly daimaoegg: Record<"arms-crossed" | "point-screen" | "shrug" | "thinking" | "thumbs-up" | "hands-in-pockets" | "heart" | "wave" | "shocked" | "scratch-head", FaceCropBox>;
        readonly "adai-legacy": Record<"arms-crossed" | "point-screen" | "shrug" | "thinking" | "thumbs-up" | "hands-in-pockets" | "heart" | "wave" | "shocked" | "scratch-head", FaceCropBox>;
        /** 兼容别名 */
        readonly adai: Record<"arms-crossed" | "point-screen" | "shrug" | "thinking" | "thumbs-up" | "hands-in-pockets" | "heart" | "wave" | "shocked" | "scratch-head", FaceCropBox>;
    };
};
