# Modern Steps ABA

Website for Modern Steps ABA, an in-home ABA therapy provider serving families across Virginia. Live at https://modernstepsaba.com.

## What it is

A statically prerendered React site: 26 pages (home, services, city pages, resources, privacy, terms) built with React 19 + Vite 7 + React Router 7 and Tailwind CSS 4. There is no backend. The site is hosted on Vercel and deploys automatically from `main`.

Contact facts (phone, email, booking link, socials) live in one place, `src/config/site.js`. Change a fact there and every component that uses it updates.

## Getting started

Requires Node 20+.

```bash
npm ci        # install dependencies
npm run dev   # start the dev server
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build, SSR build, then prerender (`scripts/prerender.mjs`) |
| `npm run preview` | Serve the production build locally |
| `npm test` | Vitest test suite (24 files, 318 tests) |
| `npm run lint` | ESLint |

CI (`.github/workflows/ci.yml`) runs `npm ci` → lint → test → build on every PR and push to `main`.

## How the build works

`npm run build` runs `vite build`, then a server build, then `node scripts/prerender.mjs` and `node scripts/verify-dist.mjs`. The prerender step prerenders every route in `src/App.jsx` to static HTML in `dist/` and generates `dist/sitemap.xml`. The prerender script also rewrites per-route canonical links and meta tags, and throws the build if the routes in `App.jsx` drift from the prerender route list.

## Structure

- `src/pages/` — page components (home, services ×5, cities ×14, resources, guides, privacy, terms)
- `src/components/` — shared UI (Navbar, Hero, Contact, Process, FAQ, ServiceLayout, CityLayout, ErrorBoundary, …)
- `src/config/site.js` — single source of truth for phone, email, Calendly link, socials, hours
- `src/data/` — FAQs and guides content
- `scripts/prerender.mjs` — prerendering, sitemap, per-route meta/canonical handling

## Booking

There is no on-site contact form. Visitors book a free consultation through Calendly or call (571) 866-0640, Mon–Fri, 8am–6pm. Contact email: mchoudhary@modernstepsaba.com.
