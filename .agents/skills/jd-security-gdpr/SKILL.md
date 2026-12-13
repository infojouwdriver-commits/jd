---
name: jd-security-gdpr
description: "Secure authentication, authorization, privacy, GDPR export/deletion and secret handling."
---

# JOUW DRIVER — security gdpr

## When to use
Secure authentication, authorization, privacy, GDPR export/deletion and secret handling. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `SECURITY_REVIEW_AR.md`
- `SECURE_SETUP_AR.md`
- `src/lib/api-utils.ts`
- `src/lib/auth.ts`
- `src/lib/security-session.ts`
- `src/lib/admin-mfa.ts`
- `src/lib/account-export-pdf.ts`
- `src/app/admin/account-deletions/page.tsx`

## Workflow and invariants
Enforce tenant scope and server-side role/MFA checks on every sensitive route; validate inputs and protect CSRF/origins, session rotation and rate limits. Treat deleted-account retention and five-year business record request as policy needing legal scope verification; distinguish necessary accounting retention from unrelated personal data. Authenticate exports, minimize data and redact secrets; never include private credentials in PDF or logs. No live user deletion/export or account changes during tests. Consult current applicable requirements for legal statements.

## Verification
pnpm test:security; pnpm test:http-security; pnpm test:mfa; tests/account-deletion-database.test.mjs, tests/account-export-pdf.test.mjs, tests/portal-access.test.mjs, tests/portal-origin.test.mjs.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
