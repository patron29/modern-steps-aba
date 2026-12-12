# Modern Steps ABA

Marketing website (React 19 + Vite + Tailwind 4) for a Virginia-based in-home ABA therapy provider. Deploys to Vercel.

## Deployment rule — CRITICAL

**`main` is production.** Vercel auto-deploys `main` on push.

- **NEVER push to `main` or deploy to production** unless the user types the exact words **"push to prod"**.
- All work happens on feature branches (e.g. `feature/xyz`), never directly on `main`.
- Pushing a feature branch is fine — Vercel builds a private **preview URL** for it that production visitors never see. Only merging/pushing to `main` reaches real users.
- When work is ready, stop and let the user review the preview. Wait for "push to prod" before touching `main`.

## Dev workflow

1. Create/checkout a feature branch off `main`.
2. Develop; test locally with `npm run dev` (http://localhost:5173).
3. Commit to the branch. Push the branch to get a Vercel preview URL.
4. User reviews. Only on "push to prod" do we merge to `main`.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run test` — Vitest test suite
- `npm run lint` — ESLint

## Structure

- `src/components/` — feature components (Hero, Services, VirginiaMap, etc.), tests in `__tests__/`
- `src/pages/` — Home, PrivacyPolicy, TermsOfService
- `src/App.jsx` — routes
