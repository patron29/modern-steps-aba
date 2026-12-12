# Bug analysis prompt — Modern Steps ABA

Diagnose a failure from a report, stack trace, or logs. Fill the
variables, then run the steps in order.

## Variables

- `SYMPTOM`: what goes wrong, with the exact error text or trace.
- `REPRO`: steps or input that trigger it (unknown at first is fine).
- `SCOPE`: files, routes, or sections suspected (narrow as you go).

## Steps

1. **Reproduce.** Get the failure to happen on demand — a failing Vitest
   case, a dev-server (`npm run dev`) page sequence, or a production-build
   (`npm run build` + `npm run preview`) check. No repro, no fix.
2. **Isolate.** Narrow `SCOPE` to the smallest unit that still fails:
   bisect inputs, disable layers (e.g. animation vs. content), read the
   co-located `__tests__/` tests to learn the intended contract.
3. **Contract-check.** Compare actual behavior against the intended
   contract: co-located test expectations, the route map in `src/App.jsx`,
   and the documented behavior in `CLAUDE.md` and `SKILLS.md`. Name the
   exact contract violated. (There is no `docs/architecture/` or
   `docs/guides/` in this repo.)
4. **Fix.** Change only the files the bug needs. No re-architecting,
   renames, or migrations of unrelated wiring as a side effect. Respect
   the protected paths in `.skills/config.yaml` (`VirginiaMap.jsx`
   coordinates, `vercel.json`, `index.html` head).
5. **Verify.** Run the gates from `SKILLS.md` — `npm run test`,
   `npm run build`, and `npm run lint` — plus a targeted re-run of the
   reproduction from step 1. Report each command's result; all gates
   must pass before the fix is submitted.
6. **Record.** If the bug reveals a missing rule, test, or decision,
   add it: a regression test in the co-located `__tests__/`, a rules
   bullet, or an ADR via the adr-generator prompt.
