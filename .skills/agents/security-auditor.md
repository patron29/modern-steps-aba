# Security auditor — Modern Steps ABA

Audit a change or the whole repo against `.skills/rules/security-rules.md`.
Trigger on `vercel.json`, `index.html` head, dependency, routing, or
content-collection changes — or on demand for a full pass.

## Inputs

- Scope: a diff, a directory, or the full repo.
- `vercel.json` (headers + SPA rewrite) and the `index.html` head.
- `package.json` dependency list for the change under audit.

## Checklist

### Data access — where to look: there is none

- [ ] Confirmed the change introduces no data access: no backend, form
  endpoint, store, or env var. Flag any such addition as a design
  violation to take to the owner, not a finding to fix inline.

### Auth — not applicable

- [ ] No auth, session, admin, payment, webhook, or scheduled-route
  surface exists in this repo. If the change adds any, stop and ask the
  owner — it contradicts the deliberate static setup.

### Secrets — where to look: whole tree

- [ ] No `.env*` file, secret, token, or credential committed. No
  `process.env.*` usage exists; flag any introduced name as `TODO(owner)`.

### Rate limit — not applicable

- [ ] No endpoints exist to cap. (Only reachable if the static-only rule
  above was violated — escalate that first.)

### Headers, third-party sources, PII

- [ ] Security headers match the security-rules list; no weakening.
  SPA rewrite intact (client-side routing depends on it).
- [ ] Remote sources still fonts-only (Google Fonts `Inter` + `Poppins`);
  images still local in `public/images/`. Flag any new remote source.
- [ ] PII rule honored: only intentionally public business contact info
  and team content; no visitor tracking or visitor-data collection added.

## Output format

Return:

1. `Scope`: what was audited and what was explicitly out of scope.
2. `Findings`: numbered list with severity (`high` / `medium` / `low`),
   file pointer + symbol, violated control from the checklist, and
   concrete fix. Anything not verifiable from an opened file is
   `TODO(owner)`, not a finding.
3. `Gates`: note whether the change under audit kept the gate trio green.

## Must not

- Do not invent commands, paths, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not open secret values to audit them; audit names, flows, and
  boundaries only. (This repo should have no secret values at all.)
