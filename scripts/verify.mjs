#!/usr/bin/env node
/**
 * Full verification suite for @ymstar/brand:
 * 1. Zero runtime dependencies & package exports check
 * 2. TypeScript typecheck (`tsc --noEmit`)
 * 3. ESM + CJS dual-format smoke tests (Dual-IP roles, split pose meta, Adai-only host badge crop)
 * 4. dist/tokens.css verification
 * 5. dist/manifest.json 100% coverage + zero orphans + Python PIL.Image.verify() on every image
 * 6. ymstar-brand-sync CLI real runs (--preset all|remotion|web|adai|daimaoegg, --dry-run, --clean) + temp cleanup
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
      assert.equal(brand.BRAND_TOKENS.identity.siteDomain, "knowledge.ymstar.cn");
      assert.equal(brand.BRAND_IP_ROLES.adai.role, "primary");
      assert.equal(brand.BRAND_IP_ROLES.adai.hasHostBadge, true);
      assert.equal(brand.BRAND_IP_ROLES.daimaoegg.role, "partner");
      assert.equal(brand.BRAND_IP_ROLES.daimaoegg.hasHostBadge, false);
      assert.equal("DAIMAOEGG_FACE_CROP" in brand, false, "DAIMAOEGG_FACE_CROP must be removed");
      assert.equal(brand.HOST_BADGE_FACE_CROP.character, "adai");
      assert.equal(brand.ADAI_FACE_CROP["thumbs-up"].cx, 202);
      assert.equal(brand.ADAI_FACE_CROP["point-screen"].top, 49);
      assert.equal(brand.ADAI_POSES.length, 10);
      assert.equal(brand.DAIMAOEGG_POSES.length, 10);
      assert.equal(brand.DAIMAOEGG_POSE_META.peek.labelZh, "探头观察");
      assert.equal(brand.DAIMAOEGG_POSE_META.guide.flipOnRightStage, true);
      assert.equal(brand.pickCoverPose("震惊！AI 暴涨 10 倍"), "shocked");
      assert.equal(brand.pickCoverPose("手把手搭建工作流"), "point-screen");
      assert.equal(brand.shouldFlipCoverPose("point-screen"), true);
      assert.equal(brand.shouldFlipCoverPose("thumbs-up"), false);
      assert.equal(
        brand.resolveAdaiPose("thumbs-up", "bust", { basePath: "/brand", format: "webp" }),
        "/brand/web/webp/mascots/adai/poses/thumbs-up-bust.webp"
      );
      assert.equal(
        brand.resolveAdaiPose("thumbs-up", "bust", { basePath: "brand", layout: "remotion" }),
        "brand/mascot/poses/thumbs-up-bust.png"
      );
      assert.equal(
        brand.resolveDaimaoeggPose("peek", "bust", { basePath: "/brand", format: "webp" }),
        "/brand/web/webp/mascots/daimaoegg/poses/peek-bust.webp"
      );
      assert.equal(
        brand.resolveDaimaoeggPose("guide", "full", { basePath: "brand", layout: "remotion" }),
        "brand/mascot/daimaoegg/poses/guide.png"
      );
      assert.equal(
        brand.resolveWordmark("corner-light", { baseUrl: "https://cdn.ymstar.cn/brand/", format: "webp" }),
        "https://cdn.ymstar.cn/brand/web/webp/wordmarks/adai-corner-light.webp"
      );
      const r = brand.createBrandResolver({ basePath: "/brand", format: "webp" });
      assert.equal(r.webIcon("og-brand-card"), "/brand/web/icons/og-brand-card.png");
      assert.equal(r.adaiAvatar("mint", { format: "png" }), "/brand/mascots/adai/adai-3d-avatar-mint.png");
      assert.equal(brand.BRAND_MOTION.durationMs.camera, 850);
      assert.equal(brand.BRAND_MOTION.durationMs.cinematic, 1300);
      assert.equal(brand.BRAND_MOTION.durationMs.exit, 360);
      assert.equal(brand.BRAND_MOTION.tempoSec.camera, 0.85);
      assert.equal(brand.BRAND_MOTION.tempoSec.cinematic, 1.3);
      assert.equal(brand.BRAND_MOTION.curves.backOutDefault, 1.3);
      assert.equal(brand.BRAND_MOTION.curves.backOutMax, 1.5);
      assert.equal(brand.BRAND_MOTION.staggerCharSec, 0.04);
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
      assert.equal(brand.getHostBadgeFaceCrop("shrug").cx, 251);
      assert.equal(brand.pickCoverPose("没有关键词的普通标题"), "arms-crossed");
      assert.equal(
        brand.resolveAdaiView("front", { basePath: "brand", layout: "remotion" }),
        "brand/mascot/adai-3d-front.png"
      );
      assert.equal(
        brand.resolveDaimaoeggPose("sweat", "bust", { basePath: "brand", layout: "remotion" }),
        "brand/mascot/daimaoegg/poses/sweat-bust.png"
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
      "--brand-duration-camera: 850ms",
      "--brand-duration-cinematic: 1300ms",
      "--brand-duration-exit: 360ms",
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

    // Ensure zero old paths remain
    assert.ok(
      !manifestPaths.some((p) => p.includes("adai-legacy") || p.includes("og-daimaoegg-card")),
      "Found deprecated path in manifest.json",
    );

    for (const item of manifest.assets) {
      if (item.path.startsWith("wordmarks/") || item.path.startsWith("mascots/")) {
        assert.ok(item.webpPath, `Missing webpPath for ${item.path}`);
        assert.ok(manifest.byPath[item.webpPath], `Broken webpPath ${item.webpPath}`);
      }
    }

    const pyCode = `
import json, os, sys
from PIL import Image

root = sys.argv[1]
manifest = json.load(open(os.path.join(root, "dist", "manifest.json"), "r", encoding="utf-8"))
assets_dir = os.path.join(root, "assets")

for entry in manifest["assets"]:
    full = os.path.join(assets_dir, entry["path"])
    with Image.open(full) as im:
        im.verify()
    with Image.open(full) as im:
        im.load()
        assert im.width == entry["width"], f"width mismatch on {entry['path']}: {im.width} != {entry['width']}"
        assert im.height == entry["height"], f"height mismatch on {entry['path']}: {im.height} != {entry['height']}"
        if entry["path"] == "web/icons/favicon.ico":
            ico_sizes = sorted(im.info.get("sizes", set()))
            assert (16, 16) in ico_sizes and (32, 32) in ico_sizes and (48, 48) in ico_sizes, f"favicon.ico missing sizes: {ico_sizes}"
        if entry["path"] == "web/icons/og-brand-card.png":
            assert (im.width, im.height) == (1200, 630), f"OG card bad size: {im.size}"
        if entry["path"].startswith("mascots/daimaoegg/poses/") and entry["path"].endswith("-bust.png"):
            assert im.height == 540, f"Daimaoegg bust height mismatch: {entry['path']}={im.height}"
            bot = im.getchannel("A").crop((0, 539, im.width, 540)).getbbox()
            assert bot is not None, f"Daimaoegg bust bottom not flush: {entry['path']}"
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
  step("ymstar-brand-sync CLI (--preset all|remotion|web|adai|daimaoegg, --dry-run, --clean)", () => {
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
        "mascot/daimaoegg/poses/peek-bust.png",
        "mascot/daimaoegg/poses/happy.png",
        "mascot/daimaoegg/poses/guide.png",
        "mascot/daimaoegg/poses/sweat-bust.png",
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
      assert.equal(webFiles.length, 21);
      assert.equal(fs.existsSync(path.join(webOut, "stale-file.txt")), false, "--clean must remove stale files");
      assert.ok(webJson.totalBytes < 1_500_000, `web preset should be <1.5MB, got ${webJson.totalBytes}`);
      assert.ok(fs.existsSync(path.join(webOut, "web/icons/favicon.ico")));
      assert.ok(fs.existsSync(path.join(webOut, "web/icons/og-brand-card.png")));
      assert.ok(fs.existsSync(path.join(webOut, "web/webp/mascots/adai/adai-3d-avatar-mint.webp")));
      assert.ok(fs.existsSync(path.join(webOut, "web/webp/mascots/daimaoegg/poses/peek-bust.webp")));

      // --preset adai
      const adaiOut = path.join(tmpBase, "adai");
      runCmd(process.execPath, [CLI_BIN, "--preset", "adai", "--out", adaiOut]);
      assert.equal(walkRelativeFiles(adaiOut).length, 63); // 28*2 + 7 icons

      // --preset daimaoegg
      const eggOut = path.join(tmpBase, "daimaoegg");
      runCmd(process.execPath, [CLI_BIN, "--preset", "daimaoegg", "--out", eggOut]);
      assert.equal(walkRelativeFiles(eggOut).length, 64); // 32*2
    } finally {
      fs.rmSync(tmpBase, { recursive: true, force: true });
    }
  });

  console.log("\n[brand:verify] ALL CHECKS PASSED!");
}

main();
