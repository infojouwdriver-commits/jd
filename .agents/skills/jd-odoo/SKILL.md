---
name: jd-odoo
description: "Plan or implement Odoo accounting, invoice reconciliation and Peppol integration without fabricating a connector."
---

# JOUW DRIVER — odoo

## When to use
Plan or implement Odoo accounting, invoice reconciliation and Peppol integration without fabricating a connector. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `docs/OPERATIONS_AR.md`
- `docs/CONTRACT_BILLING_REBUILD_AR.md`
- `src/lib/manual-invoices.ts`
- `src/lib/subscription-billing.ts`

## Workflow and invariants
Odoo supplier invoice import, revenue grouping and Peppol are historical requested capabilities; verify current code and tenant configuration before describing them as implemented. Confirm supported Odoo version, API/auth, fiscal mapping, permissions and verified Peppol service. Distinguish external invoice reference, JOUW invoice number, payment and credit note; preserve VAT/currency and reconciliation audit. Use read-only dry runs first; no live accounting posting or external electronic invoice send without explicit scope. Never assume a provider or endpoint.

## Verification
Synthetic invoices, credit notes, duplicate import, pagination, rounding and reconciliation; verify staging only, preserve immutable issued documents.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
