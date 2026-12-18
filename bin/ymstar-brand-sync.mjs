#!/usr/bin/env node
/**
 * ymstar-brand-sync — 零依赖品牌资产同步 CLI
 *
 * 用法：
 *   ymstar-brand-sync --out <dir> [--preset all|remotion|web|adai|daimaoegg]
 *                     [--format png|webp|both] [--clean] [--dry-run]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, "..");
const ASSETS_DIR = path.join(PKG_ROOT, "assets");
const PKG_JSON = JSON.parse(
  fs.readFileSync(path.join(PKG_ROOT, "package.json"), "utf8"),
);

const VALID_PRESETS = new Set(["all", "remotion", "web", "adai", "daimaoegg"]);
const VALID_FORMATS = new Set(["png", "webp", "both"]);

const DEFAULT_FORMAT_BY_PRESET = {
  all: "both",
  remotion: "png",
  web: "webp",
  adai: "both",
  daimaoegg: "both",
};

const HELP_TEXT = `
@ymstar/brand v${PKG_JSON.version} — ymstar-brand-sync

用法:
  ymstar-brand-sync --out <dir> [options]

选项:
  --out <dir>          目标输出目录（必填）
  --preset <name>      资产预设（默认: all）
                         all       全部品牌资产（主 IP 3D 阿呆 + 搭档 IP 呆毛蛋 + 字标 + WebP + icons）
                         remotion  Remotion public/brand/ 兼容目录结构（原图 PNG/JPG）
                         web       站点轻量包（icons + 字标 + 双方头像 + 呆毛蛋四视图与 peek WebP，~0.8MB）
                         adai      主 IP 3D 阿呆全套 + 字标 + 站点 icons
                         daimaoegg 搭档 IP 呆毛蛋全套（含 10 套纯圆手 Pose）+ 字标
  --format <fmt>       图片格式: png | webp | both
                         默认随 preset 自动选择（all/adai/daimaoegg=both, remotion=png, web=webp）
  --clean              同步前清空目标目录内已有文件
  --dry-run            仅预览将要同步的文件与体积，不写入磁盘
  --json               以 JSON 格式输出同步摘要
  -v, --version        打印版本号
  -h, --help           显示此帮助信息

示例:
  # Remotion 视频工程（直接兼容既有 public/brand/ 路径）
  npx ymstar-brand-sync --preset remotion --out public/brand

  # Next.js 知识站 / Astro 个人站（仅同步轻量 WebP + icons + 字标 + 头像）
  npx ymstar-brand-sync --preset web --out public/brand

  # 仅同步主 IP 3D 阿呆全套
  npx ymstar-brand-sync --preset adai --out ./adai-assets
`.trim();

function parseArgs(argv) {
  const opts = {
    out: null,
    preset: "all",
    format: null,
    clean: false,
    dryRun: false,
    json: false,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else if (arg === "-v" || arg === "--version") {
      opts.version = true;
    } else if (arg === "--clean") {
      opts.clean = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--json") {
      opts.json = true;
    } else if (arg === "--out" || arg.startsWith("--out=")) {
      opts.out = arg.includes("=") ? arg.slice("--out=".length) : argv[++i];
    } else if (arg === "--preset" || arg.startsWith("--preset=")) {
      opts.preset = arg.includes("=")
        ? arg.slice("--preset=".length)
        : argv[++i];
    } else if (arg === "--format" || arg.startsWith("--format=")) {
      opts.format = arg.includes("=")
        ? arg.slice("--format=".length)
        : argv[++i];
    } else {
      throw new Error(`未知参数: ${arg}`);
    }
  }

  if (!VALID_PRESETS.has(opts.preset)) {
    throw new Error(
      `无效的 --preset "${opts.preset}"，可选值: ${[...VALID_PRESETS].join(", ")}`,
    );
  }

  opts.format = opts.format ?? DEFAULT_FORMAT_BY_PRESET[opts.preset];
  if (!VALID_FORMATS.has(opts.format)) {
    throw new Error(
      `无效的 --format "${opts.format}"，可选值: ${[...VALID_FORMATS].join(", ")}`,
    );
  }

  return opts;
}

function walkRelativeFiles(rootDir) {
  const results = [];
  function walk(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        results.push(path.relative(rootDir, full).split(path.sep).join("/"));
      }
    }
  }
  walk(rootDir);
  return results.sort();
}

function toWebpRel(srcRel) {
  return `web/webp/${srcRel.replace(/\.(png|jpe?g)$/i, ".webp")}`;
}

function toRemotionRel(canonicalRel) {
  if (canonicalRel.startsWith("wordmarks/")) {
    return canonicalRel.slice("wordmarks/".length);
  }
  if (canonicalRel.startsWith("mascots/adai/adai-3d-avatar")) {
    return canonicalRel.slice("mascots/adai/".length);
  }
  if (canonicalRel.startsWith("mascots/adai/")) {
    return `mascot/${canonicalRel.slice("mascots/adai/".length)}`;
  }
  if (canonicalRel.startsWith("mascots/daimaoegg/")) {
    return `mascot/daimaoegg/${canonicalRel.slice("mascots/daimaoegg/".length)}`;
  }
  return canonicalRel;
}

function isWebLightweightSource(rel) {
  if (rel.startsWith("wordmarks/")) return true;
  if (
    rel.startsWith("mascots/adai/adai-3d-avatar") ||
    rel === "mascots/adai/poses/thumbs-up-bust.png"
  ) {
    return true;
  }
  if (
    rel.startsWith("mascots/daimaoegg/daimaoegg-avatar-") ||
    rel.startsWith("mascots/daimaoegg/daimaoegg-3d-") ||
    rel === "mascots/daimaoegg/poses/peek-bust.png"
  ) {
    return true;
  }
  return false;
}

function buildPlan({ preset, format }) {
  const allFiles = walkRelativeFiles(ASSETS_DIR);
  const allSet = new Set(allFiles);
  const sourceFiles = allFiles.filter(
    (f) => f.startsWith("wordmarks/") || f.startsWith("mascots/"),
  );
  const iconFiles = allFiles.filter((f) => f.startsWith("web/icons/"));

  const plan = [];
  const seenDest = new Set();

  const addCopy = (srcRel, destRel = srcRel) => {
    if (!allSet.has(srcRel) || seenDest.has(destRel)) return;
    seenDest.add(destRel);
    const fullSrc = path.join(ASSETS_DIR, srcRel);
    const bytes = fs.statSync(fullSrc).size;
    plan.push({ srcRel, destRel, fullSrc, bytes });
  };

  if (preset === "remotion") {
    for (const srcRel of sourceFiles) {
      if (format === "png" || format === "both") {
        addCopy(srcRel, toRemotionRel(srcRel));
      }
      if (format === "webp" || format === "both") {
        const webpRel = toWebpRel(srcRel);
        addCopy(webpRel, toRemotionRel(srcRel).replace(/\.(png|jpe?g)$/i, ".webp"));
      }
    }
    return plan;
  }

  let selectedSources = [];
  let includeIcons = false;

  if (preset === "all") {
    selectedSources = sourceFiles;
    includeIcons = true;
  } else if (preset === "web") {
    selectedSources = sourceFiles.filter(isWebLightweightSource);
    includeIcons = true;
  } else if (preset === "adai") {
    selectedSources = sourceFiles.filter(
      (f) => f.startsWith("wordmarks/") || f.startsWith("mascots/adai/"),
    );
    includeIcons = true;
  } else if (preset === "daimaoegg") {
    selectedSources = sourceFiles.filter(
      (f) => f.startsWith("wordmarks/") || f.startsWith("mascots/daimaoegg/"),
    );
    includeIcons = false;
  }

  for (const srcRel of selectedSources) {
    if (format === "png" || format === "both") {
      addCopy(srcRel, srcRel);
    }
    if (format === "webp" || format === "both") {
      const webpRel = toWebpRel(srcRel);
      addCopy(webpRel, webpRel);
    }
  }

  if (includeIcons) {
    for (const iconRel of iconFiles) {
      addCopy(iconRel, iconRel);
    }
  }

  return plan;
}

function assertSafeCleanTarget(targetDir) {
  const resolved = path.resolve(targetDir);
  const home = path.resolve(os.homedir());
  const cwd = path.resolve(process.cwd());
  const root = path.parse(resolved).root;
  if (
    resolved === root ||
    resolved === home ||
    resolved === cwd ||
    resolved === PKG_ROOT
  ) {
    throw new Error(
      `安全拦截：拒绝 --clean 清空危险目录 "${resolved}"，请指定独立的子目录（如 public/brand）。`,
    );
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`[ymstar-brand-sync] ${err.message}`);
    console.error("运行 `ymstar-brand-sync --help` 查看用法。");
    process.exit(1);
  }

  if (opts.help) {
    console.log(HELP_TEXT);
    return;
  }
  if (opts.version) {
    console.log(PKG_JSON.version);
    return;
  }
  if (!opts.out) {
    console.error("[ymstar-brand-sync] 缺少必填参数 --out <dir>");
    console.error("运行 `ymstar-brand-sync --help` 查看用法。");
    process.exit(1);
  }

  const outDir = path.resolve(opts.out);
  const plan = buildPlan(opts);
  const totalBytes = plan.reduce((acc, item) => acc + item.bytes, 0);

  if (opts.clean) {
    assertSafeCleanTarget(outDir);
    if (!opts.dryRun && fs.existsSync(outDir)) {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
  }

  if (!opts.dryRun) {
    fs.mkdirSync(outDir, { recursive: true });
    for (const item of plan) {
      const destPath = path.join(outDir, item.destRel);
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(item.fullSrc, destPath);
    }
  }

  const summary = {
    preset: opts.preset,
    format: opts.format,
    outDir,
    clean: opts.clean,
    dryRun: opts.dryRun,
    filesCount: plan.length,
    totalBytes,
    files: plan.map((p) => p.destRel),
  };

  if (opts.json) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  const modeTag = opts.dryRun ? "DRY-RUN" : "SYNCED";
  console.log(
    `[ymstar-brand-sync] ${modeTag} | preset=${opts.preset} format=${opts.format} ` +
      `| ${plan.length} files (${formatBytes(totalBytes)}) -> ${outDir}`,
  );
  if (opts.clean) {
    console.log(
      `[ymstar-brand-sync] ${opts.dryRun ? "Would clean" : "Cleaned"} target directory before sync.`,
    );
  }
  if (opts.dryRun) {
    for (const item of plan.slice(0, 12)) {
      console.log(`  + ${item.destRel} (${formatBytes(item.bytes)})`);
    }
    if (plan.length > 12) {
      console.log(`  ... and ${plan.length - 12} more files`);
    }
  }
}

main();
