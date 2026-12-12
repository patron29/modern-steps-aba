# Coding standards — Modern Steps ABA

Always-on rules for every change. Each convention below points at the
repo file that evidences it.

## Language and strictness

- JavaScript (JSX, no TypeScript): React 19.2 + Vite 7, `"type": "module"`
  (file: `package.json`). No type checker exists — keep prop shapes
  consistent by convention and test rendering.
- Lint gate: `npm run lint` (config: `eslint.config.js`; `dist/` ignored).
  Errors must be zero; warnings must not grow. Note the deliberate
  `no-unused-vars` carve-out ignoring `^[A-Z_]` and `motion` (the
  `motion` import is often namespace-used) — do not "fix" it.
- Change only the files the task needs. No re-architecting, renames, or
  migrations as a side effect.

## Imports and module layout

- No import alias is configured — use relative imports (`./components/...`).
  New page sections go in `src/components/` (one component per section),
  new pages in `src/pages/`, routes in `src/App.jsx`.
- There is no client/server boundary: this is a pure static frontend with
  no backend, no database, no env vars, and no secrets. Do not add a
  backend, form endpoint, env vars, or secrets — the static setup is
  deliberate (if a task seems to need one, stop and ask).

## Domain conventions

Declare each convention the codebase follows, with file evidence:

- **Styling:** JSX + Tailwind utility classes. Shared theme tokens and
  component classes live in `src/index.css` (`@theme` brand colors such as
  `--color-primary: #0d4f3d`, utilities like `bg-tan`, components like
  `btn-primary`, `section-padding`, `container-custom`) — reuse them, do
  not invent parallel ones.
- **Section animation recipe:** `useRef` + Framer Motion `useInView`
  (`{ once: true, margin: '-100px' }`) + `motion.div` fade/slide —
  match it in new sections.
- **Routing:** `react-router-dom` v7 client-side routing in `src/App.jsx`:
  `/` (Home), `/privacy-policy`, `/terms-of-service`, `*` (inline
  `NotFound`). Persistent `Navbar` / `Footer` / `MobileContactButton`
  shell. The `vercel.json` SPA rewrite is required for this routing.
- **Content:** contact details (phone, email, hours) are hard-coded in
  `src/components/Contact.jsx` — a content change, not config. The same
  domain strings appear in `index.html` head tags; update both together.
- **Logging:** no logging convention exists (static marketing site); no
  `console.*` discipline is enforced — keep new client code free of
  debug logging regardless.

## Third-party usage limits

- Client-side only: `react-router-dom`, Framer Motion
  (scroll-triggered section animations), `react-icons`,
  `@tailwindcss/vite`. No SDK runs anywhere except the browser bundle.
- Remote sources are fonts only: Google Fonts `Inter` + `Poppins`
  (see `index.html`); images are local in `public/images/`. Do not add
  other remote-image sources or fonts unasked.
