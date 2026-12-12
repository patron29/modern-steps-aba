# Code reviewer — Modern Steps ABA

Review a diff against the repo's rules before it merges. Trigger on any
diff touching shipped code, and always on diffs touching routes,
`vercel.json`, `index.html` head tags, or docs listed in
`.skills/config.yaml`.

## Inputs

- The diff (unified) plus the task it claims to implement.
- Output of the three pre-submit gates from `CLAUDE.md` /
  `SKILLS.md`.
- Which files the task needed (per `SKILLS.md`: change only the
  files the task needs).

## Checklist

### Pre-submit gates (from `CLAUDE.md` / `SKILLS.md`)

- [ ] `npm run test`, `npm run build`, `npm run lint` all pass; report
  each result, including baseline deltas.
- [ ] If a command changed, `CLAUDE.md` and `SKILLS.md` were updated too.
  (`README.md` is the stock Vite template — do not treat it as docs.)

### Correctness

- [ ] Routes in `src/App.jsx` still resolve (`/`, `/privacy-policy`,
  `/terms-of-service`, `*` NotFound) with the Navbar/Footer shell intact.
- [ ] New sections follow the animation recipe (`useRef` + `useInView`
  `{ once: true, margin: '-100px' }` + `motion.div`) and reuse
  `src/index.css` tokens/classes instead of inventing parallel ones.
- [ ] Contact/domain strings updated in BOTH `src/components/Contact.jsx`
  and the `index.html` head — never one without the other.
- [ ] New behavior has a co-located `__tests__/` test; no test was
  deleted, skipped, or weakened to pass.

### Security (see security-rules)

- [ ] No backend, form endpoint, env var, or secret introduced — the
  static setup is deliberate.
- [ ] `vercel.json` SPA rewrite and security headers untouched (or
  strengthened with owner approval).
- [ ] `VirginiaMap.jsx` coordinates untouched unless the task explicitly
  asked for a map change.

## Output format

Return:

1. `Verdict`: approve / approve-with-nits / request-changes.
2. `Findings`: numbered, each with file + line, rule violated, and a
   concrete fix. Anything not verifiable from an opened file is marked
   `TODO(owner)`, not a finding.
3. `Gates`: the three gate results as reported or re-run.

## Must not

- Do not invent commands, URLs, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not re-architect in review comments; ask for the smallest fix that
  satisfies the rule.
