// Copies the built AI Education site into site/ai-edu/ so it is served at
// parallax-labs.org/ai-edu/. Node 18+, no dependencies.
//
// 1. Build the guide in a checkout of parallax-labs-hq/ai-edu, with the
//    course repos cloned next to it (see that repo's README):
//      cd ..\ai-edu\site ; npm install ; node build.mjs
// 2. From this repo:
//      node scripts/port-ai-edu.mjs ..\ai-edu\site\dist
//
// What it changes on the way: root links move under /ai-edu/, repo links
// point at parallax-labs-hq, the old web address becomes
// parallax-labs.org/ai-edu, and the sidebar links back to Parallax Labs.
// The guide's own 404 page is skipped (the site has one).

import { readdirSync, statSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { join, resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const src = resolve(process.argv[2] || "");
if (!process.argv[2]) { console.error("Usage: node scripts/port-ai-edu.mjs <path to ai-edu/site/dist>"); process.exit(1); }
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "site", "ai-edu");
const BASE = "/ai-edu/";

function rewrite(text) {
  return text
    .replace(/\b(href|src)="\/(?!\/)/g, `$1="${BASE}`)
    .replace(/https:\/\/ai-ed\.omegabluecs\.com\/?/g, "https://parallax-labs.org/ai-edu/")
    .replace(/ai-ed\.omegabluecs\.com/g, "parallax-labs.org/ai-edu")
    .replace(/github\.com\/k0b41t\//g, "github.com/parallax-labs-hq/")
    .replace(/\bk0b41t\//g, "parallax-labs-hq/")
    .replace('<p class="side-foot">', '<p class="side-foot"><a href="/">Parallax Labs</a> · ');
}

function copy(dir, rel = "") {
  for (const name of readdirSync(join(dir, rel))) {
    const r = rel ? `${rel}/${name}` : name;
    if (r === "404.html") continue;
    const from = join(dir, r), to = join(out, r);
    if (statSync(from).isDirectory()) { mkdirSync(to, { recursive: true }); copy(dir, r); continue; }
    if ([".html", ".css", ".js"].includes(extname(name))) writeFileSync(to, rewrite(readFileSync(from, "utf8")));
    else copyFileSync(from, to);
  }
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
copy(src);
console.log(`Ported ${src} to ${out}`);
