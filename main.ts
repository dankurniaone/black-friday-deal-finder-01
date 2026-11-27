// DealHound's hand-in program (Node 22, standard library only): the site lives in
// app/ beside this file as plain static files — index.html, its modules, its styles,
// and the deals in data.js — and the screenshots live in screenshots/. Nothing the
// site runs, styles or shows loads over the network; each deal only links out to its
// store. This program copies app/ and screenshots/ into the output folder and writes
// dossier.json there with the vendored make.fun library, which is the summary the
// judge reads: the screenshots, the first load's files and bytes, and the source.
//
// Leave vendor/makefun-frontend.ts exactly as the kit shipped it: the scorer only
// accepts a dossier.json that is byte for byte what that library writes.
//
// Outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes;
// the rest refuse an entry the scorer would refuse — more than 4 screenshots or one
// over 256 KiB, more than 993 files and directories in app/, or 16 MiB of app files.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
