---
name: jd-engineering-control-center
description: "Design a private engineering control center, owner-only diagnostics and safe database administration."
---

# JOUW DRIVER — engineering control center

## When to use
Design a private engineering control center, owner-only diagnostics and safe database administration. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `AGENTS.md`
- `docs/INDEPENDENT_DATABASE_AR.md`
- `docs/OPERATIONS_AR.md`
- `src/lib/api-utils.ts`
- `src/lib/admin-mfa.ts`
- `migrations/`

## Workflow and invariants
The independent owner-only Control Center and inline PostgreSQL editor are historical requested features, not verified in this source inventory. First locate any existing implementation and define isolated access boundary; default read-only, scoped views with redaction, MFA, audit and timeout. If write editing is requested use allowlisted tables/columns, typed validation, row/version precondition, preview/diff and explicit approval; no arbitrary SQL, secret fields, financial history edits or broad production credentials. Prefer normal domain APIs and preserve tenant invariants. Require staging and backup evidence before any production mutation.

## Verification
Test cross-role and cross-company denial, audit redaction, invalid schema, optimistic conflicts, transaction rollback and read-only defaults on synthetic DB; do not connect to real database for documentation.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
