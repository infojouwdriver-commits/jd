---
name: jd-documents
description: "Generate customer receipts, subscription invoices, contracts, shift PDFs, QR links, exports and transactional mail."
---

# JOUW DRIVER — documents

## When to use
Generate customer receipts, subscription invoices, contracts, shift PDFs, QR links, exports and transactional mail. Load this skill together with root AGENTS.md and any nested instructions. For overlapping tasks, combine the relevant skills; do not replace repository rules.

## Start here
- `src/lib/pdf-generator.ts`
- `src/lib/driver-shift-pdf.ts`
- `src/lib/issued-receipt.ts`
- `src/lib/invoice-bank-payment.ts`
- `src/lib/account-export-pdf.ts`
- `docs/DOCUMENT_LINKS.md`
- `docs/EMAIL_DESIGN_AR.md`

## Workflow and invariants
Render from authorized immutable document snapshots; keep customer invoices distinct from shift proof and internal driver settlement. Use Europe/Brussels dates, decimal currency and locale-correct fonts/RTL. Never put private data or permanent access tokens into public QR codes. Preserve document purpose, expiry, authorization and revocation; bank QR represents unpaid amount and is not proof of settlement. Use shared email renderer, validate recipient and approved content; provider acceptance is not delivery. Avoid real emails during development. Verify native PDF download/share separately from web.

## Verification
tests/trip-invoice.test.mjs, tests/driver-shift-pdf.test.mjs, tests/document-links.test.mjs, tests/receipt-timezone.test.mjs, tests/invoice-email.test.mjs, tests/email-design.test.mjs; open PDFs and scan synthetic QR.

## Completion criteria
Inspect actual source and current tests, identify affected boundaries, verify with synthetic data, and report exact evidence and remaining gaps. Historical requirements are not proof of implementation, authorization, deployment or provider availability. Stop before destructive or external production actions outside the requested scope.
