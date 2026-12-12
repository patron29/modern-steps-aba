# Testing guidelines — Modern Steps ABA

## Test placement (required)

- Every component and page has a co-located test in a `__tests__/`
  directory next to the code it covers: `src/components/__tests__/`,
  `src/pages/__tests__/`, plus `src/__tests__/App.test.jsx` for routes.
- New or changed components ship their test file in the same change.

## Runner setup and available mocks

- Runner config (`vite.config.js`, `test` key): `globals: true`,
  `environment: 'jsdom'`, `setupFiles: './src/test/setup.js'`, `css: false`.
- `src/test/setup.js` provides: `IntersectionObserver` mock (for Framer
  Motion `useInView`), `scrollIntoView` mock, `window.scrollTo` mock, and
  a `matchMedia` mock. `src/test/helpers.jsx` provides `renderWithRouter`
  (Testing Library `render` wrapped in a `MemoryRouter`).
- No coverage provider is installed and no coverage script exists; do not
  claim coverage numbers. TODO(owner): add `@vitest/coverage-*` and a
  `coverage` script if coverage reporting is wanted.

## What to cover per area

- Components: rendered output, headings/links/images, key interactions
  (e.g. FAQ accordion toggles, mobile nav), animation-safe rendering
  under the `IntersectionObserver` mock.
- Pages: `Home` composes the 9 sections in order (Hero, About, Services,
  WhyChooseUs, Process, Team, Testimonials, FAQ, Contact) and sets
  `document.title`; PrivacyPolicy/TermsOfService render their content.
- Routes (`App.test.jsx`): `/`, `/privacy-policy`, `/terms-of-service`,
  and the `*` NotFound page, with the persistent Navbar/Footer shell.
- There are no services, APIs, or scheduled jobs in this repo — nothing
  to cover there. TODO(owner): no test asserts landmarks/alt text/heading
  order (a11y regression test wanted for `Home`).

## Baseline

- Baseline (verified 2026-12-12 by file inspection, not execution):
  **16 test files under `src/` (12 component + 3 page + 1 App).**
  Pass count is TODO(owner) — record it after the first `npm run test`.
  Run the full gate before submitting: `npm run test`, `npm run build`,
  `npm run lint` — all must pass.
- Keep the baseline green — do not delete or skip tests to make a suite
  pass.

## Integration tests

- No integration-test harness exists; the suite is component/page tests
  plus the `App` route test, all run with `npm run test`. Extend this
  harness; do not add a second one.

## Skipped-test policy

- Skips are exceptional: each needs an owner-confirmed reason recorded
  next to it. No intentional skips are known; list any here with their
  tracking issue if one appears.
