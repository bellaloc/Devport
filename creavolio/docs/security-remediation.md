# Dependency remediation — 2026-11-30

Evidence: [CI run 46331751944](https://github.com/bellaloc/Devport/actions/runs/46331751944), revision `3f881e7e9a6c1d5df742cbba5c5789743a2a7b5c`. Installation, lint, typecheck, build and responsive tests passed; the final production security gate failed (six high, two moderate findings). Preview success is not security clearance.

| Package | Audit evidence / candidate |
| --- | --- |
| nanoid | GHSA-28wg-ghj8-5hjv; compatible audit fix |
| Next.js | GHSA-7qx7-33qx-rqx2; dry-run proposes 15.5.29; re-audit residual moderate findings |
| nodemailer | GHSA-mm7p-fcc7-pg87 and other advisories; audit proposes 10.6.1, major migration |
| postcss | GHSA-r28c-9q8g-f849; compatible audit fix |
| sharp | GHSA-wq5f-xc86-pv6w; dry-run proposes 0.35.6 |
| source-map-js | GHSA-68fv-2mgg-jv7q; compatible audit fix |
| yaml | GHSA-48c2-rrv3-qjmp; compatible audit fix |
| zod | GHSA-mrhx-c7xc-m3w5; audit proposes 4.6.7, major migration |

## Reproduce on the review branch

From `creavolio`, using Node 22 and a registry-enabled environment:

```sh
npm ci
npm audit --omit=dev --audit-level=high
npm audit fix --dry-run --ignore-scripts --omit=dev --json
npm audit fix --ignore-scripts --omit=dev
```

Review manifest and lockfile diffs. Separately review migration guides and update Nodemailer and Zod (including resolver and type compatibility) rather than applying a blanket forced audit fix. Reinstall with `npm ci`, rerun the audit, typecheck, lint, build and CI browser tests. Test invalid contact inputs, missing configuration and authorized SMTP delivery without exposing credentials. Review remaining moderate findings and applicable authorization, rate limiting and theme licensing before release. Commit manifest and generated lockfile together. Do not weaken the audit gate. PR #1 is nonmergeable and its older Next.js patch is not a substitute for this review.

No package upgrade or remediation is claimed by this document. Production remains blocked until the release checklist is satisfied.
