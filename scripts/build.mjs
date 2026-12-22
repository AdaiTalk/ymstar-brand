#!/usr/bin/env node
/**
 * Build script for @ymstar/brand:
 * 1. Compiles src/*.ts -> dist/*.mjs (ESM), dist/*.cjs (CJS), dist/*.d.ts (types)
 * 2. Generates dist/tokens.css from BRAND_TOKENS (:root light + [data-brand-theme="dark"])
 * 3. Generates dist/manifest.json covering 100% of assets/ with dimensions, channels, bytes, sha256 & PNG<->WebP links
 */

import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const DIST_DIR = path.join(ROOT, "dist");
const ASSETS_DIR = path.join(ROOT, "assets");
const IF_NEEDED = process.argv.includes("--if-needed");

const REQUIRED_DIST_FILES = [
  "index.mjs",
  "index.cjs",
  "index.d.ts",
  "tokens.css",
  "manifest.json",
];

async function loadTypeScript() {
  try {
    const mod = await import("typescript");
    return mod.default ?? mod;
  } catch {
    return null;
  }
}

function hasAllDistFiles() {
  return REQUIRED_DIST_FILES.every((file) =>
    fs.existsSync(path.join(DIST_DIR, file)),
  );
}

function readImageMetadata(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const sha256 = createHash("sha256").update(buf).digest("hex");
  const bytes = buf.length;

  if (ext === ".png") {
    if (buf.length < 26 || buf.readUInt32BE(0) !== 0x89504e47) {
      throw new Error(`Invalid PNG signature: ${filePath}`);
    }
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    const colorType = buf[25];
    // Check tRNS chunk for indexed/RGB transparency
    let hasTrns = false;
    let offset = 8;
    while (offset + 8 <= buf.length) {
      const len = buf.readUInt32BE(offset);
      const type = buf.subarray(offset + 4, offset + 8).toString("ascii");
      if (type === "tRNS") {
        hasTrns = true;
        break;
      }
      if (type === "IEND") break;
      offset += 12 + len;
    }
    const modeMap = {
      0: hasTrns ? "LA" : "L",
      2: hasTrns ? "RGBA" : "RGB",
      3: hasTrns ? "RGBA" : "P",
      4: "LA",
      6: "RGBA",
    };
    return { width, height, channels: modeMap[colorType] ?? "UNKNOWN", bytes, sha256 };
  }

  if (ext === ".jpg" || ext === ".jpeg") {
    if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
      throw new Error(`Invalid JPEG signature: ${filePath}`);
    }
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      while (offset < buf.length && buf[offset] === 0xff) offset += 1;
      const marker = buf[offset];
      offset += 1;
      if (marker === 0xd8 || marker === 0xd9) continue;
      const segLen = buf.readUInt16BE(offset);
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        const height = buf.readUInt16BE(offset + 3);
        const width = buf.readUInt16BE(offset + 5);
        const comps = buf[offset + 7];
        const channels = comps === 1 ? "L" : comps === 4 ? "CMYK" : "RGB";
        return { width, height, channels, bytes, sha256 };
      }
      offset += segLen;
    }
    throw new Error(`Could not find JPEG SOF marker: ${filePath}`);
  }

  if (ext === ".webp") {
    if (
      buf.length < 30 ||
      buf.subarray(0, 4).toString("ascii") !== "RIFF" ||
      buf.subarray(8, 12).toString("ascii") !== "WEBP"
    ) {
      throw new Error(`Invalid WebP signature: ${filePath}`);
    }
    const chunk = buf.subarray(12, 16).toString("ascii");
    if (chunk === "VP8X") {
      const flags = buf[20];
      const hasAlpha = Boolean(flags & 0x10);
      const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
      const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
      return { width, height, channels: hasAlpha ? "RGBA" : "RGB", bytes, sha256 };
    }
    if (chunk === "VP8 ") {
      // Lossy VP8 bitstream
      const width = buf.readUInt16LE(26) & 0x3fff;
      const height = buf.readUInt16LE(28) & 0x3fff;
      return { width, height, channels: "RGB", bytes, sha256 };
    }
    if (chunk === "VP8L") {
      const b0 = buf[21];
      const b1 = buf[22];
      const b2 = buf[23];
      const b3 = buf[24];
      const bits = (b0 | (b1 << 8) | (b2 << 16) | (b3 << 24)) >>> 0;
      const width = (bits & 0x3fff) + 1;
      const height = ((bits >>> 14) & 0x3fff) + 1;
      const hasAlpha = Boolean((bits >>> 28) & 0x1);
      return { width, height, channels: hasAlpha ? "RGBA" : "RGB", bytes, sha256 };
    }
    throw new Error(`Unsupported WebP chunk ${chunk}: ${filePath}`);
  }

  if (ext === ".ico") {
    if (buf.length < 6 || buf.readUInt16LE(0) !== 0 || buf.readUInt16LE(2) !== 1) {
      throw new Error(`Invalid ICO signature: ${filePath}`);
    }
    const count = buf.readUInt16LE(4);
    const sizes = [];
    let maxW = 0;
    let maxH = 0;
    for (let i = 0; i < count; i += 1) {
      const base = 6 + i * 16;
      const w = buf[base] === 0 ? 256 : buf[base];
      const h = buf[base + 1] === 0 ? 256 : buf[base + 1];
      sizes.push(`${w}x${h}`);
      if (w >= maxW) {
        maxW = w;
        maxH = h;
      }
    }
    return {
      width: maxW,
      height: maxH,
      channels: "RGBA",
      bytes,
      sha256,
      sizes: sizes.sort((a, b) => parseInt(a, 10) - parseInt(b, 10)),
    };
  }

  throw new Error(`Unsupported asset extension: ${filePath}`);
}

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results.sort();
}

