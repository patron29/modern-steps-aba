# Setup — Modern Steps ABA

How to get the site running locally. For the architecture and the
working rules, see [ARCHITECTURE.md](ARCHITECTURE.md) and [SKILLS.md](../SKILLS.md).

## Prerequisites

- **Node.js 20** (CI pins Node 20; use the same version locally — a
  version manager such as nvm or fnm makes this easy:
  `nvm install 20 && nvm use 20`).
- **npm** (ships with Node). The repo uses npm with a committed
  `package-lock.json`; do not switch package managers.
- **Git.**

No accounts, API keys, or services are needed to run the site locally.
There are no environment variables and no `.env` file to create — the
site has no backend, no database, and no API keys.

## Install

```bash
git clone https://github.com/patron29/modern-steps-aba.git
cd modern-steps-aba
npm install
```

CI uses `npm ci` instead of `npm install` for a clean, lockfile-exact
install; either works locally.

## First run

```bash
npm run dev
```

Vite starts a dev server (default http://localhost:5173). Edit a file
under `src/` and the page hot-reloads. Note the dev server renders
client-side only — the prerendered HTML is a build-time product, so
view-source in dev will show an empty `#root`.

## Build and preview (the production output)

```bash
npm run build     # vite build + SSR build + node scripts/prerender.mjs
npm run preview   # serve the built dist/ output locally
```

`npm run build` writes the prerendered site to `dist/` — one folder per
route, each with its own `index.html`, plus a generated
`dist/sitemap.xml`. The intermediate SSR bundle goes to `dist-server/`.
Both folders are gitignored build output; never edit files inside them.

## Verify your setup

Run the same three checks CI runs. All three must pass. `SKILLS.md` lists
one more, for the assistant files:

```bash
npm run lint   # eslint .
npm test       # vitest run — 18 test files, 126 tests
npm run build  # full production build, all 27 routes prerendered
```

If `npm test` passes and `npm run build` prints `Prerendered` for each
route and `Generated dist/sitemap.xml`, your setup is good.

## Troubleshooting

- **`npm run lint` fails with errors in `dist-server/`:** you are on an
  old checkout. `eslint.config.js` ignores both `dist` and
  `dist-server`; pull the latest `main`.
- **Build throws `Route drift`:** the routes in `src/App.jsx` and `src/data/pageHead.js` disagree. Add or remove the
  route in both places (rule CS-21 in `.skills/rules/coding-standards.md`).
- **Build throws `FAQPage structured data found on non-homepage
  route`:** the FAQPage schema ended up on a route other than `/`.
  It belongs on the homepage only.
- **Port already in use:** Vite picks the next free port and prints it;
  or stop the other dev server.
- **Stale output after editing:** `npm run dev` hot-reloads, but
  prerendered HTML only regenerates on `npm run build`. Rebuild to see
  SEO/meta changes.

## Accounts you do *not* need (but the project uses)

- **Vercel** — hosting and deploys. Only needed if you are deploying.
- **Calendly** — the external booking link target. Only needed to
  change the booking event.
- **Domain registrar / DNS** — for `modernstepsaba.com`. Only needed
  for domain changes.

Do not create accounts, keys, or credentials for local development —
none are required.
