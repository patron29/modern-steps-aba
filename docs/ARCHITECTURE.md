# Architecture — Modern Steps ABA

## Overview

Public marketing site for Modern Steps ABA, an in-home ABA therapy
provider serving Virginia. The site is a **statically prerendered**
single-page React app: at build time every route is rendered to plain
HTML, and at runtime Vercel serves those files with no server, no
database, and no backend of any kind. The client bundle hydrates the
prerendered HTML in the browser.

Live: https://modernstepsaba.com/
Repo: `patron29/modern-steps-aba` (public), default branch `main`.

## Stack

| Layer | Choice |
|---|---|
| Language | JavaScript (JSX, ES modules, `"type": "module"`). No TypeScript. |
| Framework | React 19.2, React Router 7.11 |
| Build | Vite 7.2 (`@vitejs/plugin-react`, `@tailwindcss/vite`) |
| Styling | Tailwind CSS 4.1; brand tokens in `src/index.css` (`@theme`) |
| Animation | Framer Motion 12 |
| Icons | react-icons 5 |
| Tests | Vitest 4 + Testing Library (jest-dom, user-event) + jsdom |
| Lint | ESLint 9 flat config (`eslint.config.js`) |
| Package manager | npm, `package-lock.json` committed |
| Hosting | Vercel, static `dist/` output |
| Runtime | Node 20 (pinned in CI) |

## Folder layout

```text
.
├── index.html                  Root HTML shell (canonical, OG/Twitter, JSON-LD, GA4, fonts)
├── vite.config.js              react + tailwind plugins; vitest jsdom config
├── eslint.config.js            ESLint 9 flat config
├── vercel.json                 Security headers only (no rewrites)
├── public/                     Static assets: images, robots.txt, llms.txt, 404.html
├── scripts/
│   └── prerender.mjs           Per-route prerendering, sitemap, route-drift guard
├── src/
│   ├── main.jsx                Client entry: hydrate or render, ErrorBoundary wraps App
│   ├── entry-server.jsx        SSR entry for prerendering (StaticRouter)
│   ├── App.jsx                 Route table (27 routes + "*" catch-all 404)
│   ├── index.css               Tailwind import + @theme brand tokens + focus styles
│   ├── config/site.js          Phone, email, Calendly, hours, socials
│   ├── data/                   faqs.js, guides.js, pageHead.js
│   ├── utils/                  scrollToSection.js, usePageHead.js
│   ├── components/             18 shared components incl. Navbar, Hero, Contact,
│   │                           Process, FAQ, ServiceLayout, CityLayout, ErrorBoundary
│   ├── pages/                  Home, PrivacyPolicy, TermsOfService, ResourcesHub,
│   │                           GuidePage, Maryland, services/ (5), cities/ (14)
│   ├── __tests__/              App.test.jsx, pageHead.test.jsx
│   ├── components/__tests__/   12 test files
│   ├── pages/__tests__/        4 test files
│   └── test/                   setup.js, helpers.jsx
└── .github/workflows/ci.yml    npm ci → lint → test → build (Node 20)
```

## Data flow

There is no server-side data flow and no API. All content is static:

1. **Business facts** live in `src/config/site.js` (`PHONE_DISPLAY`,
   `PHONE_HREF`, `EMAIL`, `CALENDLY_URL`, `HOURS_SHORT`, social URLs,
   `SITE_URL`). Components import them from there. A few files hold copies:
   see rule CS-22 in `.skills/rules/coding-standards.md`.
2. **FAQs** live in `src/data/faqs.js`. They render the FAQ section and
   also generate the homepage FAQPage JSON-LD at prerender time.
3. **Guides** live in `src/data/guides.js` and drive the Resources hub
   and `GuidePage`.
4. **City and service pages are data-driven.** Each page component passes
   props (`intro`, `sections`, `areas`, `faqs`) into `CityLayout` or
   `ServiceLayout`, which render the shared page shape. The layouts
   default missing array props to `[]`, so a missing prop renders an
   empty section rather than crashing on `.map`.
