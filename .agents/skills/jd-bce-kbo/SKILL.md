---
name: jd-bce-kbo
description: "Implement Belgian CBE/BCE/KBO registry lookup, registration enrichment and Open Data imports."
---

# JOUW DRIVER — bce kbo

## When to use
Implement Belgian CBE/BCE/KBO registry lookup, registration enrichment and Open Data imports. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/cbe-public-search.ts`
- `src/app/next_api/companies/cbe/route.ts`
- `src/app/next_api/company-registrations/company-lookup/route.ts`
- `scripts/import-cbe-open-data.py`
- `src/components/registration/CompanyRegistryLookup.tsx`

## Workflow and invariants
Normalize and validate enterprise number; VAT prefix BE is a formatting relation, not evidence of VAT registration. Follow local Open Data index first for public registration per current code map; retain snapshot date and source. SOAP test/production credentials must match environment; enforce quotas and rate limits. Preserve manual fallback, distinguish no match from unavailable provider, never auto-approve a company based on lookup. Validate licensing and exclude bulky datasets/credentials from git.

## Verification
tests/cbe-public-search.test.mjs, tests/company-registration.test.mjs, tests/company-registration-database.test.mjs; malformed and stale data, outage, manual fallback.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