function classifyAsset(relPath) {
  if (relPath.startsWith("wordmarks/")) return "wordmark";
  if (relPath.startsWith("mascots/adai/poses/")) return "adai-pose";
  if (relPath.startsWith("mascots/adai/")) return "adai";
  if (relPath.startsWith("mascots/daimaoegg/poses/")) return "daimaoegg-pose";
  if (relPath.startsWith("mascots/daimaoegg/")) return "daimaoegg";
  if (relPath.startsWith("web/icons/")) return "web-icon";
  if (relPath.startsWith("web/webp/")) return "web-webp";
  return "other";
}

function compileTypeScript(ts) {
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const srcFiles = fs
    .readdirSync(SRC_DIR)
    .filter((f) => f.endsWith(".ts"))
    .sort()
    .map((f) => path.join(SRC_DIR, f));

  // 1. Emit .d.ts via full type-checked program
  const program = ts.createProgram(srcFiles, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    strict: true,
    noUncheckedIndexedAccess: true,
    declaration: true,
    emitDeclarationOnly: true,
    skipLibCheck: true,
    verbatimModuleSyntax: true,
    rootDir: SRC_DIR,
    outDir: DIST_DIR,
  });

  const emitResult = program.emit();
  const diagnostics = ts
    .getPreEmitDiagnostics(program)
    .concat(emitResult.diagnostics);

  if (diagnostics.length > 0) {
    const formatted = ts.formatDiagnosticsWithColorAndContext(diagnostics, {
      getCurrentDirectory: () => ROOT,
      getCanonicalFileName: (f) => f,
      getNewLine: () => "\n",
    });
    console.error(formatted);
    process.exit(1);
  }

  // 2. Transpile ESM (.mjs) and CJS (.cjs)
  for (const file of srcFiles) {
    const source = fs.readFileSync(file, "utf8");
    const baseName = path.basename(file, ".ts");

    const esm = ts.transpileModule(source, {
      fileName: file,
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ES2022,
        verbatimModuleSyntax: true,
        newLine: ts.NewLineKind.LineFeed,
      },
    });
    const esmCode = esm.outputText.replace(
      /(from\s+["'])(\.\/[^"']+)\.js(["'])/g,
      "$1$2.mjs$3",
    );
    fs.writeFileSync(path.join(DIST_DIR, `${baseName}.mjs`), esmCode, "utf8");

    const cjs = ts.transpileModule(source, {
      fileName: file,
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
        esModuleInterop: true,
        newLine: ts.NewLineKind.LineFeed,
      },
    });
    const cjsCode = cjs.outputText.replace(
      /(require\(\s*["'])(\.\/[^"']+)\.js(["']\s*\))/g,
      "$1$2.cjs$3",
    );
    fs.writeFileSync(path.join(DIST_DIR, `${baseName}.cjs`), cjsCode, "utf8");
  }
}

