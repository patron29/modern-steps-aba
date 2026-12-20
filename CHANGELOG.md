# Changelog

Every change a user or operator could notice is recorded here, newest
first. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Add new entries under `[Unreleased]`, in the group they belong to: Added,
Changed, Deprecated, Removed, Fixed or Security.

## [Unreleased]

### Changed

- New look for every page: larger text, one typeface, flat brand colours, and
  the family photo from the share card at the top of the homepage. The wording
  is the same, apart from the small labels above some headings, which are gone.
- Phones get a bar with "Call" and "Contact us" instead of a floating button.
- All four reviews show at once instead of one at a time.
- The Virginia map moved from the contact section to "Areas We Serve".

### Removed

- Scroll animations, and the `framer-motion` package they needed.

### Fixed

- Headings in the footer and in the green boxes were dark green on green.
- Two photos in the About section had each other's description.

### Added

- The agent system from agentic-scaffold 2.2.0: `SKILLS.md` as the single
  entry point for AI coding assistants, the rules, agents, prompts and
  skills under `.skills/`, the `docs/` tree, adapters for each assistant,
  and a validator that checks the whole system is consistent.
