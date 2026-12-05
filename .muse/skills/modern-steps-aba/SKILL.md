# Modern Steps ABA — Project Skill

Playbook for working in the `modern-steps-aba` repo: the public
marketing site for Modern Steps ABA, an in-home ABA therapy provider
serving Virginia. Static site, no backend, no database, no CMS, no
contact form. Live at https://modernstepsaba.com/ (Vercel).
Repo: `patron29/modern-steps-aba`, branch `main`.

## First: read the repo docs

- `AGENTS.md` (repo root) — working rules, commands, conventions, known
  facts. Read it before touching code.
- `docs/ARCHITECTURE.md` — stack, layout, data flow, prerendering,
  external services, deployment.
- `docs/SETUP.md` — prerequisites, install, first run, troubleshooting.
- `CONTRIBUTING.md` — branch/commit conventions and pre-submit checks.

## Stack (verified)

React 19.2 + Vite 7.2 + React Router 7.11, Tailwind CSS 4.1 (via
`@tailwindcss/vite`), Framer Motion 12, react-icons 5. Vitest 4 +
Testing Library + jsdom. ESLint 9 flat config. Node 20. npm,
`package-lock.json` committed. JavaScript only, no TypeScript.

## Exact commands

```bash
npm install        # install (npm ci in CI)
npm run dev        # dev server (default http://localhost:5173)
npm run build      # vite build + SSR build + node scripts/prerender.mjs
npm run preview    # serve the built dist/
npm test           # vitest run — 16 files, 92 tests
npm run test:watch # vitest watch mode
npm run lint       # eslint .
```

CI (`.github/workflows/ci.yml`, PRs and pushes to `main`, Node 20):
`npm ci` → `npm run lint` → `npm test` → `npm run build`.
All three checks must pass before finishing a task.

## Where things live

- `src/main.jsx` — client entry; hydrates prerendered HTML, falls back
  to fresh render in dev; `ErrorBoundary` wraps `<App />`.
- `src/entry-server.jsx` — SSR entry for prerendering only.
- `src/App.jsx` — route table: 26 routes + `*` catch-all 404.
- `index.html` — shell: canonical, OG/Twitter, JSON-LD, GA4, fonts.
- `scripts/prerender.mjs` — prerendering, sitemap, route-drift guard.
- `src/pages/` — `Home`, `PrivacyPolicy`, `TermsOfService`,
  `ResourcesHub`, `GuidePage`, `services/` (5), `cities/` (14).
- `src/components/` — 17 files: `Navbar`, `Hero`, `Contact`, `Process`,
  `FAQ`, `Services`, `Testimonials`, `Team`, `Footer`, `AreasWeServe`,
  `VirginiaMap`, `TrustBar`, `WhyChooseUs`, `About`,
  `MobileContactButton`, `ErrorBoundary`, `ServiceLayout`, `CityLayout`.
- `src/config/site.js` — **single source of truth** for phone
  `(571) 866-0640`, email `mchoudhary@modernstepsaba.com`, Calendly URL,
  hours, socials, site URL. Change facts here only.
- `src/data/` — `faqs.js` (FAQ section + homepage FAQPage schema),
  `guides.js`.
- `src/test/` — `setup.js`, `helpers.jsx`. Tests live in
  `src/__tests__/`, `src/components/__tests__/`, `src/pages/__tests__/`.
- `public/` — images, `robots.txt`, `llms.txt`, `404.html`.
  No `public/sitemap.xml` — it is generated at build time.
- `vercel.json` — security headers only.

## Conventions

- ES modules, JSX, Tailwind 4 utilities. Brand colors are `@theme`
  tokens in `src/index.css` (`primary`, `cream`, etc.) — use the tokens,
  never hardcode hex in components.
- City/service pages are data-driven: props into `CityLayout` /
  `ServiceLayout`, which default missing array props (`intro`,
  `sections`, `areas`) to `[]`. Keep those defaults.
- Page metadata lives in the `head` map in `scripts/prerender.mjs`
  (authoritative) and in `useEffect` `document.title` calls on some
  pages. Keep them in sync.
- **Navbar solid-state rule** (`src/components/Navbar.jsx`):
  `const isSolid = scrolled || location.pathname !== '/'` — transparent
  only on the homepage at scroll 0, solid white everywhere else. Do not
  simplify it.
- `dist/` and `dist-server/` are build output (gitignored, and
  `dist-server` is ESLint-ignored). Never edit files inside them.

## Common tasks

- **Add a city or service page:** create the page in
  `src/pages/cities/` or `src/pages/services/`, add its `<Route>` in
  `src/App.jsx`, add its title + description to the `head` map in
  `scripts/prerender.mjs`, add a test, then run lint + test + build.
  The build throws `Route drift` if the two route lists disagree.
- **Change a business fact** (phone, email, hours, booking link,
  socials): edit `src/config/site.js` only, then grep `src/` to confirm
  no hardcoded copy remains.
- **Change copy:** edit the component or page directly. Do not add
  unverified claims (ratings, waitlists, coverage, credentials).
- **Change SEO metadata:** edit the `head` map in
  `scripts/prerender.mjs` and the matching page's `document.title` if
  it sets one.
- **Add a test:** put it in the `__tests__/` folder next to what it
  tests and run `npm test`.

## Deployment

Vercel serves static `dist/`. Pushes to `main` deploy; PRs get preview
deployments. `vercel.json` holds headers only — never re-add a
catch-all rewrite.

## Environment and secrets

There are **no environment variables** in this project — no
`process.env` / `import.meta.env` references anywhere. Do not invent
env var names or add `.env` files. Never commit secrets. The GA4 ID in
`index.html` is a public analytics ID, not a secret.

## What NOT to do

- **Do not add a contact form.** Zero `<form>` elements exist by
  design; conversion is call / email / Calendly. Whether to add one is
  the owner's open decision.
- **Do not "fix" the known open items unilaterally:** GA4 firing with
  no consent, the Calendly `/interview` slug (unconfirmed as the
  intended public consultation), the unverified "Rated 5.0 on Google"
  claim in `Testimonials.jsx` (generic Maps search link, not a business
  listing). Flag them to the owner instead.
- **Do not push to GitHub** unless the task explicitly says so. Local
  changes only by default.
- **Do not modify files outside the task's scope**, and never edit
  another agent's in-progress files — check `git status` first.
- Do not edit `dist/` or `dist-server/`, do not re-add a Vercel
  catch-all rewrite, do not add env vars or secrets, and do not
  refactor unrelated code in passing.
