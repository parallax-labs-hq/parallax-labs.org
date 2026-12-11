# parallax-labs.org

Source for **[parallax-labs.org](https://parallax-labs.org)**, the website of
Parallax Labs · an independent project.

Parallax Labs builds open-source tools for students. The flagship project is
**[Vela](https://github.com/parallax-labs-vela/vela)**, a SOC teaching platform
where students monitor and defend real and sandboxed networks.

## Status

🚧 Phase 0A: repo created. No site content yet. Publishing is set up once DNS
for `parallax-labs.org` is verified (see [CLAUDE.md](CLAUDE.md)).

## How publishing works

The website's files are in [`site/`](site/). Spacefast publishes only that
folder.

Push to `main` → Spacefast builds and deploys the site. **Every push to `main`
goes live** once the Space is connected.

## Planned addresses

| Address | What |
|---|---|
| `parallax-labs.org` | Lab home page |
| `vela.parallax-labs.org` | Vela project page |

## License

[MIT](LICENSE). Copyright (c) 2026 Parallax Labs.

Not affiliated with Parallax Inc., Sanctum Security, or any other company
using a similar name.

## Credits

Drafted with **Claude** (Anthropic) as an AI assistant.
