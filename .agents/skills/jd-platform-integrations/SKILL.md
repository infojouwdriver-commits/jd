---
name: jd-platform-integrations
description: "Integrate Bolt, Uber and Heetch fleet revenues, bookings and platform API access."
---

# JOUW DRIVER — platform integrations

## When to use
Integrate Bolt, Uber and Heetch fleet revenues, bookings and platform API access. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/settlement-studio-import.ts`
- `tests/settlement-studio.test.mjs`
- `docs/SETTLEMENT_STUDIO.md`

## Workflow and invariants
Existing evidence supports statement import, not a verified live fleet API or booking assignment agent. Before implementation locate adapters and confirm official API contract, scopes, account entitlement, sandbox and quotas. Keep access within authorized fleet; no credential sharing or scraping private accounts. Map immutable external IDs to company/driver with review of unresolved mappings. Make polling/backoff and webhook ingestion idempotent; avoid assigning a reservation twice. Five-minute Bolt reservation polling is a historical requested feature, not an enabled service. Never invent endpoints, access tokens or partner approval.

## Verification
Test synthetic statement and booking fixtures, duplicate/excess cash and malformed imports, pagination, rate limits, retries, revoked auth, cross-tenant access and concurrent assignment; no live bookings.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
