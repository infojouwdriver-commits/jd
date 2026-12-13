---
name: jd-car-integration
description: "Design and verify CarPlay and Android Auto driver navigation surfaces and entitlement-dependent builds."
---

# JOUW DRIVER — car integration

## When to use
Design and verify CarPlay and Android Auto driver navigation surfaces and entitlement-dependent builds. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `driver-app/app.config.js`
- `driver-app/plugins/`
- `driver-app/AGENTS.md`
- `driver-app/eas.json`

## Workflow and invariants
CarPlay entitlement was previously reported assigned; actual current provisioning, target and store approval require verification. Android Auto implementation is not established by this inventory. Check current Apple and Google templates, navigation category, signing and policy before coding. Restrict in-car interface to permitted driving-safe features; no complex typing, payments or distracting overlays. Keep phone/native trip state authoritative and recover across disconnect/reconnect. Do not manually edit generated native projects or ship without device/simulator verification.

## Verification
Verify configuration and signing in development builds, disconnect/reconnect and navigation lifecycle; distinguish CarPlay simulator from actual vehicle and Android Auto desktop head unit from store approval.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
