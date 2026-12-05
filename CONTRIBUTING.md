# Contributing to Modern Steps ABA

This is the public marketing site for Modern Steps ABA (in-home ABA
therapy in Virginia), live at https://modernstepsaba.com/. It is a
static React + Vite site with no backend. `AGENTS.md` is the working
guide for the codebase; this file is the process for getting a change
merged.

## Before you start

1. Read `AGENTS.md`, especially "How the build works" and
   "Known facts and open decisions". Several things that look like bugs
   (no contact form, GA4 with no consent, the Calendly `/interview`
   slug, the "Rated 5.0 on Google" claim) are open owner decisions —
   do not "fix" them in a drive-by PR.
2. Check the open issues / PRs so you do not duplicate work already in
   progress.

## Branch and commit conventions

- Branch off `main`. Name the branch after the change, e.g.
  `fix/navbar-contrast`, `content/add-chesapeake-page`,
  `chore/update-deps`.
- Small, focused commits. One logical change per commit, with a clear
  message in the imperative mood, e.g. `Add Chesapeake city page`,
  `Fix navbar contrast on subpages`. Do not bundle unrelated changes.
- Never commit build output (`dist/`, `dist-server/`), `node_modules/`,
  or secrets. There are no environment variables in this project and
  none should be introduced without discussion.

## Checks to run before submitting

Run all three locally and make sure they pass:

```bash
npm run lint
npm test
npm run build
```

CI runs the same three steps (`npm ci` → lint → test → build, Node 20)
on every PR and push to `main`. A PR that fails CI will not be merged.

Also verify, by hand, when your change touches any of these:

- **A route was added or removed:** `src/App.jsx` and the `head` map in
  `scripts/prerender.mjs` must list exactly the same routes — the build
  throws if they drift. Confirm the new page renders in `npm run build`
  output and appears in `dist/sitemap.xml`.
- **A public business fact changed** (phone, email, hours, booking link,
  socials): change it in `src/config/site.js` only, and grep `src/` to
  confirm no hardcoded copy remains.
- **SEO metadata changed:** the `head` map in `scripts/prerender.mjs`
  is the authoritative title/description; keep it in sync with any
  `document.title` the page sets.
- **A new page or section was added:** check it on a narrow (mobile)
  viewport and with the navbar on a subpage — the navbar is solid white
  off the homepage (see the solid-state rule in `AGENTS.md`).

## What not to change

- Do not add a contact form. The site deliberately has none; the
  conversion path is call / email / Calendly. Adding one is a product
  decision for the site owner, not a PR.
- Do not add environment variables, secrets, or API keys. The site needs
  none.
- Do not re-add a catch-all rewrite to `vercel.json`. It used to soft-404
  every unknown path to the homepage; the headers-only config is
  intentional.
- Do not change the GA4 snippet, the Calendly URL slug, or the Google
  rating claim without the owner's explicit approval.
- Do not refactor unrelated code, reformat files, or bump dependencies
  in the same PR as a functional change.

## Pull requests

- Keep PRs small and focused on one change.
- Describe what changed and why, and note which of the three checks you
  ran.
- If the PR adds a page, link the preview deployment and confirm the
  prerendered HTML for the new route looks right (title, canonical,
  description).
- A maintainer reviews every PR. Expect questions about copy accuracy:
  this site makes public claims about a healthcare service, so wording
  matters more than usual.
