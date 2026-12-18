#!/usr/bin/env node
/**
 * Full verification suite for @ymstar/brand:
 * 1. Zero runtime dependencies check
 * 2. TypeScript typecheck (`tsc --noEmit`)
 * 3. ESM + CJS dual-format smoke tests
 * 4. dist/tokens.css verification
 * 5. dist/manifest.json 100% coverage + zero orphans + Python PIL.Image.verify() on every image
 * 6. ymstar-brand-sync CLI real runs (--preset all, remotion, web, --dry-run, --clean) + temp cleanup
 */

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ASSETS_DIR = path.join(ROOT, "assets");
const DIST_DIR = path.join(ROOT, "dist");
const CLI_BIN = path.join(ROOT, "bin", "ymstar-brand-sync.mjs");

function step(name, fn) {
  process.stdout.write(`• ${name} ... `);
  fn();
  console.log("OK");
}

function runCmd(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: "utf8",
    ...opts,
  });
  if (res.status !== 0) {
    throw new Error(
      `Command failed: ${cmd} ${args.join(" ")}\nSTDOUT:\n${res.stdout}\nSTDERR:\n${res.stderr}`,
    );
  }
  return res.stdout;
}

function walkRelativeFiles(rootDir) {
  const results = [];
  function walk(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        results.push(path.relative(rootDir, full).split(path.sep).join("/"));
      }
    }
  }
  walk(rootDir);
  return results.sort();
}

