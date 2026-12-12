# modern-steps-aba project skill

Working playbook for an agent opening this repo. Read `CLAUDE.md` at
the repo root first; this file is the operational companion to it.
(Prime source: `.muse/skills/modern-steps-aba/SKILL.md`, spot-checked
against the repo on 2026-12-12: routes, commands, headers, and test
layout all verified.)

## What it is

Marketing website for Modern Steps ABA, a Virginia-based in-home ABA
therapy provider. Single-page marketing site (Hero → Contact sections)
plus privacy-policy and terms-of-service pages. Live at
https://modernstepsaba.com (Vercel).

Repo: `https://github.com/patron29/modern-steps-aba.git`.
Working branch: `dev`. **`main` is production** — Vercel auto-deploys
it. Never push to `main` or deploy to production unless the user types
the exact words **"push to prod"**. All work happens on feature
branches; pushing a feature branch only builds a private Vercel preview
URL. **Never push unless the task says to.**

## Stack

React 19.2 + Vite 7 + JavaScript (JSX, no TypeScript) + Tailwind CSS v4
(via `@tailwindcss/vite`), `react-router-dom` v7 (client-side routing),
Framer Motion (scroll-triggered section animations), `react-icons`.
Vitest 4 + Testing Library + jsdom for tests, ESLint 9
(`@eslint/js` + react-hooks + react-refresh). No backend, no database,
no env vars, no secrets — pure static frontend; the Contact section is
phone/email links plus an embedded Virginia coverage map, not a form
posting anywhere.

## Exact commands

From `package.json` scripts:

```bash
npm ci                 # install (package-lock.json exists)
npm run dev            # dev server at http://localhost:5173
npm run build          # production build (outputs to dist/)
npm run preview        # serve the production build locally
npm run test           # Vitest, single run (vite.config.js: jsdom, setupFiles ./src/test/setup.js)
npm run test:watch     # Vitest watch mode
npm run lint           # ESLint 9 over the repo (dist/ ignored)
```

Deploy: push a feature branch for a preview URL; merge to `main` only
on an explicit **"push to prod"**.

## Where things live

- `src/App.jsx` — routes: `/` (Home), `/privacy-policy`,
  `/terms-of-service`, `*` (inline `NotFound`); persistent `Navbar`,
  `Footer`, `MobileContactButton` shell.
- `src/main.jsx` — entry: StrictMode + `index.css` + `App`.
- `src/index.css` — Tailwind v4 entry + theme/custom utilities
  (`@theme` brand colors, `text-primary`, `btn-primary`,
  `section-padding`, `container-custom`, `bg-tan`).
- `src/pages/` — `Home.jsx` (composes the 9 sections in order:
  Hero, About, Services, WhyChooseUs, Process, Team, Testimonials,
  FAQ, Contact; sets `document.title`), `PrivacyPolicy.jsx`,
  `TermsOfService.jsx`.
- `src/components/` — one component per section: `Hero`, `About`,
  `Services`, `WhyChooseUs`, `Process`, `Team`, `Testimonials`,
  `FAQ`, `Contact`, plus `Navbar`, `Footer`, `MobileContactButton`,
  `VirginiaMap` (hand-fitted SVG coordinates for all 95 VA counties
  + 38 cities — do not "fix" coordinates unasked).
- `src/components/__tests__/`, `src/pages/__tests__/`, `src/__tests__/`
  — Vitest suites per component/page plus `App.test.jsx` (16 files).
- `src/test/` — `setup.js` (Vitest setup: browser-API mocks),
  `helpers.jsx` (`renderWithRouter` helper).
- `public/images/` — logo + hero/about/services/team photos
  (`.avif`/`.jpg`/`.png`); `public/sitemap.xml`, `public/robots.txt`.
- `index.html` — full SEO head: meta description/keywords,
  canonical, Open Graph, Twitter Card, Inter + Poppins fonts,
  `theme-color #0d4f3d`.
- `vercel.json` — SPA rewrite (`/(.*)` → `/`) + security headers
  (nosniff, `X-Frame-Options: DENY`, HSTS with preload,
  strict referrer policy).
- Docs: `CLAUDE.md` (deployment rule, workflow, structure — read
  first). `README.md` is the stock Vite template and describes
  nothing about this project — ignore it.

## Bootstrap (agent run steps)

1. Read `CLAUDE.md`, then `src/App.jsx` and `src/pages/Home.jsx`
   for the route/section map.
2. Check `git status` / `git branch` — confirm you are on a feature
   branch (or `dev`), never `main`.
3. `npm ci`, then `npm run dev`; open http://localhost:5173 and
   scroll the full page (all 9 sections render on `/`).
4. Before calling a change done: `npm run test`, `npm run build`,
   `npm run lint` — all three must pass.

## Conventions

- JSX + Tailwind utility classes; shared theme tokens and component
  classes live in `src/index.css` — reuse them, do not invent
  parallel ones.
- Section animation recipe: `useRef` + Framer Motion `useInView`
  (`{ once: true, margin: '-100px' }`) + `motion.div` fade/slide —
  match it in new sections.
- Tests sit in `__tests__/` next to the code they cover; new
  components get a test file there.
- ESLint: `no-unused-vars` ignores `^[A-Z_]` and `motion` (the
  `motion` import is often namespace-used).
- Contact details (phone, email, hours) are hard-coded in
  `src/components/Contact.jsx` — a content change, not config;
  the same strings appear in `index.html` head tags, update both.

## What NOT to do

- **Never push to `main` or deploy to production** without the exact
  words **"push to prod"**.
- Do not touch `VirginiaMap.jsx` coordinates unasked — they were
  hand-fitted and reverted once already (git log).
- Do not weaken the `vercel.json` security headers or the SPA
  rewrite (client-side routing breaks without it).
- Do not add a backend, form endpoint, env vars, or secrets — the
  static setup is deliberate. If a task seems to need one, stop and ask.
- Do not trust `README.md` — it is the Vite template, not project docs.
