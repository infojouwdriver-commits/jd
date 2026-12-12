---
name: jd-chiron
description: "Handle Chiron trip departure/arrival synchronization, credentials, acceptance and uncertain delivery."
---

# JOUW DRIVER — chiron

## When to use
Handle Chiron trip departure/arrival synchronization, credentials, acceptance and uncertain delivery. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/chiron-service.ts`
- `src/lib/chiron-protocol.ts`
- `src/lib/chiron-retry.ts`
- `src/lib/secret-vault.ts`
- `src/app/next_api/trips/start/route.ts`
- `src/app/next_api/trips/end/route.ts`

## Workflow and invariants
Persist trip separately from government acknowledgement. Send vertrek after saved start; send aankomst only after confirmed departure and saved end. Trace actual state machine and atomic claim; do not retry an uncertain sent event blindly. Quarantine ambiguous delivery for review, preserve payload and provider evidence. Scope credentials and test/production environment by company; never print them. Verify accepted vs pending/review explicitly; legacy end-only trips need review. No live government probes, credential rotation or production activation merely for documentation or CI.

## Verification
tests/chiron-flow.test.mjs, tests/chiron-realtime-database.test.mjs, tests/chiron-test-result.test.mjs; synthetic failure, concurrency, timeout and offline cases.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
