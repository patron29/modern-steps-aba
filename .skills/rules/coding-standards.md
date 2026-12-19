# Coding standards

Style, naming and the habits that keep this codebase easy to change. The
first section holds for any language. The last section is where this
project records its own conventions.

## Style and naming

- **CS-01** — The formatter and linter configuration in the repository is
  the authority on style. Run them; do not argue with them, and do not
  hand-format against them.
- **CS-02** — Match the file you are in: its naming, its layout, its error
  handling, its test style. Consistency with neighbours beats personal
  preference.
- **CS-03** — Name things for what they mean in the problem, not for their
  type or their history. Spell words out. Use the unit in the name when a
  number has one (`timeoutMs`, `price_cents`).
- **CS-04** — Never weaken a compiler, type-checker or linter setting. A
  suppression is a last resort, covers one line, and carries a comment
  saying why it is safe.

## Structure

- **CS-05** — A function does one thing. Keep decisions (pure code) apart
  from actions (network, disk, clock, database) so the decisions can be
  tested without the actions.
- **CS-06** — Check data where it enters the system: requests, files,
  environment, third-party responses. Check its type, its size and its
  range. Past that boundary, trust the types.
- **CS-07** — Handle an error where something useful can be done about it.
  Never swallow one. An empty `catch` or a bare `except` needs a comment
  that says why ignoring it is correct.
- **CS-08** — Anything that can be retried or delivered twice must be safe
  to run twice. A check followed by a write on shared state needs a guard:
  a unique constraint, a transaction or a conditional update.
- **CS-09** — Set a timeout on every call that leaves the process.
- **CS-10** — Configuration comes from the environment or a config file,
  never from constants scattered through the code. No value that differs
  between environments is hard-coded.

## Values that are easy to get wrong

- **CS-11** — Money that is charged or stored is an integer count of the
  smallest unit (cents), with its currency. Never floating point. Formatting
  happens at display time only.
- **CS-12** — Store instants in UTC and convert at the edge. Name the time
  zone whenever a calendar date depends on one. Ranges are half-open: start
  included, end excluded.
- **CS-13** — Build SQL, shell commands, HTML and file paths with the
  library's safe interface (parameters, argument lists, escaping, path
  joins), never by gluing strings together (see SEC-04).

## Hygiene

- **CS-14** — No dead code, commented-out code, debug output or stray
  `TODO` without an owner in a commit.
- **CS-15** — A comment says why, not what. When you change code, fix or
  delete the comments it makes untrue.
- **CS-16** — Add a dependency only when the standard library and existing
  dependencies cannot reasonably do the job. Say why in the commit message.
  Commit the lockfile, or pin exact versions where there is none.
- **CS-17** — Logs carry a scope and an identifier, never a secret and never
  personal data (see SEC-12).
- **CS-18** — Do not change a public interface (an API route, a command, a
  file format, a database column other code reads) without updating every
  caller and recording it in `CHANGELOG.md`.

## This project's conventions

- **CS-19** — JavaScript with JSX and ES modules, no TypeScript
  (`package.json`). Imports are relative; there is no alias. ESLint is set up
  in `eslint.config.js`; `motion` is exempt from the unused-variable rule on
  purpose.
- **CS-20** — Keep the site honest. Never add or strengthen a claim about
  ratings, waiting lists, insurance, licences, credentials, ages or results
  that the owner has not supplied. Do not copy an existing claim into new text.
- **CS-21** — A route is listed in `src/App.jsx` and in
  `src/data/pageHead.js`; `scripts/prerender.mjs` stops the build when they
  differ. A new page also gets a test and a line in `public/llms.txt`, and is
  linked from `src/components/Footer.jsx`. The sitemap follows by itself.
- **CS-22** — Phone, email, hours, booking link and social links come from
  `src/config/site.js`. Copies exist in `index.html`, `public/llms.txt`,
  `public/404.html` and `src/data/faqs.js`, and several components and pages
  spell out the hours. After a change, search the repository for the old value.
- **CS-23** — Titles and descriptions live only in `src/data/pageHead.js`.
  Pages call `usePageHead(path)`; never set `document.title` in a page.
- **CS-24** — City and service pages pass their text to `CityLayout` or
  `ServiceLayout`. Keep the `[]` defaults there: a missing list leaves a
  section empty instead of breaking the page.
- **CS-25** — `vercel.json` has no catch-all rewrite. An earlier one answered
  every unknown address with the homepage. Unknown addresses get
  `public/404.html`.
- **CS-26** — The hero, navbar and contact button are visible in the
  prerendered HTML (`initial={false}`). Sections that fade in on scroll rely
  on the rule at the end of `src/index.css` until `App` adds `hydrated`. New
  sections fade in the same way: `useInView` with `once: true`.
- **CS-27** — The navbar is transparent only at the top of the homepage
  (`isSolid` in `src/components/Navbar.jsx`). Elsewhere its white text would
  be unreadable, so do not simplify the condition.
- **CS-28** — Use the colour tokens and shared classes in `src/index.css`;
  do not add new hex colours to components.
- **CS-29** — `dist/` and `dist-server/` are build output. Never edit them.
