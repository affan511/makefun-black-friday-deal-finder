// DealSieve: a black-friday-deal-finder-01 entry (Node 22, standard library only).
//
// The site is app/: plain static files a browser opens at app/index.html (ES
// modules, CSS, no build step, nothing loaded over the network). Its 42 deals
// live in app/data.js, each with its store, store link, sale price, usual
// price, check time and source, plus an honest verdict on whether it is
// really a deal. This program hands the entry in: it copies app/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads (the screenshots, the
// first load's files and bytes, and the source), with the vendored make.fun
// library. vendor/makefun-frontend.ts is left exactly as the kit shipped it:
// the scorer requires dossier.json to be byte for byte what that library
// writes.
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's own caps (reference/gate.json): text_max_bytes is the only one
// that shapes the dossier's bytes; the rest refuse an entry the scorer would
// refuse anyway (more than 4 screenshots or one over 256 KiB; more than 993
// files and directories in app/ or 16 MiB of app files).
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree(join(here, "app"), join(outDir, "app"));
if (existsSync(join(here, "screenshots"))) {
  copyTree(join(here, "screenshots"), join(outDir, "screenshots"));
}

writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, DOSSIER_CAPS));
