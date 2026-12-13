---
name: jd-taximeter-shifts
description: "Develop fare estimation, trip journaling, company tariffs and legally relevant driver shifts."
---

# JOUW DRIVER — taximeter shifts

## When to use
Develop fare estimation, trip journaling, company tariffs and legally relevant driver shifts. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/driver-shifts.ts`
- `src/lib/trip-meter.ts`
- `src/lib/company-pricing.ts`
- `src/lib/tariff-quote.ts`
- `src/app/next_api/drivers/shifts/route.ts`
- `driver-app/src/trip-engine.ts`
- `driver-app/src/trip-store.ts`

## Workflow and invariants
Separate shifts from billed trips; driver-declared odometer and passenger km are authoritative, not GPS reconstruction. Support two decimal places, nondecreasing readings, passenger delta ≤ odometer delta; explicit start/end confirmations and status events. Respect request UUID and optimistic version checks; distinguish retry from new declaration. Preserve saved trips on network loss and prevent duplicate start/end. Tariffs are company-scoped; use effective stored tariff and make estimates explicit. Verify current regional requirements before changing legal claims or tariff rules.

## Verification
tests/driver-shifts.test.mjs, tests/shift-activity.test.mjs, tests/trip-meter.test.mjs, tests/trip-journal.test.mjs, tests/company-tariffs.test.mjs, tests/native-trip-contract.test.mjs; offline/restart and conflicting request scenarios.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
