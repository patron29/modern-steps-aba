# ADR generator prompt — Modern Steps ABA

Draft a new Architecture Decision Record from a proposal. Fill the
variables, then run the steps in order.

Note: this repo has no `docs/adr/` directory yet. The first ADR creates
it (`docs/adr/README.md` index + `docs/adr/NNNN-title.md`).

## Variables

- `PROPOSAL`: the decision to record, in one paragraph.
- `STATUS`: `Proposed` (flip to `Accepted` when agreed).
- `DATE`: today's date, YYYY-MM-DD.
- `NUMBER`: next free ADR number (see step 2).

## Steps

1. Read `CLAUDE.md`, `SKILLS.md`, `src/App.jsx`, `vercel.json`, and
   `index.html` before drafting. Every command, path, number, and header
   in the ADR must come from those files or from source you open — never
   invent; mark anything uncertain as TODO(owner). (Ignore `README.md` —
   it is the stock Vite template, not project docs.)
2. Pick the next free ADR number: highest `NNNN` in the `docs/adr/` index
   plus one, zero-padded to 4 digits (`0001` if the directory is new).
3. Draft the ADR with exactly these sections:
   `Status / Date / Context / Decision / Consequences / Alternatives
   considered`. Status starts as `STATUS`.
4. In Context, describe the forces using real evidence: cite the routes,
   components, `src/index.css` tokens, and `vercel.json` settings involved.
5. In Decision, state the concrete mechanism: which files, routes, or
   config change. For superseding ADRs, name the superseded ADR number
   explicitly.
6. In Consequences, include operational follow-through: setup steps,
   test updates (`__tests__/` files), and doc updates (`CLAUDE.md`,
   `SKILLS.md`) the decision requires.
7. In Alternatives, record at least one rejected option with the reason it
   lost. Do not propose architectures the repo has rejected (check
   existing ADRs first; the static-no-backend setup is deliberate).
8. Add the ADR row to the index in `docs/adr/README.md` and report the
   new file path.
