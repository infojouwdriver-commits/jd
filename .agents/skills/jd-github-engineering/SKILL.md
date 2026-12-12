---
name: jd-github-engineering
description: "Plan, implement, review and test repository changes and manage pull requests."
---

# JOUW DRIVER — github engineering

## When to use
Plan, implement, review and test repository changes and manage pull requests. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `AGENTS.md`
- `docs/CODE_MAP_AR.md`
- `package.json`
- `.github/workflows/ci.yml`
- `tests/repository-safety.mjs`
- `graphify-out/SOURCE_INDEX.md`

## Workflow and invariants
Read current branch, nested instructions and existing PRs before editing; use a focused branch, small diff and explicit acceptance tests. Root requires Node >=22.18 <25 and pnpm 11.25.0 at observed base; re-read package.json on updates. Run freshness check; regenerate pinned map after indexed source changes, not for unindexed docs by default. Report exact commands and results, distinguish failures/skips. Do not override branch protections or mark CI passed based on local only. Do not merge/deploy merely because docs are created.

## Verification
pnpm install --frozen-lockfile; pnpm typecheck; pnpm test; pnpm build; targeted lint, DB, security, native and browser tests as applicable.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
