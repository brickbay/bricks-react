import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, readdir, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
// Compiled tests run from .test-build/tests/, so the repo root is two levels up.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const siteDir = path.join(repoRoot, "site");
const staticDir = path.join(siteDir, "static");

interface Registry {
  bricks: Array<{ name: string }>;
}

const registry = JSON.parse(
  await readFile(path.join(repoRoot, "registry", "index.json"), "utf8"),
) as Registry;
const BRICKS = registry.bricks.map((brick) => brick.name);

async function exists(target: string): Promise<boolean> {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(full)));
    else files.push(full);
  }
  return files;
}

const THEMES = ["bricks", "shadcn", "material", "bootstrap"];

test("site builds with --out into a temp dir and copies real components + bricks-css", async () => {
  assert.equal(BRICKS.length, 36, "registry should list 36 bricks");
  const outDir = await mkdtemp(path.join(tmpdir(), "bricks-react-site-"));

  try {
    await execFileAsync(process.execPath, ["scripts/build-site.mjs", "--out", outDir], {
      cwd: repoRoot,
      timeout: 60_000,
    });

    // Shell files.
    for (const rel of [
      "index.html",
      "docs/index.html",
      "site.css",
      "assets/app.js",
      "assets/logo.svg",
      "bricks-css/tokens/tokens.css",
      "bricks-css/base/base.css",
      "bricks-css/icons/icons.svg",
      ...THEMES.map((theme) => `bricks-css/themes/${theme}.css`),
      ...BRICKS.map((brick) => `bricks-css/components/${brick}.css`),
    ]) {
      assert.ok(await exists(path.join(outDir, rel)), `missing build output: ${rel}`);
    }

    // The bundle is a self-contained ESM file that contains the real components
    // (their .bb-* class names) and the demo metadata.
    const bundlePath = path.join(outDir, "assets/app.js");
    const bundle = await readFile(bundlePath, "utf8");
    const bundleSize = (await stat(bundlePath)).size;
    assert.ok(bundleSize > 120_000, `app.js is suspiciously small (${bundleSize} bytes)`);
    assert.ok(
      !/^(?:import|export)\s/.test(bundle),
      "app.js should be a self-contained bundle with no top-level import/export statements",
    );
    assert.ok(
      bundle.includes("useSyncExternalStore") && bundle.includes("createRoot"),
      "app.js should bundle React and ReactDOM rather than expecting globals",
    );
    for (const marker of [
      "bb-button",
      "bb-dialog",
      "bb-tabs",
      "bb-dropdown__menu",
      "bb-toast__close",
      "@brickbay/bricks-react/",
    ]) {
      assert.ok(bundle.includes(marker), `app.js should contain real component output: ${marker}`);
    }

    // The docs shell loads every bricks-css file from ../bricks-css/...
    const docsHtml = await readFile(path.join(outDir, "docs", "index.html"), "utf8");
    for (const rel of [
      "../assets/app.js",
      "../site.css",
      "../bricks-css/tokens/tokens.css",
      "../bricks-css/base/base.css",
      ...THEMES.map((theme) => `../bricks-css/themes/${theme}.css`),
      ...BRICKS.map((brick) => `../bricks-css/components/${brick}.css`),
    ]) {
      assert.ok(docsHtml.includes(`"${rel}"`), `docs/index.html should reference ${rel}`);
    }
    assert.ok(docsHtml.includes('id="skin-select"'), "docs shell should include the skin switcher");
    assert.ok(docsHtml.includes('id="theme-toggle"'), "docs shell should include the light/dark toggle");
    assert.ok(docsHtml.includes('id="sidebar-nav"'), "docs shell should include the sidebar placeholder");

    // The landing page advertises the install command and sibling sites.
    const landing = await readFile(path.join(outDir, "index.html"), "utf8");
    assert.ok(landing.includes("npm install @brickbay/bricks-react"));
    assert.ok(landing.includes("https://brickbay.github.io/bricks-css/"));
    assert.ok(landing.includes("https://brickbay.github.io/bricks-html/"));
    assert.ok(landing.includes("https://brickbay.github.io/bricks-react/"));
    assert.ok(landing.includes("https://github.com/brickbay/bricks-react"));
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
});

test("every component has demo metadata (id, controls, props, code)", async () => {
  const demoDir = path.join(siteDir, "src", "demos");
  const files = await listFiles(demoDir);
  assert.ok(files.length >= 6, "expected one demo module per family");
  const sources = (
    await Promise.all(files.filter((file) => file.endsWith(".tsx")).map((file) => readFile(file, "utf8")))
  ).join("\n");

  for (const brick of BRICKS) {
    assert.ok(
      sources.includes(`id: "${brick}"`),
      `missing demo metadata for component "${brick}" in site/src/demos`,
    );
  }

  // Each demo entry declares the metadata fields the docs pages need.
  const demoCount = (sources.match(/^\s*id: "[a-z0-9-]+",$/gm) ?? []).length;
  assert.equal(demoCount, 36, "expected exactly 36 demo definitions");
  assert.equal((sources.match(/^\s*props: \[/gm) ?? []).length, 36, "every demo needs a props table");
  assert.equal((sources.match(/^\s*controls: \[/gm) ?? []).length, 36, "every demo needs controls");
  assert.equal((sources.match(/^\s*component: [A-Z]/gm) ?? []).length, 36, "every demo needs a component");
  assert.equal((sources.match(/^\s*code: \(v\)/gm) ?? []).length, 36, "every demo needs a code template");
});

test("site/static uses no external http(s) asset URLs", async () => {
  const files = await listFiles(staticDir);
  const assetPatterns: Array<[string, RegExp]> = [
    ["external tag src/href", /<\s*(?:link|script|img|source|use)\b[^>]*\b(?:href|src)\s*=\s*["']https?:\/\//i],
    ["css url()", /url\(\s*["']?https?:\/\//i],
    ["css @import", /@import\s+(?:url\()?\s*["']?https?:\/\//i],
    ["js import/fetch", /(?:fetch|import)\s*\(\s*["'`]https?:\/\//i],
  ];

  for (const file of files) {
    const text = await readFile(file, "utf8");
    for (const [label, pattern] of assetPatterns) {
      const match = pattern.exec(text);
      assert.equal(
        match,
        null,
        `${path.relative(repoRoot, file)} must not reference external assets (${label}): ${match?.[0]}`,
      );
    }
  }

  const siteCss = await readFile(path.join(staticDir, "site.css"), "utf8");
  assert.ok(siteCss.includes(".preview"), "site.css should define preview isolation styles");
});
