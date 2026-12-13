---
name: jd-maps-traffic
description: "Improve address search, current location, routing, fleet tracking, traffic layers and road reports."
---

# JOUW DRIVER — maps traffic

## When to use
Improve address search, current location, routing, fleet tracking, traffic layers and road reports. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/address-search.ts`
- `src/lib/mapbox-route.ts`
- `src/lib/fleet-tracking.ts`
- `src/app/next_api/drivers/road-reports/route.ts`
- `driver-app/src/native-fleet-runtime.ts`
- `migrations/20261128_road_reports.sql`

## Workflow and invariants
Render POI name then structured address, support current location selection and explicit permission fallback. Preserve distinction between route estimate, GPS actual trip and declared shift km. Verify map provider terms and mobile capability; traffic display and ETA availability are separate. Scope fleet location to authorized company and purpose; minimize precision/retention. Validate road-report ownership, freshness and moderation. Do not claim Waze integration or traffic enabled merely because Mapbox dependency exists; keep tokens properly scoped.

## Verification
tests/address-search.test.mjs, tests/mapbox-route.test.mjs, tests/fleet-tracking.test.mjs, tests/fleet-tracking-database.test.mjs, tests/road-reports-database.test.mjs; test location denied, network failure and native map rendering.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
