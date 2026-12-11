# Git on Windows: get the latest before you start

Every guide on this site assumes your copy of the repo is up to date. These
are the commands, what each one does, and what to do when git complains.

Your repos live in `C:\Users\<you>\dev\<repo>`, where `<you>` is your Windows
user name and `<repo>` is the repo name (for example `vela`). Commands below
work in **PowerShell** and in **Git Bash** unless marked.

---

## Every time: pull before you follow a guide

**PowerShell:**

```powershell
cd C:\Users\<you>\dev\vela
git pull
```

**Git Bash** (same thing, Linux-style path):

```bash
cd ~/dev/vela
git pull
```

- `cd` moves into your copy of the repo. Change `vela` to the repo you need.
- `git pull` downloads the newest commits from GitHub and updates your files.

You should see either `Already up to date.` or a list of changed files. Both
mean you are ready.

## First time on a new machine: clone the repos

Do this once per machine. If Git is not installed yet, get **Git for
Windows** from [git-scm.com/downloads/win](https://git-scm.com/downloads/win)
(the official site; it includes Git Bash). Every other download is on
[Official links](../guides/official-links.md).

Then download each repo into `dev`:

```powershell
mkdir C:\Users\<you>\dev
cd C:\Users\<you>\dev
git clone https://p4r4114x@github.com/parallax-labs-hq/vela.git
git clone https://p4r4114x@github.com/parallax-labs-hq/parallax-labs.org.git
git clone https://p4r4114x@github.com/parallax-labs-hq/.github.git
```

- `mkdir` makes the `dev` folder (skip it if the folder already exists).
- `git clone` copies a repo from GitHub. The `p4r4114x@` part makes Windows
  sign in as the lab account, not a school account.

Then set who your commits are from, **once in each repo** (no `--global`, so
school repos keep their own identity):

```powershell
cd C:\Users\<you>\dev\vela
git config user.name "p4r4114x"
git config user.email "367645209+p4r4114x@users.noreply.github.com"
```

Repeat the `cd` and the two `git config` lines for each repo you cloned.

## Check where you are

```powershell
git status
git log --oneline -5
```

- `git status` shows which branch you are on and whether you changed any
  files. A clean copy says `nothing to commit, working tree clean`.
- `git log --oneline -5` lists the five newest commits. Compare the top one
  with GitHub to be sure you have the latest.

## When `git pull` complains

**"Your local changes would be overwritten by merge"**: you edited a file
that also changed on GitHub. If you do not need your edit:

```powershell
git restore <file>
git pull
```

`git restore <file>` throws away your edit to that one file, then the pull
works. If you *do* want to keep the edit, stop and ask before going further.

**"Authentication failed" or a sign-in window for the wrong account**: open
**Credential Manager** in Windows, choose **Windows Credentials**, remove the
`git:https://github.com` entry, then run `git pull` again and sign in as
`p4r4114x`.

**"not a git repository"**: you are in the wrong folder. Run the `cd` line
again with the right repo name.

## Never do these without asking first

- `git push --force` (rewrites history on GitHub)
- `git reset --hard` (throws away all uncommitted work)

The full cheat sheet is in [Lab rules](https://github.com/parallax-labs-hq/.github/blob/main/lab-rules.md#7-git-and-commits).
