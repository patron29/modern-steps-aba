# Contributing to Modern Steps ABA

This is the public marketing site for Modern Steps ABA (in-home ABA
therapy in Virginia), live at https://modernstepsaba.com/. It is a
static React + Vite site with no backend. This file is the process for
getting a change merged. The numbered rules are in
[`.skills/rules/`](.skills/rules); assistants start at
[SKILLS.md](SKILLS.md).

## Before you start

1. Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and the section "This
   project's conventions" in the
   [coding standards](.skills/rules/coding-standards.md). Check `protected` in
   [.skills/config.yaml](.skills/config.yaml): some files may only change
   under a stated condition. Some things that look unfinished, such as the
   missing contact form, are the owner's decision.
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

Run them all locally and make sure they pass:

```bash
npm test
npm run lint
npm run build
python3 .skills/scripts/validate.py
```

CI runs `npm ci`, lint, test and build on Node 20 for every PR into `main`
and every push to `main`. The last check has its own workflow, for every PR. A PR that fails CI will not be merged.

Also verify, by hand, when your change touches any of these:

- **A route was added or removed:** `src/App.jsx` and
  `src/data/pageHead.js` must list exactly the same routes — the build
  throws if they drift. Confirm the new page renders in `npm run build`
  output and appears in `dist/sitemap.xml`.
- **A public business fact changed** (phone, email, hours, booking link,
  socials): change it in `src/config/site.js` and in the copies rule
  CS-22 lists, then search the repository for the old value.
- **SEO metadata changed:** edit `src/data/pageHead.js` only; the build and
  the browser both read it.
- **A new page or section was added:** check it on a narrow (mobile)
  viewport and with the navbar on a subpage — the navbar is solid white
  off the homepage (rule CS-27).

## What not to change

- Do not add a contact form. The site deliberately has none; the
  conversion path is call / email / Calendly. Adding one is a product
  decision for the site owner, not a PR.
- Do not add environment variables, secrets, or API keys. The site needs
  none.
- Do not re-add a catch-all rewrite to `vercel.json`. It used to soft-404
  every unknown path to the homepage; the headers-only config is
  intentional.
- Do not change the analytics snippet, the booking link, or any claim about
  ratings, insurance, licences or staff without the owner's explicit approval.
- Do not refactor unrelated code, reformat files, or bump dependencies
  in the same PR as a functional change.

## Pull requests

- Keep PRs small and focused on one change.
- Describe what changed and why, and note which of the checks you ran.
- Add a line under `## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md) for
  anything a visitor could notice.
- If the PR adds a page, link the preview deployment and confirm the
  prerendered HTML for the new route looks right (title, canonical,
  description).
- A maintainer reviews every PR. Expect questions about copy accuracy:
  this site makes public claims about a healthcare service, so wording
  matters more than usual.
- Merging to `main` publishes the site. It needs the owner's words "push to
  prod": see [docs/runbooks/deployment.md](docs/runbooks/deployment.md).

## Reporting a security problem

Do not open a public issue, and leave out any secret value.

TODO(owner): which private address or form should reports go to?
