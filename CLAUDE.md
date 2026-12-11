# CLAUDE.md

Instructions for Claude (and any contributor) working in
`parallax-labs-vela/parallax-labs.org`, the Parallax Labs website.

> **Read the lab-wide rules first:**
> [parallax-labs-vela/.github/lab-rules.md](https://github.com/parallax-labs-vela/.github/blob/main/lab-rules.md)
> (accounts, naming, data, git, commits, attribution). This file adds the
> website-specific rules.

## Publishing setup (Spacefast)

- **Domain:** `parallax-labs.org`, registered at GreenGeeks (registrar only).
- **DNS:** managed in Spacefast. Nameservers set to `ns1.spacefast.com` and
  `ns2.spacefast.com` on 2026-12-10.
- **Spacefast team:** milo's personal team. The domain has been added to the
  team.
- **Space:** "Parallax Labs website", slug `parallax-labs-org`
  (approved 2026-12-11). Preview address:
  <https://parallax-labs-org.space.fast/>. Private (team-only sign-in) and
  hidden from search engines until the domain is attached.
- **Web files live in `site/`** (approved 2026-12-11). Spacefast publishes
  only that folder (build setting: output directory `site`), so repo docs
  like this file stay off the website.
- **Workflow:** push to `main` → Spacefast auto-deploys. **Every push to
  `main` is a publish.** Check the page locally before pushing.

### Setup steps (in order)

1. Verify the nameservers took effect (Spacefast shows the domain as
   verified/active, or `nslookup -type=NS parallax-labs.org` returns the
   Spacefast nameservers). *Not done yet: still waiting on delegation.*
2. ✅ Create the Space (done 2026-12-11, before DNS, so we had a preview).
3. ✅ Connect this GitHub repo to the Space, deploying from `main` (done
   2026-12-11; first build deployed commit `1085edd`).
4. Attach `parallax-labs.org` (and later `vela.parallax-labs.org`) to the Space.
5. Confirm HTTPS works, make the Space public, turn off "hide from search
   engines", then record the setup here.

Do not attach the domain before step 1 is confirmed.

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
