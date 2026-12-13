---
name: jd-financial-accounting
description: "Calculate JOUW DRIVER settlements, import platform statements and reconcile cash, fees, advances and approved reports."
---

# JOUW DRIVER — financial accounting

## When to use
Calculate JOUW DRIVER settlements, import platform statements and reconcile cash, fees, advances and approved reports. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/settlement-studio.ts`
- `src/lib/settlement-studio-import.ts`
- `src/lib/public-driver-settlement.ts`
- `src/components/company/DriverSettlementsPanel.tsx`
- `docs/SETTLEMENT_STUDIO.md`
- `migrations/20261203_driver_settlement_studio.sql`

## Workflow and invariants
Company rule: driver 45%, company 55% of net revenue; include off-platform income once; deduct 100% of cash already received by driver after computing share. Reservation and airport fees are shared 50/50: deduct only driver half of the net fee after any approved relief. Driver-only advances/debts are full deductions; reimbursements are credits. Use integer euro cents, deterministic rounding and explicit signs. The legacy public calculator has configurable shares (including 50%); do not force company defaults into it. Import Bolt Revenus nets, actual cash and Frais de réservation, never gross or expected payment as net. Preserve raw provenance, flag ambiguous columns/duplicates, require review, and do not persist a paid report by rewriting history. Paid means recorded actual payment, not a transfer; keep subscription ledger separate. Synthetic check: €1,000 net, €200 cash, €60 booking, €24 airport, €50 advance, €20 credit → €178 driver balance (450−200−30−12−50+20). No real driver data in fixtures.

## Verification
tests/settlement-studio.test.mjs, tests/settlement-studio-database.test.mjs, tests/public-driver-settlement.test.mjs; check duplicate import, negative balance, rounding, export parity, authorization and immutable paid versions.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