function generateTokensCss(BRAND_TOKENS) {
  const { colors, typography, radius, shadow, motion } = BRAND_TOKENS;
  const light = colors.light;
  const dark = colors.dark;
  const sem = colors.semantic;

  const scaleLines = Object.entries(typography.scale)
    .flatMap(([key, val]) => [
      `  --brand-text-${key}: ${val.size};`,
      `  --brand-leading-${key}: ${val.lineHeight};`,
    ])
    .join("\n");

  const css = `/* ==========================================================================
   @ymstar/brand — 阿呆不废话 跨项目设计令牌 (自动生成，请勿手改)
   主轨（浅色）：纸与青玉 × 点睛金
   副轨（深色）：深海墨青 × 冰川薄荷翡 ([data-brand-theme="dark"])
   ========================================================================== */

:root,
[data-brand-theme="light"] {
  color-scheme: light;

  /* 画布与面层 */
  --brand-canvas: ${light.canvas};
  --brand-canvas-mineral: ${light.canvasMineral};
  --brand-surface: ${light.surface};
  --brand-surface-subtle: ${light.surfaceSubtle};
  --brand-surface-ink: ${light.surfaceInk};

  /* 墨色与文字层级 */
  --brand-ink: ${light.ink};
  --brand-ink-body: ${light.inkBody};
  --brand-ink-muted: ${light.inkMuted};
  --brand-ink-faint: ${light.inkFaint};

  /* 青玉主强调 × 点睛金 */
  --brand-accent: ${light.accent};
  --brand-accent-hover: ${light.accentHover};
  --brand-accent-soft: ${light.accentSoft};
  --brand-on-accent: ${light.onAccent};
  --brand-gold: ${light.gold};
  --brand-gold-soft: ${light.goldSoft};

  /* 语义状态色 */
  --brand-strike-red: ${sem.strikeRed};
  --brand-strike-red-soft: ${sem.strikeRedSoft};
  --brand-good-teal: ${sem.goodTeal};
  --brand-mid-amber: ${sem.midAmber};

  /* 边线与阴影 */
  --brand-hairline: ${light.hairline};
  --brand-shadow-card: ${shadow.cardLight};
  --brand-shadow-floating: ${shadow.cardFloating};
  --brand-shadow-capsule: ${shadow.capsule};
  --brand-shadow-window: ${shadow.windowLight};

  /* 双轨固定常量（用于深浅混排组件） */
  --brand-light-canvas: ${light.canvas};
  --brand-light-accent: ${light.accent};
  --brand-dark-canvas: ${dark.canvas};
  --brand-dark-surface: ${dark.surface};
  --brand-dark-accent: ${dark.accent};
  --brand-dark-accent-alt: ${dark.accentAlt};

  /* 字体家族 */
  --brand-font-sans: ${typography.families.sans};
  --brand-font-display: ${typography.families.display};
  --brand-font-subtitle: ${typography.families.subtitle};
  --brand-font-mono: ${typography.families.mono};

  /* 字阶与行高 */
${scaleLines}

  /* 圆角体系 */
  --brand-radius-sm: ${radius.sm}px;
  --brand-radius-card: ${radius.card}px;
  --brand-radius-panel: ${radius.panel}px;
  --brand-radius-window: ${radius.window}px;
  --brand-radius-pill: ${radius.pill}px;

  /* 动效缓动与节奏 */
  --brand-ease-primary: ${motion.easing.primary};
  --brand-ease-gallery: ${motion.easing.gallery};
  --brand-ease-wipe: ${motion.easing.chapterWipe};
  --brand-ease-exit: ${motion.easing.exit};
  --brand-duration-fast: ${motion.durationMs.fast}ms;
  --brand-duration-base: ${motion.durationMs.base}ms;
  --brand-duration-settle: ${motion.durationMs.settle}ms;
  --brand-duration-impact: ${motion.durationMs.impact}ms;
  --brand-duration-camera: ${motion.durationMs.camera}ms;
  --brand-duration-cinematic: ${motion.durationMs.cinematic}ms;
  --brand-duration-exit: ${motion.durationMs.exit}ms;
}

[data-brand-theme="dark"] {
  color-scheme: dark;

  --brand-canvas: ${dark.canvas};
  --brand-canvas-mineral: ${dark.canvas};
  --brand-surface: ${dark.surface};
  --brand-surface-subtle: ${dark.surfaceElevated};
  --brand-surface-ink: ${dark.windowBar};

  --brand-ink: ${dark.ink};
  --brand-ink-body: ${dark.inkBody};
  --brand-ink-muted: ${dark.inkMuted};
  --brand-ink-faint: ${dark.inkFaint};

  --brand-accent: ${dark.accent};
  --brand-accent-hover: ${dark.accentHover};
  --brand-accent-soft: ${dark.accentSoft};
  --brand-on-accent: ${dark.onAccent};
  --brand-gold: ${dark.gold};
  --brand-gold-soft: ${dark.goldSoft};

  --brand-hairline: ${dark.hairline};
  --brand-shadow-window: ${shadow.windowDark};
}
`;

  fs.writeFileSync(path.join(DIST_DIR, "tokens.css"), css, "utf8");
}

