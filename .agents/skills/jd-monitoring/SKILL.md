---
name: jd-monitoring
description: "Diagnose service outages, job failures, mail delivery, Chiron sync and release health."
---

# JOUW DRIVER — monitoring

## When to use
Diagnose service outages, job failures, mail delivery, Chiron sync and release health. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `PROJECT_STATUS_AR.md`
- `docs/V2_RELEASE_STATUS_AR.md`
- `docs/MAIL_DELIVERY_PROGRESS_AR.md`
- `docs/OPERATIONS_AR.md`
- `scripts/preflight.mjs`
- `scripts/database-readiness.mjs`

## Workflow and invariants
Begin with read-only evidence: environment, commit/digest, UTC and Europe/Brussels time, affected service and correlation ID. Separate symptom from root cause and provider acceptance from actual delivery. Classify severity and scope; record owner, next action, verification and incident timeline without personal data or secrets. Do not assume a standalone status dashboard is implemented. No restart, resend, replay, production probe or configuration change simply to inspect; propose reversible remediation and verify after authorized action.

## Verification
Synthetic health and provider failure checks; verify evidence links, permissions, redaction and recovery; never claim availability from source alone.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
