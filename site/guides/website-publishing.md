# Website publishing: how a push becomes parallax-labs.org

The website is plain HTML, CSS and JavaScript in the
[parallax-labs.org repo](https://github.com/parallax-labs-hq/parallax-labs.org).
Spacefast hosts it.

---

## How it works

1. The web files live in the repo's `site/` folder. Nothing outside `site/`
   is published, so repo docs like `CLAUDE.md` stay off the website.
2. A push to `main` starts a Spacefast build. The build copies `site/` and
   publishes it. **Every push to `main` is a publish.**
3. The preview address is <https://parallax-labs-org.space.fast/>. It is
   private (you sign in with your Spacefast team account) and hidden from
   search engines until the domain is live.

To see the newest version locally before or after a push:

```powershell
cd C:\Users\<you>\dev\parallax-labs.org
git pull
```

Then open `site\index.html` in a browser. The guides page needs a small local
web server because it loads files, so use the preview address for that.

## Checklist after a push

- [ ] Spacefast shows the build as succeeded (Space → **Builds**)
- [ ] The preview address shows the change (refresh with Ctrl+F5)
- [ ] The guides page opens and a guide loads

## If a build fails

- **"repository did not expose exact commit"**: the repo connection points at
  an old repo name. Reconnect it in Spacefast (Space → **Builds** →
  **Connect GitHub**) and pick `parallax-labs-hq/parallax-labs.org`.
- **After any reconnect**, set the output directory back to `site` before the
  next build. Reconnecting resets it, and a build without it publishes the
  wrong folder.

## The domain (parallax-labs.org)

- The domain is registered at GreenGeeks. Spacefast serves the site.
- Before Spacefast can attach the domain, it has to see a verification `TXT`
  record. That record goes at the provider that currently answers DNS for the
  domain, so the nameservers stay on GreenGeeks until Spacefast shows the
  domain as verified.
- After it is verified: switch the nameservers to `ns1.spacefast.com` and
  `ns2.spacefast.com`, confirm HTTPS works, and only then make the Space
  public and turn off "hide from search engines".

To check which nameservers the world sees (PowerShell or Command Prompt):

```powershell
nslookup -type=NS parallax-labs.org
```

Making the site public is a separate decision. Nothing goes public until you
say so.
