---
name: jd-localization
description: "Maintain Arabic, French and Dutch localized interfaces, forms, reports and SEO."
---

# JOUW DRIVER — localization

## When to use
Maintain Arabic, French and Dutch localized interfaces, forms, reports and SEO. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/locales/driver.ts`
- `src/locales/landing.ts`
- `src/lib/settlement-studio-copy.ts`
- `driver-app/src/registration/`
- `src/app/[locale]/solutions/`

## Workflow and invariants
All user-facing changes must preserve ar/fr/nl coverage and active site locale; preserve existing English where supported. Use shared dictionaries, interpolation/plurals, proper RTL layout and logical CSS; numbers, currency and dates use locale presentation while storage stays canonical. Translate errors and accessible labels; official document language depends on applicable requirements. Keep route locale, hreflang, metadata and language switch consistent; test actual PDF glyphs and bidi.

## Verification
tests/marketing-seo.test.mjs, tests/run-marketing-ui.mjs, tests/run-company-registration-ui.mjs, tests/driver-shift-pdf.test.mjs; compare screenshots in all three languages.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
