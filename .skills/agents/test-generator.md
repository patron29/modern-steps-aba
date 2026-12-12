# Test generator — Modern Steps ABA

Author or extend the test suite for a change. Trigger when behavior is
added or fixed, or when asked to close a named coverage gap.

## Inputs

- The behavior to cover and the files that implement it.
- The Vitest invocation to verify with: `npm run test` (full suite),
  plus watch mode `npm run test:watch` — all from `SKILLS.md`.

### Conventions (from `SKILLS.md` / `CLAUDE.md` / `vite.config.js`)

- [ ] Tests are co-located in `__tests__/` next to the code they cover,
  using relative imports (no alias is configured).
- [ ] Use only the mocks `src/test/setup.js` provides
  (`IntersectionObserver`, `scrollIntoView`, `window.scrollTo`,
  `matchMedia`) and the `renderWithRouter` helper from
  `src/test/helpers.jsx`; list any new mock needed as `TODO(owner)`
  instead of inventing one.
- [ ] Runner settings from `vite.config.js` are respected (`globals`,
  `jsdom`, `css: false`).

### Target known thin spots

- [ ] `Home` a11y assertions: landmarks, alt text, heading order
  (commit `bef90ec` improved a11y but no test pins it).
- [ ] Route coverage in `src/__tests__/App.test.jsx` for any new route.
- [ ] Interactive states: FAQ toggles, mobile nav, hover/focus styles
  that carry meaning.
- [ ] Intentionally skipped tests: none are known — do not introduce a
  skip; add coverage around hard cases instead.

### Verification

- [ ] Ran the narrowest applicable test invocation first, then the full
  suite; report the baseline delta honestly.
- [ ] `npm run build` and `npm run lint` still pass when the change
  affects shipped code.

## Output format

Return:

1. `Files`: list of created/edited test paths (co-located).
2. `Coverage`: behavior now covered, per file, and what remains thin.
3. `Gates`: full-suite result plus baseline delta.

## Must not

- Do not invent commands, URLs, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not delete, skip, or weaken existing tests to make a suite pass.
