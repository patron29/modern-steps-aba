# Modern Steps ABA

Marketing website for Modern Steps ABA, a Virginia-based provider of in-home ABA therapy. Built with React 19, Vite 7, Tailwind CSS 4, and React Router 7. Deployed to Vercel.

## Prerequisites

- Node.js (version pinned by your environment; Vite 7 requires Node 20+)
- npm

## Install and run

```bash
npm ci            # install dependencies from package-lock.json
npm run dev       # start the dev server at http://localhost:5173
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run the Vitest suite once (`vitest run`) |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run lint` | Run ESLint |

## Project structure

- `src/components/` — feature components (Hero, Services, VirginiaMap, etc.); tests in `__tests__/`
- `src/pages/` — Home, PrivacyPolicy, TermsOfService
- `src/App.jsx` — routes
- `src/test/` — Vitest setup and render helpers

## Deployment

The site is linked to Vercel (see `.vercel/project.json`, project `modern-steps-aba`) and uses `vercel.json` for the SPA rewrite and security headers. Pushes to the production branch deploy via Vercel; other branches get preview deployments. No environment variables are required — the app reads no `VITE_*` or other env vars.
