# AGENTS.md — Modern Steps ABA

Working guide for any agent (or human) making changes in this repo.
Read this before touching code. `README.md` is the human-facing overview;
this file is the working rules.

## What this is

Public marketing site for Modern Steps ABA, an in-home ABA therapy
provider serving Virginia. Static site, no backend, no database, no CMS,
no on-site form. Live at https://modernstepsaba.com/ (Vercel).

## Stack

- React 19.2 + Vite 7.2 + React Router 7.11
- Tailwind CSS 4.1 (via `@tailwindcss/vite`; theme tokens in `src/index.css`)
- Framer Motion 12, react-icons 5
- Vitest 4 + Testing Library + jsdom for tests
- ESLint 9 flat config
- Node 20 (CI pins 20; use the same locally)
- npm, `package-lock.json` committed. JavaScript only — no TypeScript.

## Entry points

- `src/main.jsx` — client entry. Hydrates prerendered HTML when it is
  there, falls back to a fresh render on the dev server. `<App />` is
  wrapped in `ErrorBoundary`.
- `src/entry-server.jsx` — SSR entry used only by the prerender step.
  Renders a route to a string with `StaticRouter`.
- `src/App.jsx` — route table (`AppRoutes`) and the `*` catch-all 404.
- `index.html` — root shell: canonical link, OG/Twitter tags, JSON-LD,
  Google Fonts, GA4 snippet.
- `scripts/prerender.mjs` — per-route prerendering, sitemap generation,
  and the route-drift guard (see below).

## Commands (exact)

| Task | Command |
|---|---|
| Install | `npm ci` (CI) / `npm install` (local) |
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Preview the build | `npm run preview` |
| Tests | `npm test` |
| Tests with coverage limits (what CI runs) | `npm run test:coverage` |
| Tests, watch mode | `npm run test:watch` |
| Lint | `npm run lint` |
| Phone layout (after a build) | `npx playwright install chromium`, then `npm run test:phone` |

`npm run build` is four steps in one:

```text
vite build
  && vite build --ssr src/entry-server.jsx --outDir dist-server
  && node scripts/prerender.mjs
  && node scripts/verify-dist.mjs
```

`scripts/verify-dist.mjs` checks the HTML that ships: every page's title,
description, canonical, og tags, a single h1, real prerendered text, parseable
JSON-LD, a visible homepage headline and menu, and a sitemap that lists exactly
the prerendered pages. Any problem fails the build.

CI (`.github/workflows/ci.yml`, on PRs and pushes to `main`) runs
`npm ci` → `npm run lint` → `npm run test:coverage` → `npm run build`, and a second
job, `phone-layout`, loads every page in Chromium at 360px and 390px wide
and fails if any page scrolls sideways (`e2e/phone-layout.e2e.js`). A change must
pass all four before it is merged.

## How the build works (read before changing routes or SEO)

The site is **statically prerendered**. The build renders all 26 real
routes to HTML in `dist/` (one folder per route, each with `index.html`).
There is no server at runtime; Vercel serves the static output.

- `src/data/pageHead.js` holds `PAGE_HEAD`: one title + description per
  route. `scripts/prerender.mjs` rewrites each page's `<title>`, meta description, canonical
  link, `og:url`, `og:title`, `og:description`, `twitter:title`, and
  `twitter:description` to match that route.
- **Route-drift guard:** the script parses the `<Route path="...">`
  entries out of `src/App.jsx` and throws the build if they do not exactly
  match the prerender route list (the `*` catch-all is excluded). When you
  add or remove a route, update **both** `src/App.jsx` and
  `src/data/pageHead.js`, or the build fails.
- The FAQPage JSON-LD is generated from `src/data/faqs.js` and is appended
  **only** to the homepage. The build throws if it ever appears on another
  route.
- `scripts/structured-data.mjs` adds per-route JSON-LD at prerender time:
  a WebSite node on every page, the city pages' cities as the business's
  `areaServed`, a BreadcrumbList on every page but the homepage, and a
  Service node on service, Virginia city and Northern Virginia pages (not
  Maryland, where services are not offered yet). It derives everything
  from the routes and titles in the `head` map.
- `dist/sitemap.xml` is generated from the same routes map, so it can never
  drift from the pages the build emits.
- `dist/` and `dist-server/` are build output: gitignored, and `dist-server`
  is also in ESLint's `globalIgnores` (linting the generated SSR bundle
  produces false errors). Never edit files in either folder.

## Where things live

- `src/pages/` — page components. `Home`, `PrivacyPolicy`,
  `TermsOfService`, `ResourcesHub`, `GuidePage`, plus `services/` (5 pages)
  and `cities/` (14 pages).
- `src/components/` — shared UI: `Navbar`, `Hero`, `Contact`, `Process`,
  `FAQ`, `Services`, `Testimonials`, `Team`, `Footer`, `AreasWeServe`,
  `VirginiaMap`, `TrustBar`, `WhyChooseUs`, `About`,
  `MobileContactButton`, `ErrorBoundary`, and the route layouts
  `ServiceLayout` / `CityLayout`.
- `src/config/site.js` — **single source of truth** for public business
  facts: phone, email, Calendly URL, hours, social links, site URL.
  Change a fact here, never by editing a component. Verified: no phone or
  email is hardcoded anywhere else in `src/`.
- `src/data/` — `faqs.js` (drives the FAQ section and the homepage
  FAQPage schema), `guides.js` (resource guides).
- `src/utils/scrollToSection.js` — smooth-scroll helper for anchor links.
- `src/test/` — test setup (`setup.js`) and shared helpers (`helpers.jsx`).
- `public/` — static assets: images, `robots.txt`, `llms.txt`, `404.html`
  (served for unmatched paths). There is no `public/sitemap.xml`; the
  sitemap is generated at build time.
