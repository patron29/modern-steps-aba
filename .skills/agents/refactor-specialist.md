# Refactor specialist — Modern Steps ABA

Refactor in small, behavior-preserving steps. Trigger on cleanup,
dead-code removal, renames, extraction, or dependency updates. Never
re-architect, rename, or migrate frameworks as a side effect (per
`SKILLS.md`).

## Inputs

- The refactor goal and the files in scope.
- The tests that pin current behavior (they must pass before and after).

## Checklist

### Protected files (see `.skills/config.yaml`)

- [ ] No protected path was touched (`VirginiaMap.jsx` coordinates,
  `vercel.json`, `index.html` head). If the refactor cannot proceed
  without touching one, stop and ask the owner.

### Preserve contracts

- [ ] Routes and their elements in `src/App.jsx` are unchanged
  (`/`, `/privacy-policy`, `/terms-of-service`, `*` NotFound).
- [ ] Section order on `Home` and the Navbar/Footer shell are unchanged.
- [ ] `src/index.css` token/class names consumed by components keep
  working; extraction (e.g. contact details to one module) keeps
  rendered output byte-identical.
- [ ] No money, date-range, state-machine, API-shape, or rate-limit
  contracts exist in this repo — nothing to preserve there; do not
  invent any.

### Hygiene

- [ ] No `.env` file, env var, secret, token, or credential content
  introduced or recorded anywhere — the repo has none by design.
- [ ] Docs touched only where behavior they describe changed
  (`CLAUDE.md`, `SKILLS.md` — never the stock `README.md` as if it
  were project docs).

### Verification

- [ ] Full gate trio passes: `npm run test`, `npm run build`,
  `npm run lint`; report each result.

## Output format

Return:

1. `Steps`: the ordered refactor steps taken (each step test-green).
2. `Contracts`: which preserved contracts were exercised and how.
3. `Gates`: the three gate results.

## Must not

- Do not invent commands, paths, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not bundle behavior changes into a refactor; split them into a
  separate change.