5. **Page metadata** lives in `src/data/pageHead.js`. The prerender step writes
   it into each page's HTML, and the `usePageHead` hook sets it again
   after client-side navigation.

## Rendering and prerendering

`npm run build` runs three steps:

```text
vite build
  && vite build --ssr src/entry-server.jsx --outDir dist-server
  && node scripts/prerender.mjs
```

1. `vite build` produces the client bundle in `dist/`.
2. The SSR build compiles `src/entry-server.jsx` into `dist-server/`
   (gitignored; also ignored by ESLint so the generated bundle is never
   linted).
3. `scripts/prerender.mjs` imports `render` from the SSR bundle and, for
   each of the 27 routes, injects the rendered HTML into
   `dist/index.html`, rewrites the per-route `<title>`, meta description,
   canonical link, `og:url`, `og:title`, `og:description`,
   `twitter:title`, and `twitter:description`, and writes the result to
   `dist/<route>/index.html` (homepage to `dist/index.html`).

### Guards built into the prerender step

- **Route-drift guard.** The script extracts the `<Route path="...">`
  entries from `src/App.jsx` and throws the build if they do not exactly
  match the routes in `src/data/pageHead.js`. The `*` catch-all is excluded (it is not a
  real URL). Adding a route means updating both files.
- **FAQPage guard.** The FAQPage JSON-LD (generated from
  `src/data/faqs.js`) is appended only to `/`. The build throws if it
  ever appears on another route.
- **Sitemap.** `dist/sitemap.xml` is generated from the same routes map,
  so it can never drift from the pages the build emits. There is no
  `public/sitemap.xml`.
- **Injection check.** The build throws if the rendered HTML fails to
  inject into the template for a route, or if the JSON-LD block is
  missing.

### Client runtime

`src/main.jsx` hydrates the prerendered HTML when the root element
already has children (the normal case) and falls back to a fresh render
on the dev server. `<App />` is wrapped in `ErrorBoundary`, which shows
a friendly fallback with a `tel:` link and a Reload button. Unmatched
paths render the client-side `NotFound` route; Vercel serves
`public/404.html` for paths with no static file.

### Known limitations

`App.jsx` statically imports all 27 routes, so the whole site ships in
one bundle — there is no `React.lazy()` code splitting yet.

Reduced motion is respected (`MotionConfig` in `src/App.jsx`) and focus
styles are in `src/index.css`. There is no skip link yet, and the pulsing dot on
the mobile contact button ignores the reduced-motion setting.

## External services

| Service | Use | Notes |
|---|---|---|
| Calendly | "Book a Consultation" links | External link only; URL in `src/config/site.js`. Changing it is the owner's decision. |
| Google Analytics 4 | Page analytics | `gtag` snippet in `index.html`. The ID is public, not a secret. Changing it is the owner's decision. |
| Google Fonts | Inter + Poppins | Loaded from Google Fonts in `index.html`. |
| Phone / email | Contact | `tel:5718660640`, `mchoudhary@modernstepsaba.com`, via `src/config/site.js`. |

There is no backend, no form service, no CMS, no database, and no
environment variables. The site has **no contact form**: there are zero
`<form>` elements in the codebase, and conversion runs through call,
email, or Calendly.

## Deployment

- **Target:** Vercel, static `dist/` output.
- **Config:** `vercel.json` sets security headers only
  (`X-Content-Type-Options`, `X-Frame-Options`, HSTS,
  `Referrer-Policy`, `Permissions-Policy`). There is deliberately no
  catch-all rewrite — an old `{"source": "/(.*)", "destination": "/"}`
  rewrite used to soft-404 every unknown path to the homepage.
- **Flow:** pushes to `main` deploy; PRs get preview deployments. Steps,
  checks and rollback: [runbooks/deployment.md](runbooks/deployment.md).
- **CI:** `.github/workflows/ci.yml` runs on PRs and pushes to `main`:
  `npm ci` → `npm run lint` → `npm test` → `npm run build` on Node 20.
