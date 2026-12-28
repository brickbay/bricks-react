#!/usr/bin/env node
// Build the bricks-react GitHub Pages site into `_site/` (or `--out <dir>`).
//
//   node scripts/build-site.mjs [--out <dir>]
//
// Layout of the output:
//   index.html                 landing page (static)
//   docs/index.html            docs shell that mounts assets/app.js
//   site.css                   docs shell styles
//   assets/app.js              esbuild bundle of site/src/main.tsx (React + real components)
//   assets/logo.svg            Brickbay mark / favicon
//   bricks-css/{tokens,base,themes,components,icons}   copied from the sibling ../bricks-css
//
// The sibling checkouts `../bricks-js` (needed by `npm install` through file: dev
// dependencies) and `../bricks-css` (needed here) are expected next to this repo.
// The Pages workflow checks out brickbay/bricks-js and brickbay/bricks-css as siblings.

import { build } from "esbuild";
import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function parseOutArg(argv) {
  let out = "_site";
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--out") {
      const value = argv[i + 1];
      if (!value) {
        throw new Error("--out requires a directory argument");
      }
      out = value;
      i += 1;
    } else if (arg.startsWith("--out=")) {
      out = arg.slice("--out=".length);
      if (!out) throw new Error("--out requires a directory argument");
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }
  return path.resolve(repoRoot, out);
}

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function copyBricksCss(outDir) {
  const cssRoot = path.resolve(repoRoot, "../bricks-css");
  const dirs = ["tokens", "base", "themes", "components", "icons"];
  if (!(await exists(cssRoot))) {
    throw new Error(
      `bricks-css sibling checkout not found at ${cssRoot}. ` +
        "Check out brickbay/bricks-css next to this repo (siblings: bricks-react/, bricks-css/).",
    );
  }
  const missing = [];
  for (const dir of dirs) {
    if (!(await exists(path.join(cssRoot, dir)))) missing.push(dir);
  }
  if (missing.length > 0) {
    throw new Error(
      `bricks-css at ${cssRoot} is missing: ${missing.join(", ")}. ` +
        "Check out brickbay/bricks-css next to this repo (siblings: bricks-react/, bricks-css/).",
    );
  }
  const target = path.join(outDir, "bricks-css");
  for (const dir of dirs) {
    await cp(path.join(cssRoot, dir), path.join(target, dir), { recursive: true });
  }
}

async function main() {
  const outDir = parseOutArg(process.argv.slice(2));
  const staticDir = path.join(repoRoot, "site", "static");
  const logo = path.join(repoRoot, "assets", "logo.svg");

  if (!(await exists(path.join(staticDir, "index.html")))) {
    throw new Error(`site source missing: ${staticDir}/index.html`);
  }
  if (!(await exists(logo))) {
    throw new Error(`logo missing: ${logo}`);
  }

  await rm(outDir, { recursive: true, force: true });
  await mkdir(path.join(outDir, "assets"), { recursive: true });

  // 1. Bundle the React docs app (React/ReactDOM + the real bricks-react
  //    components and hooks from packages/ and hooks/).
  await build({
    absWorkingDir: repoRoot,
    entryPoints: [path.join(repoRoot, "site", "src", "main.tsx")],
    outfile: path.join(outDir, "assets", "app.js"),
    bundle: true,
    format: "esm",
    jsx: "automatic",
    platform: "browser",
    target: "es2020",
    minify: true,
    sourcemap: false,
    legalComments: "none",
    define: { "process.env.NODE_ENV": '"production"' },
    logLevel: "warning",
  });

  // 2. Static shell: landing page, docs shell, site CSS.
  for (const entry of await readdir(staticDir)) {
    await cp(path.join(staticDir, entry), path.join(outDir, entry), { recursive: true });
  }

  // 3. bricks-css files used by the docs pages (loaded from ../bricks-css/...).
  await copyBricksCss(outDir);

  // 4. Brand mark.
  await cp(logo, path.join(outDir, "assets", "logo.svg"));

  const entries = await readdir(outDir, { recursive: true });
  console.log(`built ${path.relative(process.cwd(), outDir) || outDir} (${entries.length} entries)`);
}

main().catch((error) => {
  console.error(`build-site failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
