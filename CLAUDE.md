# CLAUDE.md

Instructions for Claude (and any contributor) working in
`parallax-labs-hq/parallax-labs.org`, the Parallax Labs website.

> **Read the lab-wide rules first:**
> [parallax-labs-hq/.github/lab-rules.md](https://github.com/parallax-labs-hq/.github/blob/main/lab-rules.md)
> (accounts, naming, data, git, commits, attribution). This file adds the
> website-specific rules.

## Publishing setup (Spacefast)

- **Domain:** `parallax-labs.org`, registered at GreenGeeks (registrar only).
- **DNS:** managed in Spacefast (nameservers `ns1.spacefast.com` and
  `ns2.spacefast.com`; domain verified 2026-12-12).
- **Spacefast team:** parallax's personal team. The domain has been added to the
  team.
- **Space:** "Parallax Labs website", slug `parallax-labs-org`
  (approved 2026-12-11). Preview address:
  <https://parallax-labs-org.space.fast/>.
- **Status (2026-12-14):** live at <https://parallax-labs.org> (apex and
  www), HTTPS active, Space **public** (parallax, 2026-12-12). **Search
  indexing stays blocked** for now to limit traffic (parallax, 2026-12-13):
  ask parallax before turning it on.
- **Web files live in `site/`** (approved 2026-12-11). Spacefast publishes
  only that folder (build setting: output directory `site`), so repo docs
  like this file stay off the website. **Reconnecting the repo in Spacefast
  resets the output directory:** set it back to `site` before the next build.
- **Workflow:** push to `main` → Spacefast auto-deploys. **Every push to
  `main` is a publish.** Check the page locally before pushing.
- **Guides** (`site/guides/`) load Markdown live from raw.githubusercontent.com
  (vela, .github). Some network filters block the site and that host; an
  offline single-file copy is built by `scripts/build-offline-guides.py`.
  Rebuild it when guides change.
- **Subdomains:** cadence.parallax-labs.org and equity-picks.parallax-labs.org
  are hosted by those projects; this site only links to them.

## Content rules

- Public naming: "Parallax Labs · an independent project". Always use a
  qualifier; never imitate Parallax Inc. or Sanctum Security's "Parallax".
- No DC / Green Lantern references or imagery.
- Brand: same as `vela/docs/brand.md` (cyan → purple → magenta gradient,
  Night background, Space Grotesk / Atkinson Hyperlegible / JetBrains Mono).
- Vela pages repeat the authorized-use notice: for authorized educational
  networks only.
- No student names, photos, or real network data anywhere on the site.
- Never commit secrets: Spacefast tokens and API keys stay in Spacefast
  variables or a local `.env` (ignored by git).

## Commit rules

Follow lab-rules.md section 7. Website-specific:

- **Every push to `main` deploys the site** once Spacefast is connected, so
  preview locally before pushing.
- Commit area for page changes: `site`, e.g. `site: add home page`.
