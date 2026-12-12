---
name: jd-postgresql
description: "Design database schemas, migrations, tenant-safe queries, backups and recovery."
---

# JOUW DRIVER — postgresql

## When to use
Design database schemas, migrations, tenant-safe queries, backups and recovery. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `migrations/`
- `schema/`
- `app.sql`
- `scripts/apply-release.mjs`
- `scripts/database-readiness.mjs`
- `docs/DATABASE_IMPORT_AR.md`
- `docs/INDEPENDENT_DATABASE_AR.md`
- `deploy/backup.sh`

## Workflow and invariants
Inspect authoritative migration ordering and deployed schema separately. Use additive compatible migrations with transactions, constraints and tenant-scoped policies/RPC; preserve historic records and immutable financial snapshots. Never issue destructive live SQL, disable access controls or use production for tests. Use synthetic PostgreSQL/PostgREST stack; document backup, rollback/forward strategy and verify restore before risky rollout. No real dumps or data in git or Graphify. Any retention/deletion policy must be reconciled with law and signed requirements.

## Verification
tests/run-database-stack.mjs, tests/independent-schema.test.mjs, tests/schema-export.test.mjs, tests/release-database.test.mjs, tests/backup-counts.test.mjs; run the relevant DB suites.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
