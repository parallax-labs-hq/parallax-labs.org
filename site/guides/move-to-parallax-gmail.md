# Move Parallax Labs accounts to the Parallax Gmail (DRAFT)

> **DRAFT for review (2026-12-18).** Some Parallax Labs services were set up
> with a personal Google account instead of the Parallax Gmail. This guide
> moves the ones that should move. Do the sections in order. If a screen looks different from
> what a step says, ask in chat and the guide gets fixed.

Two accounts appear below:

- **Old account**: the personal Google account the services were set up with.
- **Parallax Gmail**: the Gmail account made for Parallax Labs.

Nothing in this guide deletes anything. The old account keeps access until
every section is done and checked. Removing it is the last, separate step.

---

## What is on which account

| Service | Signed in with today | What moves | Section |
|---|---|---|---|
| Google Cloud project "Parallax Labs HQ" (Cadence sign-in) | Old account (the Parallax Gmail has no projects) | Project owner, consent screen emails | [1](#1-google-cloud-project-parallax-labs-hq) |
| Cadence admin at cadence.parallax-labs.org | Old account (checked 2026-12-18) | Admin email, board ownership | [2](#2-cadence-admin) |
| GitHub account and the parallax-labs-hq organization | Check | Primary and billing email | [3](#3-github) |
| GreenGeeks (registrar for parallax-labs.org) | Check | Domain contact email | [4](#4-greengeeks-domain-registrar) |
| Midjourney | Check | Cannot be moved, see the section | [5](#5-midjourney) |
| Spacefast (gold plan), claude.ai and Claude's connectors | Old account | **Stays** (decided 2026-12-18) | [6](#6-staying-on-the-personal-account) |

---

## 1. Google Cloud project "Parallax Labs HQ"

This project holds the Google sign-in for Cadence (and later every Parallax
app). It is on the old account, so add the Parallax Gmail as an owner.

**Add the Parallax Gmail as owner:**

1. Open the [Google Cloud console](https://console.cloud.google.com/) signed in
   with the **old account** (check the picture at the top right).
2. In the project picker at the top, choose **Parallax Labs HQ**.
3. Open the menu → **IAM & Admin** → **IAM**, then click **Grant access**.

   | Field | Value |
   |---|---|
   | New principals | the Parallax Gmail address |
   | Select a role | Basic → Owner |

4. Click **Save**. Google emails an invitation to the Parallax Gmail.
5. Open the Parallax Gmail inbox and click **Accept** in that email. Owner
   invites to a Gmail account only take effect once accepted.
6. In a private window, open the console as the **Parallax Gmail**. You
   should now see **Parallax Labs HQ** in the project picker.

**Point the sign-in screen at the Parallax Gmail** (signed in as the
**Parallax Gmail**, project Parallax Labs HQ):

1. Open [Google Auth Platform → Branding](https://console.cloud.google.com/auth/branding).

   | Field | Value |
   |---|---|
   | User support email | the Parallax Gmail (Google only lists the signed-in account, which is why you sign in as it) |
   | Developer contact information | the Parallax Gmail |

2. Click **Save**.
3. Open [Google Auth Platform → Audience](https://console.cloud.google.com/auth/audience).
   While the app is in **Testing**, under **Test users** click **Add users**,
   enter the Parallax Gmail, and click **Save**. Leave the old account in
   the list until section 2 is done.

Nothing about the sign-in client changes, so the client ID saved in Cadence
keeps working.

Docs: [Manage project members](https://support.google.com/googleapi/answer/6158846),
[Manage OAuth app branding](https://support.google.com/cloud/answer/15549049).

## 2. Cadence admin

Cadence makes one email the admin (the CADENCE_ADMIN_EMAIL setting). It is
the old account today, and every board is owned by it.

1. Do section 1 first, so the Parallax Gmail can sign in.
2. In Spacefast (signed in as usual), open the **Cadence** Space → **Variables**.

   | Variable | New value |
   |---|---|
   | CADENCE_ADMIN_EMAIL | the Parallax Gmail address |
   | CADENCE_MEMBERS | add the old account's address to the list (comma separated) so it can still sign in during the switch |

   Claude can also open a masked form in chat for these, so the values
   never appear in chat.
3. Tell Claude "Cadence admin changed". Claude rebuilds Cadence so the new
   values load.
4. Open [cadence.parallax-labs.org](https://cadence.parallax-labs.org) in a
   private window and sign in with the **Parallax Gmail** once.
5. Tell Claude "signed in to Cadence". Claude makes the new account owner of
   every board and keeps the old account as a manager until you say to
   remove it.

## 3. GitHub

Commits already use the GitHub noreply address, so only the account and
organization emails change.

**Your GitHub account:**

1. Open [GitHub email settings](https://github.com/settings/emails).
2. If the primary email is the old account's address: under
   **Add email address** enter the Parallax Gmail, click **Add**, and click
   the link in the verification email.
3. Under **Primary email address**, pick the Parallax Gmail and click **Save**.
4. Leave **Keep my email addresses private** turned on.

**The parallax-labs-hq organization:**

1. Open [organization profile settings](https://github.com/organizations/parallax-labs-hq/settings/profile).

   | Field | Value |
   |---|---|
   | Public email | leave empty |
   | Billing email | the Parallax Gmail (on the [billing page](https://github.com/organizations/parallax-labs-hq/settings/billing) if it is not on the profile page) |

2. Click **Update profile** (or **Update** on the billing page).

## 4. GreenGeeks (domain registrar)

GreenGeeks only registers parallax-labs.org; DNS and hosting are on
Spacefast, so nothing here can take the site down if you follow the steps.

**Domain contact:**

1. Sign in at [my.greengeeks.com](https://my.greengeeks.com/login).
2. Click **Domains** in the left panel, then **Manage** next to
   parallax-labs.org.
3. Open the **WHOIS** tab, click **Edit** next to **Registration Details**.

   | Field | Value |
   |---|---|
   | Email | the Parallax Gmail address |

4. Click **Save**.
5. Open the Parallax Gmail inbox and click the confirmation link. **If you
   skip this, the change fails.** Watch for a second email to the old
   address too and confirm that one as well.

Changing the registrant email can lock the domain against transfers to
another registrar for 60 days. That does not affect the website.

**Account login email:** GreenGeeks does not let you change the account's
main email yourself. Open a support ticket from the dashboard asking to
change the account email to the Parallax Gmail.

Docs: [Update domain contact information](https://www.greengeeks.com/support/article/getting-started-updating-domain-contact-information/),
[Update account contact information](https://www.greengeeks.com/support/article/getting-started-updating-greengeeks-account-contact-information/).

## 5. Midjourney

Midjourney cannot move a subscription or image history to another account.
The art Parallax uses is already saved in the project art library, so
nothing is lost either way. Pick one:

- **Keep it on the old account** until the plan is up for renewal (simplest).
- **Switch now**: cancel the old plan, subscribe signed in with the Parallax
  Gmail, and ask Midjourney billing support whether they can move the
  remaining credit.

Docs: [Transferring your subscription](https://docs.midjourney.com/hc/en-us/articles/31541557571981-Transferring-Your-Subscription).

## 6. Staying on the personal account

These stay on the old account on purpose (decided 2026-12-18):

- **Spacefast.** The team is on the gold plan, which belongs to that
  account. It keeps hosting parallax-labs.org, Cadence and the domain's DNS.
- **claude.ai** and **Claude's Spacefast connector.** Claude and Spacefast
  stay together on the same account.

Nothing to do here.

---

## Last step: remove the old account (later)

Only after every section above is done and checked for a few days:

- Google Cloud: remove the old account in **IAM** and from **Test users**.
- Cadence: tell Claude to remove the old account from the boards, then delete
  it from CADENCE_MEMBERS.

Each removal is ask-first: Claude does not remove the old account anywhere
without your OK in chat.
