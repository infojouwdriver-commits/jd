---
name: jd-architecture
description: "Navigate JOUW DRIVER architecture, cross-cutting changes and feature ownership."
---

# JOUW DRIVER — architecture

## When to use
Navigate JOUW DRIVER architecture, cross-cutting changes and feature ownership. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/app/`
- `src/lib/`
- `src/components/`
- `driver-app/`
- `mobile/`
- `migrations/`
- `docs/CODE_MAP_AR.md`
- `graphify-out/SOURCE_INDEX.md`

## Workflow and invariants
Start at AGENTS.md and the code map; run the freshness check where available, then trace route → authorization → domain logic → persistence → UI. Identify web, native and database contracts separately. Keep marketing and app origins distinct; do not assume production mirrors main. Reuse shared validation and existing components; explicitly list cross-surface effects before editing.

## Verification
pnpm typecheck; pnpm build; relevant unit and integration tests; regenerate the source map only if indexed sources changed.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
