---
name: jd-mobile-engineering
description: "Modify iOS and Android driver app, native navigation, permissions, offline sync, sharing and releases."
---

# JOUW DRIVER — mobile engineering

## When to use
Modify iOS and Android driver app, native navigation, permissions, offline sync, sharing and releases. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `driver-app/AGENTS.md`
- `driver-app/package.json`
- `driver-app/app.config.js`
- `driver-app/src/api.ts`
- `driver-app/src/useTripController.ts`
- `driver-app/src/trip-store.ts`
- `mobile/README_AR.md`

## Workflow and invariants
Follow nested instructions; inspect installed Expo major and matching versioned docs before native APIs. Separate Expo native app from legacy Capacitor wrapper. Use Expo Router and compatible packages; avoid hand-editing generated native folders. Preserve secure session, cached active trip and pending sync; no destructive logout migration. Verify permissions, foreground/background, airplane mode, resume, PDF sharing, low-memory and phone sizes on both platforms. Distinguish local build, TestFlight, review, store release and Belgian availability; no claim without evidence.

## Verification
From driver-app run npm run typecheck, npm run lint, npm test; run root pnpm test:mobile and relevant native contract tests; device evidence required for native/background behavior.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
