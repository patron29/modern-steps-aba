# Modern Steps ABA

Public website of Modern Steps ABA, an in-home ABA therapy provider in
Virginia. Built with React 19, Vite 7, React Router 7, Tailwind CSS 4 and
Vitest, prerendered to static HTML. Live at https://modernstepsaba.com.
Open questions go to the repository owner.

**`main` is production.** Never push or merge to `main`, or deploy, unless
the owner types the exact words "push to prod". See
[deployment](docs/runbooks/deployment.md).

This file is the entry point for AI coding assistants: the table of
contents for everything needed to work in this repository. It links; the
detail lives in the files it points to. Read it first, every session.

## At the start of every session

1. Read [agent conduct](.skills/rules/agent-conduct.md), unless it is
   already loaded, and the rule files below that cover your change before
   you make it.
2. Before editing a file, check `protected` in
   [.skills/config.yaml](.skills/config.yaml).
3. If this work was started in an earlier session, find its handoff in
   [docs/runbooks/handoffs/](docs/runbooks/handoffs/README.md) and use the
   [session-resume](.skills/prompts/session-resume.prompt.md) prompt.

## Commands

```bash
# Install dependencies
npm ci

# Run the project locally, at http://localhost:5173
npm run dev

# Gates: every one must pass before a change is called done
npm test
npm run lint
npm run build
python3 .skills/scripts/validate.py

# Other: serve the build, rerun tests on change
npm run preview
npm run test:watch
```

Run and report the gates with the
[verify-change](.skills/prompts/skills/verify-change/SKILL.md) skill. The
same commands are defined under `commands` and `gates` in
[.skills/config.yaml](.skills/config.yaml).

## Rules: always in force

| Rules | Ids | Covers |
|-------|-----|--------|
| [Agent conduct](.skills/rules/agent-conduct.md) | `AC` | How an assistant works here: grounding, scope, approvals, honest reporting |
| [Coding standards](.skills/rules/coding-standards.md) | `CS` | Style, naming, structure, and this project's conventions |
| [Testing guidelines](.skills/rules/testing-guidelines.md) | `TG` | What a change must prove, and how tests are written |
| [Security rules](.skills/rules/security-rules.md) | `SEC` | Secrets, input, access control, and this project's controls |
| [Documentation rules](.skills/rules/documentation.md) | `DOC` | What gets written down, where, and how it stays true |

## Agents: specialist roles

Run one in a fresh session, or as a subagent, and give it the work rather
than your opinion of the work.

| Agent | Use it to |
|-------|-----------|
| [code-reviewer](.skills/agents/code-reviewer.md) | Review a diff before it is submitted |
| [security-auditor](.skills/agents/security-auditor.md) | Look for vulnerabilities, leaked secrets and risky dependencies |

## Prompts: task starters

| Prompt | Use it to |
|--------|-----------|
| [bug-analysis](.skills/prompts/bug-analysis.prompt.md) | Find the cause of a failure and fix it with a test |
| [adr-generator](.skills/prompts/adr-generator.prompt.md) | Record a significant decision |
| [session-handoff](.skills/prompts/session-handoff.prompt.md) | Write down where unfinished work stands |
| [session-resume](.skills/prompts/session-resume.prompt.md) | Continue from a handoff |

## Skills: procedures loaded when needed

| Skill | Use it when |
|-------|-------------|
| [verify-change](.skills/prompts/skills/verify-change/SKILL.md) | Finishing any change |
| [dependency-upgrade](.skills/prompts/skills/dependency-upgrade/SKILL.md) | Updating packages or answering a security advisory |
| [skill-authoring](.skills/prompts/skills/skill-authoring/SKILL.md) | Adding or changing a rule, agent, prompt or skill |

## Documents

| Read | For |
|------|-----|
| [README.md](README.md) | What the project is and how to run it |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the site is built, prerendered and laid out |
| [docs/SETUP.md](docs/SETUP.md) | Setting up, and what common build errors mean |
| [docs/runbooks/deployment.md](docs/runbooks/deployment.md) | Going live, checking it and taking it back |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to propose and submit a change |
| [CHANGELOG.md](CHANGELOG.md) | What changed, release by release |
| [docs/adr/](docs/adr/README.md) | Why significant decisions were made |
| [docs/runbooks/handoffs/](docs/runbooks/handoffs/README.md) | Where unfinished work stands |

## Keeping this system working

How the pieces fit, how to add to them, and what each validator check means
is in [.skills/README.md](.skills/README.md). After changing anything under
`.skills/`, run `python3 .skills/scripts/sync.py` and then the validator.