- `.github/workflows/ci.yml` — the CI pipeline.

## Conventions

- ES modules, JSX, Tailwind 4 utility classes. Brand colors come from the
  `@theme` tokens in `src/index.css` (`primary`, `primary-dark`,
  `secondary`, `secondary-light`, `mint`, `cream`, `tan`, `line`, `ink`,
  `muted`, `star`); use the tokens, do not hardcode hex values in components.
- City and service pages are data-driven: page components pass props into
  `CityLayout` / `ServiceLayout`. The layouts default missing array props
  to `[]` (`intro`, `sections`, `areas`), so a missing prop renders an
  empty section instead of crashing — keep those defaults.
- Page metadata: titles and descriptions live only in
  `src/data/pageHead.js`. The prerender step and the `usePageHead(path)`
  hook both read it; do not set `document.title` in a page.
- First paint: the hero, navbar and contact button must be visible in the
  prerendered HTML, and so must everything else: no section waits for a
  scroll or for JavaScript. There is no animation library.
- Shared page parts: `PageHeader`, `TextSections`, `CtaBand` and `BookLink`
  in `src/components/`. Use them for a new page instead of copying markup.
- `SegmentedControl.jsx` and the accordion in `FAQ.jsx` are adapted from
  Hairline UI (MIT). Keep the license comments.
- **Navbar solid-state rule** (`src/components/Navbar.jsx`):
  `const isSolid = scrolled || location.pathname !== '/'`. The navbar is
  transparent only on the homepage at scroll position 0; on every other
  page it is solid white. Do not "simplify" this — a transparent navbar on
  a subpage lets the text scrolling under it show through.
- Tests live next to what they test: `src/__tests__/`,
  `src/components/__tests__/`, `src/pages/__tests__/`,
  `src/utils/__tests__/`. 35 test files,
  557 tests (Dec 2026). Coverage limits are in `vite.config.js`: a change that
  leaves code untested fails CI. `src/__tests__/siteRoutes.test.jsx` renders every
  route and checks that every internal link leads to a real page or homepage
  section; `src/__tests__/siteFiles.test.js` covers titles, `vercel.json`,
  `robots.txt`, `llms.txt` and the structured data. New behaviour gets a test in the matching folder.
- Keep the site honest: do not add claims about ratings, waitlists,
  coverage, or credentials that are not verified. See "Known facts" below.

## Environment and secrets

- **There are no environment variables.** No `process.env` or
  `import.meta.env` references exist anywhere in the source. Do not invent
  env var names or add `.env` files.
- There are no secrets in this repo. Never commit one: no API keys, tokens,
  passwords, or private keys. `.env` files are gitignored, but the correct
  move is to not create them at all — the site needs none.
- The Google Analytics 4 measurement ID in `index.html` is a public
  analytics ID, not a secret. It is hardcoded by design.

## Deployment

- Vercel serves the static `dist/` output. `vercel.json` contains security
  headers only — there is deliberately no catch-all rewrite (an old
  `{"source": "/(.*)", "destination": "/"}` rewrite used to soft-404 every
  unknown path to the homepage; it was removed). Do not re-add a rewrite.
- Every push to `main` deploys. PRs get preview deployments.
- `vercel.json` also sets `"trailingSlash": false`, so `/page/` redirects to
  `/page` and each page has one URL (matching its canonical link).
- No deploy-time configuration beyond that and the headers in `vercel.json`.

## Known facts and open decisions (do not "fix" these unilaterally)

- **No contact form, by design (for now).** There are zero `<form>`
  elements in the codebase. The site's conversion path is call, email, or
  the Calendly "Book a Consultation" link. `Process.jsx` step 1 says
  "Call us or book a free consultation through our scheduling link", and
  the FAQ "Ask a Question" button links to `#contact`. Do **not** add a
  form — whether to add one, and with what backend, is an open decision
  for the site owner.
- **GA4 is switched off.** The owner had the `gtag` snippet in `index.html`
  commented out on 2026-12-25, with its paragraph in `PrivacyPolicy.jsx`.
  Switch both on together, and only when the owner says so: the site has no
  consent banner.
- **One testimonial is switched off** in `Testimonials.jsx`, also by the
  owner on 2026-12-25. Only the owner puts it back.
- **"Rated 5.0 on Google" is unverified.** `Testimonials.jsx` asserts it
  and links to a generic Google Maps search, not the business listing.
  Do not repeat the claim in new copy, and do not "fix" the link by
  guessing a listing URL.
- **Calendly slug is `/interview`.** The booking URL is
  `https://calendly.com/mchoudhary-modernstepsaba/interview`, centralised
  in `src/config/site.js`. It is unconfirmed whether that event type is
  the intended public consultation. A swap is a one-line change in
  `site.js` — but only once the owner confirms the correct event.
- **No code splitting (yet).** `App.jsx` statically imports all 26 routes
  into one bundle. `React.lazy()` is a known improvement, not a bug fix.
- **Accessibility:** the skip link is in `App.jsx`; `:focus-visible` and
  reduced motion are handled in `src/index.css`. The place names on the
  Virginia map show on mouse hover only.
- **README** was the stock Vite template; it is being rewritten separately.

## Rules for working here

1. **Change only the files the task needs.** Do not refactor, reformat, or
   "improve" unrelated code in passing.
2. **Never commit secrets.** See "Environment and secrets" above.
3. **Run the checks before finishing:** `npm run lint`, `npm test`,
   `npm run build`. All three must pass.
4. **Never push to GitHub** unless the task explicitly says so. Local
   changes only by default.
5. When adding a route, update `src/App.jsx` **and**
   `src/data/pageHead.js`, and add a test.
   When changing a public business fact, change `src/config/site.js` only.
