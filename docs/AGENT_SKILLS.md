# JOUW DRIVER — Agent Skills / دليل مهارات المشروع

22 project-specific skills under `.agents/skills/` complement the existing Graphify skill in `.codex/skills/graphify/`. A compatible host can discover SKILL.md; otherwise read the named files manually using this index. No new tool is installed by these documents. Scope: repository navigation, business rules, quality and operations; no production behavior is changed.

## Routing / اختيار المهارة

| Skill | Trigger |
| --- | --- |
| [jd-architecture](../.agents/skills/jd-architecture/SKILL.md) | Navigate JOUW DRIVER architecture, cross-cutting changes and feature ownership. |
| [jd-fleet-management](../.agents/skills/jd-fleet-management/SKILL.md) | Implement company registration, driver and vehicle lifecycle, approvals, roles and fleet operations. |
| [jd-financial-accounting](../.agents/skills/jd-financial-accounting/SKILL.md) | Calculate JOUW DRIVER settlements, import platform statements and reconcile cash, fees, advances and approved reports. |
| [jd-billing-stripe](../.agents/skills/jd-billing-stripe/SKILL.md) | Maintain annual contracts, company subscriptions, installment invoices, one-off Stripe payments and bank settlement. |
| [jd-documents](../.agents/skills/jd-documents/SKILL.md) | Generate customer receipts, subscription invoices, contracts, shift PDFs, QR links, exports and transactional mail. |
| [jd-taximeter-shifts](../.agents/skills/jd-taximeter-shifts/SKILL.md) | Develop fare estimation, trip journaling, company tariffs and legally relevant driver shifts. |
| [jd-chiron](../.agents/skills/jd-chiron/SKILL.md) | Handle Chiron trip departure/arrival synchronization, credentials, acceptance and uncertain delivery. |
| [jd-platform-integrations](../.agents/skills/jd-platform-integrations/SKILL.md) | Integrate Bolt, Uber and Heetch fleet revenues, bookings and platform API access. |
| [jd-bce-kbo](../.agents/skills/jd-bce-kbo/SKILL.md) | Implement Belgian CBE/BCE/KBO registry lookup, registration enrichment and Open Data imports. |
| [jd-odoo](../.agents/skills/jd-odoo/SKILL.md) | Plan or implement Odoo accounting, invoice reconciliation and Peppol integration without fabricating a connector. |
| [jd-mobile-engineering](../.agents/skills/jd-mobile-engineering/SKILL.md) | Modify iOS and Android driver app, native navigation, permissions, offline sync, sharing and releases. |
| [jd-car-integration](../.agents/skills/jd-car-integration/SKILL.md) | Design and verify CarPlay and Android Auto driver navigation surfaces and entitlement-dependent builds. |
| [jd-maps-traffic](../.agents/skills/jd-maps-traffic/SKILL.md) | Improve address search, current location, routing, fleet tracking, traffic layers and road reports. |
| [jd-premium-ui](../.agents/skills/jd-premium-ui/SKILL.md) | Create accessible premium marketing, driver and portal UI with motion and conversion-safe navigation. |
| [jd-ai-settlement](../.agents/skills/jd-ai-settlement/SKILL.md) | Use AI for consent-based document, image, text and audio extraction for settlement reports. |
| [jd-localization](../.agents/skills/jd-localization/SKILL.md) | Maintain Arabic, French and Dutch localized interfaces, forms, reports and SEO. |
| [jd-postgresql](../.agents/skills/jd-postgresql/SKILL.md) | Design database schemas, migrations, tenant-safe queries, backups and recovery. |
| [jd-security-gdpr](../.agents/skills/jd-security-gdpr/SKILL.md) | Secure authentication, authorization, privacy, GDPR export/deletion and secret handling. |
| [jd-devops-infrastructure](../.agents/skills/jd-devops-infrastructure/SKILL.md) | Operate OVH, Cloudflare, domains, containers, deploy and rollback safely. |
| [jd-github-engineering](../.agents/skills/jd-github-engineering/SKILL.md) | Plan, implement, review and test repository changes and manage pull requests. |
| [jd-monitoring](../.agents/skills/jd-monitoring/SKILL.md) | Diagnose service outages, job failures, mail delivery, Chiron sync and release health. |
| [jd-engineering-control-center](../.agents/skills/jd-engineering-control-center/SKILL.md) | Design a private engineering control center, owner-only diagnostics and safe database administration. |

## Shared execution checklist

1. Read root and nested AGENTS.md, the code map and the applicable skill files; inspect source before modifying anything. Current code, tests and approved requirements outweigh an outdated skill; surface conflicts instead of silently choosing a policy.
2. Record current branch/commit and existing PRs. Identify web, mobile, database, security, localization and deployment effects. Use a scoped branch, synthetic data and minimal changes.
3. Run relevant validation commands from package manifests and workflows; record results, skips and failures. Avoid real payments, mail, government submissions, customer data and production mutations in tests.
4. Review the diff, update source map when indexed code changed, then open a reviewable PR. Distinguish local checks from GitHub Actions, deployed commit, and native store availability.
5. Report scope, evidence, remaining risks and whether external side effects occurred. Do not claim production status from source inspection.

## Evidence and status / حالة التحقق

Baseline inspected: main commit `b82277ced7d1945a8263f850e5f505a86422f683`. Repository listing, AGENTS.md, package manifests, code map, settlement documentation and tests, shift validation and Chiron retry source were reviewed. File paths in skills are starting points, not proof of full feature implementation. Odoo, live platform API connections/auto-assignment, in-car entitlements/builds, standalone status dashboard and independent Engineering Control Center are not confirmed live or implemented by this review. Historical business requirements must be verified against current source and owner decisions before a behavioral change. No customer data or secrets are part of these skills.
