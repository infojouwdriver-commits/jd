---
name: jd-fleet-management
description: "Implement company registration, driver and vehicle lifecycle, approvals, roles and fleet operations."
---

# JOUW DRIVER — fleet management

## When to use
Implement company registration, driver and vehicle lifecycle, approvals, roles and fleet operations. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/company-registration.ts`
- `src/components/registration/CompanyRegistrationDialog.tsx`
- `src/components/operations/AdminCompanyRegistration.tsx`
- `src/app/next_api/company-registrations/route.ts`
- `migrations/20261017_company_registration.sql`

## Workflow and invariants
Trace tenant ownership and server authorization for every read/write. Use atomic registration/approval and preserve historical trip and invoice references. Business requirements to reconcile with current schema: company+driver+vehicle entry; required driver name and phone, vehicle make/model/plate; optional VIN/identity/licence; do not fabricate official credentials or use an unverified placeholder for a regulatory submission. KBO and VAT have linked formats. Separate owner, fleet manager, accountant and platform admin privileges. Verify current activation policy and explicitly escalate conflict with billing gates; never silently reactivate suspended accounts.

## Verification
tests/company-registration.test.mjs, tests/company-registration-database.test.mjs, tests/admin-company-onboarding-database.test.mjs, tests/company-lifecycle-database.test.mjs, tests/driver-lifecycle.test.mjs; negative cross-company access tests.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
