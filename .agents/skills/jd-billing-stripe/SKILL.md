---
name: jd-billing-stripe
description: "Maintain annual contracts, company subscriptions, installment invoices, one-off Stripe payments and bank settlement."
---

# JOUW DRIVER — billing stripe

## When to use
Maintain annual contracts, company subscriptions, installment invoices, one-off Stripe payments and bank settlement. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/contract-billing.ts`
- `src/lib/subscription-billing.ts`
- `src/lib/stripe-billing.ts`
- `src/lib/invoice-checkout.ts`
- `src/lib/invoice-bank-payment.ts`
- `docs/CONTRACT_BILLING_REBUILD_AR.md`
- `docs/STRIPE_BILLING_AR.md`

## Workflow and invariants
Approved standard offer €50/month including 21% VAT, €41.32 net + €8.68 tax, 12 months €600; no automatic renewal or automatic debit. Preserve historical contract prices and signed snapshots. Owner signature and actual first-invoice payment are distinct from approval and driver access; read current lifecycle before changing gating. Do not equate creating a Checkout Session, webhook receipt or bank QR with verified payment. Verify signed webhooks, idempotency, exact currency/amount and invoice/company identity; reconcile manual cash/bank and Stripe without double credit. Do not change real collection settings or send invoices for tests.

## Verification
tests/contract-billing-database.test.mjs, tests/subscription-billing-database.test.mjs, tests/stripe-billing.test.mjs, tests/stripe-billing-database.test.mjs, tests/invoice-checkout.test.mjs, tests/invoice-bank-payment.test.mjs; sandbox only.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