function main() {
  // 1. Package metadata & zero runtime dependencies
  step("package.json zero-runtime-deps & exports", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
    assert.equal(pkg.name, "@ymstar/brand");
    assert.deepEqual(pkg.dependencies, {});
    assert.ok(pkg.exports["."]);
    assert.equal(pkg.exports["./tokens.css"], "./dist/tokens.css");
    assert.equal(pkg.exports["./manifest.json"], "./dist/manifest.json");
    assert.equal(pkg.exports["./assets/*"], "./assets/*");
    assert.equal(pkg.bin["ymstar-brand-sync"], "./bin/ymstar-brand-sync.mjs");
  });

  // 2. TypeScript check
  step("tsc --noEmit", () => {
    const tscBin = path.join(ROOT, "node_modules", ".bin", "tsc");
    assert.ok(fs.existsSync(tscBin), "node_modules/.bin/tsc not found");
    runCmd(tscBin, ["--noEmit"]);
  });

  // 3. ESM smoke test
  step("ESM import smoke test (node --input-type=module)", () => {
    const script = `
      import assert from "node:assert/strict";
      import * as brand from "./dist/index.mjs";
      assert.equal(brand.BRAND_TOKENS.identity.name, "阿呆不废话");
      assert.equal(brand.BRAND_COLORS.light.accent, "#0D7A6F");
      assert.equal(brand.BRAND_COLORS.dark.accent, "#2BB5A4");
      assert.equal(brand.FACE_CROP.daimaoegg["thumbs-up"].cx, 433);
      assert.equal(brand.FACE_CROP["adai-legacy"]["thumbs-up"].cx, 202);
      assert.equal(brand.pickCoverPose("震惊！AI 暴涨 10 倍"), "shocked");
      assert.equal(brand.pickCoverPose("手把手搭建工作流"), "point-screen");
      assert.equal(brand.shouldFlipCoverPose("point-screen"), true);
      assert.equal(brand.shouldFlipCoverPose("thumbs-up"), false);
      assert.equal(
        brand.resolveDaimaoeggPose("thumbs-up", "bust", { basePath: "/brand", format: "webp" }),
        "/brand/web/webp/mascots/daimaoegg/poses/thumbs-up-bust.webp"
      );
      assert.equal(
        brand.resolveDaimaoeggPose("thumbs-up", "bust", { basePath: "brand", layout: "remotion" }),
        "brand/mascot/daimaoegg/poses/thumbs-up-bust.png"
      );
      assert.equal(
        brand.resolveWordmark("corner-light", { baseUrl: "https://cdn.adai.dev/brand/", format: "webp" }),
        "https://cdn.adai.dev/brand/web/webp/wordmarks/adai-corner-light.webp"
      );
      const r = brand.createBrandResolver({ basePath: "/brand", format: "webp" });
      assert.equal(r.webIcon("og-daimaoegg-card"), "/brand/web/icons/og-daimaoegg-card.png");
      assert.equal(r.legacyAdaiAvatar("dark", { format: "png" }), "/brand/mascots/adai-legacy/adai-3d-avatar.png");
    `;
    runCmd(process.execPath, ["--input-type=module", "-e", script]);
  });

  // 4. CJS smoke test
  step("CJS require smoke test", () => {
    const script = `
      const assert = require("node:assert/strict");
      const brand = require("./dist/index.cjs");
      assert.equal(brand.BRAND_TOKENS.identity.slogan, "复杂的事，一句说清");
      assert.equal(brand.BRAND_COLOR_PALETTE.gold, "#F2C94C");
      assert.equal(brand.DAIMAOEGG_FACE_CROP["point-screen"].top, -15);
      assert.equal(brand.pickCoverPose("没有关键词的普通标题"), "arms-crossed");
      assert.equal(
        brand.resolveLegacyAdaiView("front", { basePath: "brand", layout: "remotion" }),
        "brand/mascot/adai-3d-front.png"
      );
    `;
    runCmd(process.execPath, ["-e", script]);
  });

  // 5. tokens.css check
  step("dist/tokens.css structure & variables", () => {
    const css = fs.readFileSync(path.join(DIST_DIR, "tokens.css"), "utf8");
    for (const token of [
      ":root",
      '[data-brand-theme="dark"]',
      "--brand-canvas: #F5F7F4",
      "--brand-accent: #0D7A6F",
      "--brand-gold: #F2C94C",
      "--brand-canvas: #0C1311",
      "--brand-accent: #2BB5A4",
      "--brand-text-display:",
      "--brand-ease-primary: cubic-bezier(0.16, 1, 0.3, 1)",
    ]) {
      assert.ok(css.includes(token), `Missing token in dist/tokens.css: ${token}`);
    }
  });

  // 6. manifest.json 100% coverage + PIL.Image.verify() on every single image
  step("manifest.json coverage + PIL.Image.verify() all assets", () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(DIST_DIR, "manifest.json"), "utf8"),
    );
    const diskFiles = walkRelativeFiles(ASSETS_DIR);
    const manifestPaths = manifest.assets.map((a) => a.path).sort();

    assert.deepEqual(
      manifestPaths,
      diskFiles,
      "manifest.json paths must match assets/ files 1:1 with zero orphans",
    );
    assert.equal(manifest.summary.totalAssets, diskFiles.length);
    assert.equal(manifest.summary.sourceAssets, 57);
    assert.equal(manifest.summary.webpAssets, 57);
    assert.equal(manifest.summary.webIcons, 7);
    assert.ok(
      manifest.summary.webpSavingsPercent >= 60,
      `Expected >=60% WebP savings, got ${manifest.summary.webpSavingsPercent}%`,
    );

    // Every source asset has a valid WebP mirror
    for (const item of manifest.assets) {
      if (item.path.startsWith("wordmarks/") || item.path.startsWith("mascots/")) {
        assert.ok(item.webpPath, `Missing webpPath for ${item.path}`);
        assert.ok(manifest.byPath[item.webpPath], `Broken webpPath ${item.webpPath}`);
      }
    }

    // Cross-verify every image with Python PIL.Image.verify() + load() + dimensions
    const pyCode = `
import json, os, sys
from PIL import Image

root = sys.argv[1]
manifest = json.load(open(os.path.join(root, "dist", "manifest.json"), "r", encoding="utf-8"))
assets_dir = os.path.join(root, "assets")

for entry in manifest["assets"]:
    full = os.path.join(assets_dir, entry["path"])
    # 1. verify()
    with Image.open(full) as im:
        im.verify()
    # 2. reopen & decode pixels + cross-check dimensions
    with Image.open(full) as im:
        im.load()
        assert im.width == entry["width"], f"width mismatch on {entry['path']}: {im.width} != {entry['width']}"
        assert im.height == entry["height"], f"height mismatch on {entry['path']}: {im.height} != {entry['height']}"
        if entry["path"] == "web/icons/favicon.ico":
            ico_sizes = sorted(im.info.get("sizes", set()))
            assert (16, 16) in ico_sizes and (32, 32) in ico_sizes and (48, 48) in ico_sizes, f"favicon.ico missing sizes: {ico_sizes}"
        if entry["path"] == "web/icons/og-daimaoegg-card.png":
            assert (im.width, im.height) == (1200, 630), f"OG card bad size: {im.size}"
        # Verify WebP mirror preserves alpha whenever source has any transparency
        if entry.get("webpPath"):
            has_transparency = False
            if im.mode in ("RGBA", "LA"):
                lo, _ = im.getchannel("A").getextrema()
                has_transparency = lo < 255
            webp_full = os.path.join(assets_dir, entry["webpPath"])
            with Image.open(webp_full) as wim:
                webp_has_alpha = wim.mode in ("RGBA", "LA")
                if has_transparency:
                    assert webp_has_alpha, f"Lost transparency on {entry['path']} -> {entry['webpPath']} ({wim.mode})"
        assert im.mode == entry["channels"] or entry["path"].endswith(".ico"), (
            f"channels mismatch on {entry['path']}: PIL={im.mode} vs manifest={entry['channels']}"
        )
print(f"PIL verified {len(manifest['assets'])} images")
`;
    execFileSync("python3", ["-c", pyCode, ROOT], { encoding: "utf8" });
  });

  // 7. ymstar-brand-sync CLI tests on temp dirs + cleanup
  step("ymstar-brand-sync CLI (--preset all|remotion|web, --dry-run, --clean)", () => {
    const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "ymstar-brand-verify-"));
    try {
      // dry-run should NOT create directory
      const dryOut = path.join(tmpBase, "dry-run-dir");
      const dryJson = JSON.parse(
        runCmd(process.execPath, [CLI_BIN, "--preset", "all", "--out", dryOut, "--dry-run", "--json"]),
      );
      assert.equal(dryJson.filesCount, 121);
      assert.equal(fs.existsSync(dryOut), false, "--dry-run must not write to disk");

      // --preset all
      const allOut = path.join(tmpBase, "all");
      runCmd(process.execPath, [CLI_BIN, "--preset", "all", "--out", allOut]);
      assert.equal(walkRelativeFiles(allOut).length, 121);

      // --preset remotion
      const remOut = path.join(tmpBase, "remotion");
      runCmd(process.execPath, [CLI_BIN, "--preset", "remotion", "--out", remOut]);
      const remFiles = walkRelativeFiles(remOut);
      assert.equal(remFiles.length, 57);
      for (const expected of [
        "adai-corner-light.png",
        "adai-corner-dark.png",
        "adai-brush-banner.png",
        "adai-3d-avatar.png",
        "adai-3d-avatar-mint.png",
        "mascot/adai-3d-front.png",
        "mascot/poses/thumbs-up-bust.png",
        "mascot/daimaoegg/daimaoegg-3d-front.png",
        "mascot/daimaoegg/daimaoegg-avatar-mint.png",
        "mascot/daimaoegg/poses/thumbs-up-bust.png",
      ]) {
        assert.ok(fs.existsSync(path.join(remOut, expected)), `Missing remotion file: ${expected}`);
      }

      // --preset web + --clean
      const webOut = path.join(tmpBase, "web");
      fs.mkdirSync(webOut, { recursive: true });
      fs.writeFileSync(path.join(webOut, "stale-file.txt"), "stale");
      const webJson = JSON.parse(
        runCmd(process.execPath, [CLI_BIN, "--preset", "web", "--out", webOut, "--clean", "--json"]),
      );
      const webFiles = walkRelativeFiles(webOut);
      assert.equal(webFiles.length, 19);
      assert.equal(fs.existsSync(path.join(webOut, "stale-file.txt")), false, "--clean must remove stale files");
      assert.ok(webJson.totalBytes < 1_500_000, `web preset should be <1.5MB, got ${webJson.totalBytes}`);
      assert.ok(fs.existsSync(path.join(webOut, "web/icons/favicon.ico")));
      assert.ok(fs.existsSync(path.join(webOut, "web/icons/og-daimaoegg-card.png")));
      assert.ok(fs.existsSync(path.join(webOut, "web/webp/mascots/daimaoegg/daimaoegg-avatar-mint.webp")));
    } finally {
      fs.rmSync(tmpBase, { recursive: true, force: true });
    }
  });

  console.log("\n[brand:verify] ALL CHECKS PASSED!");
}

main();