function generateManifest(pkg, toWebpRelativePath) {
  const files = walkFiles(ASSETS_DIR);
  const relSet = new Set(
    files.map((f) => path.relative(ASSETS_DIR, f).split(path.sep).join("/")),
  );

  const entries = [];
  let sourceAssets = 0;
  let webpAssets = 0;
  let webIcons = 0;
  let sourceBytes = 0;
  let webpBytes = 0;

  for (const fullPath of files) {
    const relPath = path.relative(ASSETS_DIR, fullPath).split(path.sep).join("/");
    const ext = path.extname(relPath).toLowerCase().slice(1);
    const meta = readImageMetadata(fullPath);
    const category = classifyAsset(relPath);

    let webpPath = null;
    let sourcePath = null;

    if (relPath.startsWith("wordmarks/") || relPath.startsWith("mascots/")) {
      sourceAssets += 1;
      sourceBytes += meta.bytes;
      const candidate = toWebpRelativePath(relPath);
      if (relSet.has(candidate)) {
        webpPath = candidate;
      }
    } else if (relPath.startsWith("web/webp/")) {
      webpAssets += 1;
      webpBytes += meta.bytes;
      const stripped = relPath.slice("web/webp/".length).replace(/\.webp$/, "");
      for (const candidateExt of [".png", ".jpg", ".jpeg"]) {
        if (relSet.has(`${stripped}${candidateExt}`)) {
          sourcePath = `${stripped}${candidateExt}`;
          break;
        }
      }
    } else if (relPath.startsWith("web/icons/")) {
      webIcons += 1;
    }

    const record = {
      path: relPath,
      category,
      format: ext,
      width: meta.width,
      height: meta.height,
      channels: meta.channels,
      bytes: meta.bytes,
      sha256: meta.sha256,
      ...(webpPath ? { webpPath } : {}),
      ...(sourcePath ? { sourcePath } : {}),
      ...(meta.sizes ? { sizes: meta.sizes } : {}),
    };
    entries.push(record);
  }

  const webpSavingsPercent =
    sourceBytes > 0
      ? Number(((1 - webpBytes / sourceBytes) * 100).toFixed(1))
      : 0;

  const byPath = Object.fromEntries(entries.map((item) => [item.path, item]));

  const manifest = {
    package: pkg.name,
    version: pkg.version,
    summary: {
      totalAssets: entries.length,
      sourceAssets,
      webpAssets,
      webIcons,
      sourceBytes,
      webpBytes,
      webpSavingsPercent,
    },
    assets: entries,
    byPath,
  };

  fs.writeFileSync(
    path.join(DIST_DIR, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8",
  );

  const previewDir = path.join(ROOT, "preview");
  fs.mkdirSync(previewDir, { recursive: true });
  fs.writeFileSync(
    path.join(previewDir, "manifest-data.js"),
    `// Auto-generated by scripts/build.mjs — enables zero-server file:// preview\nwindow.__YMSTAR_BRAND_MANIFEST__ = ${JSON.stringify(manifest)};\n`,
    "utf8",
  );

  return manifest;
}

async function main() {
  const ts = await loadTypeScript();
  if (!ts) {
    if (IF_NEEDED && hasAllDistFiles()) {
      console.log("[brand:build] typescript not installed; using prebuilt dist/.");
      return;
    }
    console.error("[brand:build] typescript is required to build. Run `pnpm install` first.");
    process.exit(1);
  }

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  compileTypeScript(ts);

  const built = await import(pathToFileURL(path.join(DIST_DIR, "index.mjs")).href);
  generateTokensCss(built.BRAND_TOKENS);
  const manifest = generateManifest(pkg, built.toWebpRelativePath);

  console.log(
    `[brand:build] OK — dist/{index.mjs,index.cjs,index.d.ts,tokens.css,manifest.json} ` +
      `(${manifest.summary.totalAssets} assets, WebP -${manifest.summary.webpSavingsPercent}%)`,
  );
}

main().catch((err) => {
  console.error("[brand:build] Failed:", err);
  process.exit(1);
});
