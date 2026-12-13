---
name: jd-devops-infrastructure
description: "Operate OVH, Cloudflare, domains, containers, deploy and rollback safely."
---

# JOUW DRIVER — devops infrastructure

## When to use
Operate OVH, Cloudflare, domains, containers, deploy and rollback safely. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `docs/OPERATIONS_AR.md`
- `RELEASE_DEPLOYMENT_AR.md`
- `deploy/compose.yaml`
- `deploy/Caddyfile.jouww.candidate`
- `deploy/rollout.mjs`
- `.github/workflows/release.yml`
- `.github/workflows/deploy.yml`

## Workflow and invariants
Separate jouww.com marketing, app.jouww.com authenticated portal and legacy hosts. Inspect actual environment config; Cloudflare/OVH presence in planning is not proof of current DNS or deployment state. Build immutable image by commit/digest, use protected environment, pinned SSH host, backup and readiness/health checks. Validate route/origin guards, HTTPS, migrations and rollback procedure before production. No secret printing, broad firewall changes, automatic prod rollout or customer-facing probes without requested scope.

## Verification
pnpm preflight in safe environment, pnpm typecheck, pnpm build; deploy/tests/; review CI/release/deploy workflow evidence and synthetic domain checks.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
