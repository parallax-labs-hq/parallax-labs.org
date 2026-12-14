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
// parallax-labs.org/ai-edu, the sidebar links back to Parallax Labs, and
// every page gets the site's top bar (same menu as the rest of the site).
// The guide's own 404 page is skipped (the site has one).

import { readdirSync, statSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { join, resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const src = resolve(process.argv[2] || "");
if (!process.argv[2]) { console.error("Usage: node scripts/port-ai-edu.mjs <path to ai-edu/site/dist>"); process.exit(1); }
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "site", "ai-edu");
const BASE = "/ai-edu/";

// The Parallax Labs top bar, the same menu as every other page on the site,
// so visitors can leave the guide. Styles are scoped to .px-bar.
const PX_STYLE = `<style>
@font-face { font-family: "Space Grotesk"; src: url("/assets/fonts/space-grotesk.woff2") format("woff2"); font-weight: 500 700; font-display: swap; }
@font-face { font-family: "JetBrains Mono"; src: url("/assets/fonts/jetbrains-mono.woff2") format("woff2"); font-weight: 400 600; font-display: swap; }
:root { --px-h: 60px; }
body { padding-top: var(--px-h); }
body::before { top: var(--px-h); }
.sidebar { top: var(--px-h); }
.scrim { top: var(--px-h) !important; }
.px-bar { position: fixed; top: 0; left: 0; right: 0; height: var(--px-h); z-index: 70; background: rgba(8, 8, 15, .96); border-bottom: 1px solid rgba(167, 139, 250, .22); font-family: "Space Grotesk", system-ui, sans-serif; }
.px-bar .px-inner { display: flex; align-items: center; gap: 1.5rem; height: 100%; padding: 0 24px; }
.px-bar .px-word { display: flex; align-items: center; gap: .6rem; color: #ece8f6; text-decoration: none; font-weight: 700; font-size: 1.1rem; }
.px-bar .px-word svg { width: 28px; height: 28px; flex: none; }
.px-bar nav { margin-left: auto; }
.px-bar ul { display: flex; gap: 1.4rem; list-style: none; margin: 0; padding: 0; align-items: center; }
.px-bar nav a { color: #a9a3c2; text-decoration: none; font-weight: 500; font-size: .95rem; white-space: nowrap; }
.px-bar nav a:hover { color: #ece8f6; }
.px-bar nav a[aria-current="page"] { color: #ece8f6; border-bottom: 2px solid #f472d0; padding-bottom: .2rem; }
.px-bar .px-cta { border: 1px solid rgba(167, 139, 250, .45); padding: .35rem .8rem; border-radius: 6px; color: #ece8f6; }
@media (max-width: 900px) { .topbar { top: var(--px-h); } }
@media (max-width: 600px) {
  .px-bar .px-inner { padding: 0 16px; gap: 1rem; }
  .px-bar ul { gap: .9rem; }
  .px-bar li:nth-child(1), .px-bar li:nth-child(4), .px-bar .px-word span { display: none; }
}
@media print { .px-bar { display: none; } body { padding-top: 0; } }
</style>`;
const PX_BAR = `<header class="px-bar"><div class="px-inner">
  <a class="px-word" href="/" aria-label="Parallax Labs home"><svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="px-g" x1="4" y1="0" x2="28" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#22d3ee"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#f472d0"/></linearGradient></defs><path d="M4 26 L16 6 L28 26" fill="none" stroke="url(#px-g)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4" cy="26" r="3" fill="#22d3ee"/><circle cx="16" cy="6" r="3" fill="#a78bfa"/><circle cx="28" cy="26" r="3" fill="#f472d0"/></svg><span>Parallax Labs</span></a>
  <nav aria-label="Main"><ul>
    <li><a href="/#vela">Vela</a></li>
    <li><a href="/ai-edu/" aria-current="page">AI Education</a></li>
    <li><a href="/courses/">Courses</a></li>
    <li><a href="/#roadmap">Roadmap</a></li>
    <li><a href="/guides/">Guides</a></li>
    <li><a class="px-cta" href="https://github.com/parallax-labs-hq">GitHub</a></li>
  </ul></nav>
</div></header>`;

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
    if (extname(name) === ".html") writeFileSync(to, rewrite(readFileSync(from, "utf8")).replace("</head>", `${PX_STYLE}\n</head>`).replace(/(<body[^>]*>)/, `$1\n${PX_BAR}`));
    else if ([".css", ".js"].includes(extname(name))) writeFileSync(to, rewrite(readFileSync(from, "utf8")));
    else copyFileSync(from, to);
  }
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
copy(src);
console.log(`Ported ${src} to ${out}`);
