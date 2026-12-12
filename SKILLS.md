# SKILLS.md — Modern Steps ABA skills system index

Marketing website for Modern Steps ABA, a Virginia-based in-home ABA therapy provider (React 19 + Vite 7 + Tailwind v4, static frontend). Live at https://modernstepsaba.com.
Start here, then read the rules in `.skills/rules/` before editing.
Think of this file as the table of contents: the entry point to
everything an agent needs for this repo.

`main` is production — Vercel auto-deploys it. Never push to `main`
or deploy to production unless the user types the exact words
**"push to prod"** (see `CLAUDE.md`).

## What `.skills/` holds

- [`.skills/config.yaml`](.skills/config.yaml) — system config: project and
  version, inventory of rules/agents/prompts paths, pre-submit gates,
  schedules, and protected paths.
- [`.skills/rules/`](.skills/rules) — always-on working rules (see below).
- [`.skills/agents/`](.skills/agents) — task agents:
  - [code-reviewer](.skills/agents/code-reviewer.md) — review gate
  - [test-generator](.skills/agents/test-generator.md) — test author
  - [refactor-specialist](.skills/agents/refactor-specialist.md) — safe refactors
  - [security-auditor](.skills/agents/security-auditor.md) — security checklist audit
- [`.skills/prompts/`](.skills/prompts) — reusable prompts:
  - [adr-generator](.skills/prompts/adr-generator.prompt.md) — draft a new ADR
  - [bug-analysis](.skills/prompts/bug-analysis.prompt.md) — diagnose a bug
  - [modern-steps-aba](.skills/prompts/skills/modern-steps-aba.md) — project-level skill playbook

## How rules, agents, and prompts are used

- **Rules** apply to every change: follow
  [coding-standards](.skills/rules/coding-standards.md),
  [testing-guidelines](.skills/rules/testing-guidelines.md), and
  [security-rules](.skills/rules/security-rules.md) before editing, and
  re-check the protected paths in `.skills/config.yaml` before submitting.
- **Agents** are picked per task: a content/section change gets code-reviewer
  plus test-generator for its test; a header/deploy-config touch gets
  security-auditor; cleanup gets refactor-specialist. Open the agent file,
  follow its checklist, and report in its output format.
- **Prompts** are copy-in starters for recurring jobs: fill the variables
  at the top of the prompt file, then run its steps in order.

## Exact commands

```bash
npm ci                 # install dependencies (package-lock.json exists)
npm run dev            # dev server at http://localhost:5173
npm run build          # production build (outputs to dist/)
npm run preview        # serve the production build locally
npm run test           # full test suite, single run (16 test files; pass count TODO(owner))
npm run test:watch     # watch mode
npm run lint           # lint — errors fail, warnings do not
```

No coverage script exists (`vitest` has no coverage provider installed).
Before submitting any change, run `npm run test`, `npm run build`, and
`npm run lint` — all three must pass.

## Links

Rules:

- [coding-standards](.skills/rules/coding-standards.md)
- [testing-guidelines](.skills/rules/testing-guidelines.md)
- [security-rules](.skills/rules/security-rules.md)

Agents and prompts:

- [code-reviewer](.skills/agents/code-reviewer.md)
- [test-generator](.skills/agents/test-generator.md)
- [refactor-specialist](.skills/agents/refactor-specialist.md)
- [security-auditor](.skills/agents/security-auditor.md)
- [adr-generator](.skills/prompts/adr-generator.prompt.md)
- [bug-analysis](.skills/prompts/bug-analysis.prompt.md)
- [modern-steps-aba project skill](.skills/prompts/skills/modern-steps-aba.md)

Repo docs:

- [SKILLS.md](SKILLS.md) — this index, read first
- [CLAUDE.md](CLAUDE.md) — deployment rule, dev workflow, structure
- [README.md](README.md) — stock Vite template; describes nothing about this project, ignore it

There is no `CONTRIBUTING.md`, `CHANGELOG.md`, or `docs/` directory in this
repo. The operational companion skill lives at
`.muse/skills/modern-steps-aba/SKILL.md` (read-only; do not edit it from
skills workflows).
