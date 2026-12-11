# CLAUDE.md

Instructions for Claude (and any contributor) working in
`parallax-labs-vela/parallax-labs.org`, the Parallax Labs website.

## Collaboration

- milo decides content, policy and naming. Claude drafts and keeps things
  consistent. Never improvise names; propose them.
- Explain every git command (same guidance as `vela/CLAUDE.md` section 5).
- Small, reviewable changes. Use they/them for milo.
- **Personal accounts only.** Nothing here uses school accounts, school
  devices or the Omega Blue CS GitHub (`k0b41t`).

## Publishing setup (Spacefast)

- **Domain:** `parallax-labs.org`, registered at GreenGeeks (registrar only).
- **DNS:** managed in Spacefast. Nameservers set to `ns1.spacefast.com` and
  `ns2.spacefast.com` on 2026-12-10.
- **Spacefast team:** milo's personal team. The domain has been added to the
  team.
- **Workflow:** push to `main` → Spacefast auto-deploys. **Every push to
  `main` is a publish.** Check the page locally before pushing.

### Setup steps (in order, not done yet)

1. Verify the nameservers took effect (Spacefast shows the domain as
   verified/active, or `nslookup -type=NS parallax-labs.org` returns the
   Spacefast nameservers).
2. Create the Space (name to be proposed and approved).
3. Connect this GitHub repo to the Space, deploying from `main`.
4. Attach `parallax-labs.org` (and later `vela.parallax-labs.org`) to the Space.
5. Confirm HTTPS works, then record the setup here.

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

- Commit straight to `main` for now (it deploys, so preview first).
- Message format (proposed): `<area>: <imperative summary>`, e.g.
  `site: add home page`.
- Commits made with Claude end with
  `Co-Authored-By: Claude <noreply@anthropic.com>`.
