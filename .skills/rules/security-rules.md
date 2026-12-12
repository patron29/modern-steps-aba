# Security rules — Modern Steps ABA

This is a pure static frontend: no backend, no database, no env vars,
no secrets, no auth, no payments. Most template controls below do not
apply; each section says exactly what holds instead.

## Data access and privilege split

- Not applicable: there is no data access layer. The Contact section is
  phone/email links plus an embedded Virginia coverage map, not a form
  posting anywhere. Do not add a form endpoint, backend, or store.

## No secrets in the repo

- There are no env vars and no secrets by design (no `.env*` files).
  Never introduce one unasked. If a task genuinely needs configuration,
  stop and ask the owner first.

## Rate limits

- Not applicable: no endpoints exist to rate-limit.

## Secret comparison

- Not applicable: no shared secrets exist.

## Redirects and open redirects

- No login or redirect-parameter flow exists. Client-side routing is
  `react-router-dom` in `src/App.jsx` with only internal routes
  (`/`, `/privacy-policy`, `/terms-of-service`, `*`).

## Webhook / callback verification

- Not applicable: no webhooks or callbacks exist.

## Scheduled-job auth

- Not applicable: no scheduled jobs exist (no `.github/workflows`, no
  `vercel.json` crons).

## Security headers

- Headers set in `vercel.json`, global (`/(.*)`): `X-Content-Type-Options:
  nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security:
  max-age=63072000; includeSubDomains; preload`, `Referrer-Policy:
  strict-origin-when-cross-origin`. Never weaken them.
- Deliberately missing: no Content-Security-Policy. Before adding one,
  verify Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) and
  local `public/images/` assets still load. TODO(owner): decide whether
  a CSP is wanted.

## PII care

- The only personal data in the repo is business contact info hard-coded
  in `src/components/Contact.jsx` and team photos/names in
  `public/images/` and `src/components/Team.jsx` — all intentionally
  public marketing content. Keep it that way: no visitor tracking, no
  analytics identifiers, and no form that collects visitor PII may be
  added unasked.
