---
name: jd-premium-ui
description: "Create accessible premium marketing, driver and portal UI with motion and conversion-safe navigation."
---

# JOUW DRIVER — premium ui

## When to use
Create accessible premium marketing, driver and portal UI with motion and conversion-safe navigation. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `DESIGN.md`
- `UX-CONTRACT.md`
- `src/components/landing/PlatformLanding.tsx`
- `src/components/landing/LandingPage.tsx`
- `docs/CINEMATIC_MARKETING_AR.md`
- `docs/MARKETING_SEO_AR.md`

## Workflow and invariants
Follow current design system and approved navy/gold identity; review existing components before redesign. Kinetic Motion V2 request: staggered falling text, scroll transitions and subtle continuous motion, no scene numbers; respect reduced motion and do not duplicate animation in exported reports. Preserve registration, semantic headings, SEO links, keyboard/focus and readable contrast. Do not hide essential controls behind animation. Test mobile-first layouts, RTL and low-end devices. UI change must not alter billing/trip logic.

## Verification
tests/marketing-seo.test.mjs, tests/frontend-navigation.test.mjs, tests/run-marketing-ui.mjs, tests/run-company-registration-ui.mjs; 320/390/1280px, reduced motion and keyboard review.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
