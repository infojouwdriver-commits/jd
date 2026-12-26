# Graph Report - JOUW DRIVER  (2026-12-26)

## Corpus Check
- 729 files · ~310,676 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4295 nodes · 14367 edges · 221 communities (150 shown, 71 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f5c2e06e`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- api-utils.ts
- Input
- Button
- next
- preferences.tsx
- useTripController.ts
- lib/auth.ts
- usePreferences
- ref_react
- stripe-billing.ts
- api.ts
- api
- dependencies
- DriverSettlementCalculator.tsx
- ref_node_crypto
- end/route.ts
- cn
- admin/drivers/page.tsx
- CompanyRegistrationDialog.tsx
- SiteAIAgent.tsx
- marketing-content.ts
- ActiveTripMap.tsx
- api-client.ts
- driver/taximeter/page.tsx
- BackgroundGeolocation
- package.json
- settlement-extraction/route.ts
- mobile-location.ts
- consumeRateLimit
- sidebar.tsx
- 20261026_invoice_checkout.sql
- dependencies
- cbe-public-search.ts
- CookieBanner.tsx
- company-registrations/route.ts
- BackgroundGeolocationService.java
- native-addresses.ts
- next_api/drivers/route.ts
- CompanyRegistration.tsx
- scripts
- utils.ts
- company-social.ts
- import-cbe-open-data.py
- use-toast.ts
- mobile/package.json
- vervoerbewijs.ts
- samples.ts
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- jouww-cutover.mjs
- session.tsx
- 20261019_shift_activity.sql
- ref_node_fs
- update-customer-portal.sh
- experience/AccountDeletion.tsx
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- driver-shifts.ts
- DirectoryToolbar.tsx
- pdf-generator.ts
- form.tsx
- public-contact.ts
- renderer.ts
- TripPointJournal.java
- compilerOptions
- welcome-config.ts
- municipal-test-documents.ts
- "schema".security_operations_centre
- 20261016_native_push.sql
- jspdf
- LegalDocument.tsx
- AdminCompanyRegistration.tsx
- trip-journal.ts
- BackgroundGeolocation
- convert-database.mjs
- submit/route.ts
- [locale]/page.tsx
- Override
- 20261019_driver_shifts.sql
- 20261226_fleet_offer.sql
- carousel.tsx
- Cinema.tsx
- apply-release.mjs
- receipt/page.tsx
- account-deletion/route.ts
- HomepageAdSlotSection.tsx
- RouteMap.tsx
- push-worker.mjs
- zoer_health/route.ts
- settings-model.ts
- activity-state.tsx
- 20261012_accounts_messages.sql
- public-driver-settlement-pdf.ts
- 20261203_driver_settlement_studio.sql
- chart.tsx
- "schema".security_fleet_locations
- "schema".company_registrations
- sheet.tsx
- EmailTemplatesPanel.tsx
- settlements/[token]/page.tsx
- FaqPage.tsx
- chat/route.ts
- DriverGuideSection.tsx
- pagination.tsx
- configure-stripe.mjs
- recover-db-log.mjs
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- navigation-menu.tsx
- toggle-group.tsx
- drawer.tsx
- documents/route.ts
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- [...path]/route.ts
- driverShiftPdf
- makeStudioPdf
- configure-mail.mjs
- ref_node_path
- driver-app/tsconfig.json
- LiveMap.tsx
- "schema".company_staff_events
- 20261019_email_identity.sql
- 20261109_chiron_realtime.sql
- 20261115_contact_approval_alerts.sql
- definitions.d.ts
- database-readiness.mjs
- road-reports/route.ts
- activate-chiron-production.sh
- publish-customer-runtime.sh
- update-customer-ui.sh
- "schema".security_issue_subscription_demo
- "schema".security_email_contract
- 20261115_chiron_onboarding.sql
- "schema".road_reports
- contract-template.ts
- gifenc.d.ts
- admin-enrollment.mjs
- devDependencies
- 20261009_security.sql
- "schema".security_create_driver_account
- "schema".security_email_contract
- invoice_bank_snapshot
- 20261104_company_tariffs.sql
- 20261114_email_templates.sql
- 20261122_company_social_registration.sql
- ModeEnum
- portalHref
- driver-activity.ts
- prepare-customer-runtime.sh
- 20261023_app_experience.sql
- "schema".security_save_company_email
- AirportNotices
- company-portal/drivers/route.ts
- company-portal/vehicles/route.ts
- invoices/send/route.ts
- view/route.ts
- websocket/route.ts
- ModeEnum
- address-search.ts
- backup.sh
- public.security_enroll_initial_owner
- useInboxState
- 20261010_admin_mfa.sql
- trips_user_completion_request_idx
- "schema".security_create_trip_invoice
- "schema".security_reserve_mail
- "schema".security_shift_document_profile
- preflight.mjs
- global-error.tsx
- PortalEnum
- backup-foundation.sh
- import-private-archive.sh
- 20261121_admin_company_onboarding.sql
- Package.swift
- onboarding-copy.ts

## God Nodes (most connected - your core abstractions)
1. `createErrorResponse()` - 309 edges
2. `createSuccessResponse()` - 306 edges
3. `generateAdminUserToken()` - 285 edges
4. `cn()` - 230 edges
5. `CrudOperations` - 212 edges
6. `validateRequestBody()` - 195 edges
7. `Button` - 178 edges
8. `createPostgrestClient()` - 162 edges
9. `requestMiddleware()` - 138 edges
10. `useLanguage()` - 122 edges

## Surprising Connections (you probably didn't know these)
- `locate()` --references--> `Location`  [EXTRACTED]
  driver-app/src/DriverMap.tsx → mobile/plugins/background-geolocation/definitions.d.ts
- `close()` --references--> `Alert`  [EXTRACTED]
  driver-app/src/experience/CompanyRegistration.tsx → src/components/ui/alert.tsx
- `locate()` --indirect_call--> `value()`  [INFERRED]
  driver-app/src/experience/PickupLocation.tsx → scripts/convert-database.mjs
- `load()` --indirect_call--> `endpoint()`  [INFERRED]
  src/app/admin/account-deletions/page.tsx → driver-app/src/native-addresses.ts
- `complete()` --indirect_call--> `endpoint()`  [INFERRED]
  src/app/admin/account-deletions/page.tsx → driver-app/src/native-addresses.ts

## Import Cycles
- 2-file cycle: `src/lib/api-utils.ts -> src/lib/create-response.ts -> src/lib/api-utils.ts`
- 2-file cycle: `driver-app/src/experience/session.tsx -> driver-app/src/experience/shift-state.tsx -> driver-app/src/experience/session.tsx`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`

## Communities (221 total, 71 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (123): bcryptjs, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, DELETE (+115 more)

### Community 1 - "api-utils.ts"
Cohesion: 0.04
Nodes (100): welcomePayload(), command, GET, POST, GET, PUT, connection, GET (+92 more)

### Community 2 - "Input"
Cohesion: 0.07
Nodes (99): sonner, ApprovalRequest, ApprovalRequestsPage(), DriverRegistrationRequest, DriverRequestCard(), EmptyState(), GeneralRequestCard(), Company (+91 more)

### Community 3 - "Button"
Cohesion: 0.05
Nodes (83): class-variance-authority, ChironSyncPage(), FailedTrip, Page(), Page(), MessagesList(), Reply, Page() (+75 more)

### Community 4 - "next"
Cohesion: 0.03
Nodes (69): nextConfig, framer-motion, next, AdminLayout(), Page(), Page(), Page(), Page() (+61 more)

### Community 5 - "preferences.tsx"
Cohesion: 0.04
Nodes (76): eslint, react, react-dom, @types/react, typescript, zod, main, name (+68 more)

### Community 6 - "useTripController.ts"
Cohesion: 0.06
Nodes (61): login(), styles, ActionGate, DriverProfile, DriverVehicle, Context, enableBackgroundMeter(), stopBackgroundMeter() (+53 more)

### Community 7 - "lib/auth.ts"
Cohesion: 0.07
Nodes (69): callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField(), getDriverEmailCandidates() (+61 more)

### Community 8 - "usePreferences"
Cohesion: 0.14
Nodes (50): DriverMap(), Account(), ActiveTrip(), invoice(), ActiveTripMap(), useActivityFilters(), ActivityFilters(), AddressField() (+42 more)

### Community 9 - "ref_react"
Cohesion: 0.06
Nodes (64): @hookform/resolvers, lucide-react, react-hook-form, Company, Invoice, InvoiceViewPage(), ShareLink, TripInfoRow() (+56 more)

### Community 10 - "stripe-billing.ts"
Cohesion: 0.07
Nodes (61): stripe, runtime, runtime, register(), BankInstructions, bankPaymentPayload(), invoiceBankPayload(), InvoicePaymentState (+53 more)

### Community 11 - "api.ts"
Cohesion: 0.05
Nodes (54): AccountInfo, ActivityPage, ActivityQuery, ActivityTrip, driverApi, DriverDetails, DriverMessage, DriverNotification (+46 more)

### Community 12 - "api"
Cohesion: 0.08
Nodes (52): DeletionStatusPage(), AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), ChironSettingsPage(), connectionButton(), testConnection() (+44 more)

### Community 13 - "dependencies"
Cohesion: 0.03
Nodes (70): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+62 more)

### Community 14 - "DriverSettlementCalculator.tsx"
Cohesion: 0.08
Nodes (48): exceljs, fflate, DriverSettlementsPanel(), choose(), downloadGroup(), send(), status(), Version (+40 more)

### Community 15 - "ref_node_crypto"
Cohesion: 0.07
Nodes (47): resend, command, POST, POST, POST, forbidden(), GET, invalid() (+39 more)

### Community 16 - "end/route.ts"
Cohesion: 0.08
Nodes (44): Company, generateTripHash(), generateTripUuid(), getRetentionDate(), POST, POST, canonicalChironEnvironment(), chironDestination() (+36 more)

### Community 17 - "cn"
Cohesion: 0.06
Nodes (52): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, AccordionContent, AccordionItem, AccordionTrigger, AlertTitle (+44 more)

### Community 18 - "admin/drivers/page.tsx"
Cohesion: 0.11
Nodes (37): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, CompaniesPage(), CompaniesPageContent(), Company (+29 more)

### Community 19 - "CompanyRegistrationDialog.tsx"
Cohesion: 0.07
Nodes (33): blankRegistration(), SUBSCRIPTION_OFFER, subscriptionOfferCopy, MarketingExplore(), downloadCopy, PlatformLanding(), useFleetPlan(), CompanyRegistrationDialog() (+25 more)

### Community 20 - "SiteAIAgent.tsx"
Cohesion: 0.06
Nodes (45): next-themes, DriverLayout(), dynamic, metadata, RootLayout(), viewport, apiFetch(), ApiResponse (+37 more)

### Community 21 - "marketing-content.ts"
Cohesion: 0.10
Nodes (41): dynamicParams, generateMetadata(), Props, SolutionsPage(), generateMetadata(), getPage(), isResource(), MarketingResource() (+33 more)

### Community 22 - "ActiveTripMap.tsx"
Cohesion: 0.09
Nodes (40): DriverMapProps, DriverMapView(), calculateRoute(), locate(), navigate(), showWholeRoute(), RouteStatus, token (+32 more)

### Community 23 - "api-client.ts"
Cohesion: 0.07
Nodes (38): kinds, DriverLoginPage(), DriverNotificationsPage(), glassCard, Notification, requestNotificationPermission(), showBrowserNotification(), glassCard (+30 more)

### Community 24 - "driver/taximeter/page.tsx"
Cohesion: 0.09
Nodes (42): BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), DriverActionButton(), GlassCard(), LocationPoint (+34 more)

### Community 25 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 26 - "package.json"
Cohesion: 0.04
Nodes (44): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+36 more)

### Community 27 - "settlement-extraction/route.ts"
Cohesion: 0.10
Nodes (41): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+33 more)

### Community 28 - "mobile-location.ts"
Cohesion: 0.08
Nodes (32): copy, DriverFleetShift(), GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation() (+24 more)

### Community 29 - "consumeRateLimit"
Cohesion: 0.11
Nodes (26): dynamic, GET(), headers, available(), GET, POST, schema, POST (+18 more)

### Community 30 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 31 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 32 - "dependencies"
Cohesion: 0.05
Nodes (38): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+30 more)

### Community 33 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (32): saxes, errors, POST, query, headers, input, POST, unavailable() (+24 more)

### Community 34 - "CookieBanner.tsx"
Cohesion: 0.10
Nodes (29): DriverProfileRoute(), PrivacyCenter(), DriverData, DriverProfilePage(), GlassCard(), InfoRow(), SectionHeader(), StatusBadge() (+21 more)

### Community 35 - "company-registrations/route.ts"
Cohesion: 0.13
Nodes (30): cents, db(), dynamic, edit, failure(), GET, notice, POST (+22 more)

### Community 36 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 37 - "native-addresses.ts"
Cohesion: 0.13
Nodes (32): locate(), airportPlaces, airportQueries, buildBelgianSearchUrl(), categories, clean(), coordinate(), countries (+24 more)

### Community 38 - "next_api/drivers/route.ts"
Cohesion: 0.12
Nodes (23): driverInput, POST, registration, POST, PUT, POST, PUT, GET (+15 more)

### Community 39 - "CompanyRegistration.tsx"
Cohesion: 0.10
Nodes (25): CompanyRegistrationReceipt, CompanyRegistrationScreen(), advance(), change(), close(), draft(), field(), sendCode() (+17 more)

### Community 40 - "scripts"
Cohesion: 0.06
Nodes (31): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+23 more)

### Community 41 - "utils.ts"
Cohesion: 0.07
Nodes (22): clsx, @radix-ui/react-checkbox, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-slider, react-resizable-panels (+14 more)

### Community 42 - "company-social.ts"
Cohesion: 0.11
Nodes (26): jose, apply, headers, url, GET(), dynamic, LoginPage(), metadata (+18 more)

### Community 43 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 44 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 45 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 46 - "vervoerbewijs.ts"
Cohesion: 0.13
Nodes (22): dynamic, GET(), headers, runtime, chironColor(), chironLabel(), fmtDateTime(), fmtGps() (+14 more)

### Community 47 - "samples.ts"
Cohesion: 0.14
Nodes (21): contractInvitation(), copy, verificationDesign(), VerificationPurpose, contractDesign(), ContractEmailData, copy, SignatureEvidence (+13 more)

### Community 48 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 49 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 50 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 51 - "session.tsx"
Cohesion: 0.16
Nodes (18): App(), logout(), createActionGate(), apiConnectionKey(), clearReceiptCache(), Context, SessionProvider(), TripContext (+10 more)

### Community 52 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 53 - "ref_node_fs"
Cohesion: 0.12
Nodes (10): compose(), directory, env, [image, revision, target], lock, root, run(), mobileConfig() (+2 more)

### Community 54 - "update-customer-portal.sh"
Cohesion: 0.09
Nodes (21): BILLING_MAIL_MIGRATION, BILLING_MIGRATION, COMPANY_STAFF_MIGRATION, CONTRACT_BILLING_MIGRATION, CUSTOMER_IMAGE, CUSTOMER_REVISION, EMAIL_IDENTITY_MIGRATION, FLEET_MIGRATION (+13 more)

### Community 55 - "experience/AccountDeletion.tsx"
Cohesion: 0.15
Nodes (20): AccountDeletionStatus, ApiError, createDriverApi(), downloadPdf(), loadProfile(), ownerRead(), profile(), request() (+12 more)

### Community 56 - "20261018_contract_billing.sql"
Cohesion: 0.12
Nodes (12): contract_registration_request, contract_signature_request, "schema".security_activate_contract_billing(), "schema".security_contract_credit_snapshot(), "schema".security_guard_contract_profile(), "schema".security_preserve_signed_contract(), "schema".security_review_company_subscription(), "schema".security_sign_company_contract() (+4 more)

### Community 57 - "20261024_stripe_billing.sql"
Cohesion: 0.15
Nodes (14): "schema".security_stripe_allocate(), "schema".security_stripe_authorize(), "schema".security_stripe_begin(), "schema".security_stripe_lifecycle_guard(), "schema".security_stripe_receipt_preserved(), "schema".stripe_billing_events, "schema".stripe_enrollments, "schema".stripe_payment_receipts (+6 more)

### Community 58 - "driver-shifts.ts"
Cohesion: 0.15
Nodes (19): qrcode, ShiftPage(), GET, DriverShifts(), downloadPdf(), DriverShift, km, ShiftActivity (+11 more)

### Community 59 - "DirectoryToolbar.tsx"
Cohesion: 0.14
Nodes (17): cmdk, @radix-ui/react-popover, directoryCopy, CompanyOption, CompanyPicker(), DirectoryKind, DirectoryResult, Command (+9 more)

### Community 60 - "pdf-generator.ts"
Cohesion: 0.11
Nodes (10): ChironTestMessage, structuredPaymentReference(), AcceptanceTestReport, CompanyInfo, CompanyInvoiceData, DriverInfo, PDFGenerator, TestResult (+2 more)

### Community 61 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 62 - "public-contact.ts"
Cohesion: 0.16
Nodes (15): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+7 more)

### Community 63 - "renderer.ts"
Cohesion: 0.14
Nodes (19): Draft, editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailLanguages, emailMessageHtml(), escapeEmail() (+11 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 66 - "welcome-config.ts"
Cohesion: 0.20
Nodes (16): DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record(), sameWelcomeContent(), validWelcomePoster() (+8 more)

### Community 67 - "municipal-test-documents.ts"
Cohesion: 0.25
Nodes (15): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+7 more)

### Community 69 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 70 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 71 - "jspdf"
Cohesion: 0.19
Nodes (10): jspdf, qrcode, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, drawPdfQr() (+2 more)

### Community 72 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 73 - "AdminCompanyRegistration.tsx"
Cohesion: 0.14
Nodes (14): AdminCompanyRegistration(), changeOpen(), clearLookup(), submit(), CbeCompany, cbeStatus, companyFields, driverFields (+6 more)

### Community 74 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 76 - "convert-database.mjs"
Cohesion: 0.25
Nodes (13): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), value() (+5 more)

### Community 77 - "submit/route.ts"
Cohesion: 0.21
Nodes (13): POST(), result(), sites, accountDeletionPage, approvalPath(), approvalReturnPath(), ApprovalTab, approvalTabs (+5 more)

### Community 78 - "[locale]/page.tsx"
Cohesion: 0.18
Nodes (9): metadata, generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, homeAlternates, homepageMetadata() (+1 more)

### Community 79 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 80 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 81 - "20261226_fleet_offer.sql"
Cohesion: 0.20
Nodes (7): "schema".fleet_notices, "schema".fleet_rates, "schema".fleet_rewards, "schema".fleet_terms, "schema".security_fleet_notice(), "schema".security_review_company_subscription(), "schema".security_submit_company_subscription()

### Community 82 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 83 - "Cinema.tsx"
Cohesion: 0.20
Nodes (10): gsap, Cinema(), sync(), cinematicCopy, CinematicText, KineticBeat, kineticStory, mountCinema() (+2 more)

### Community 84 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 85 - "receipt/page.tsx"
Cohesion: 0.28
Nodes (12): ReceiptPage(), ReceiptWorkspace(), ExperienceFrame(), ExperienceGauge(), experienceWords, ReceiptPrinter(), ReferenceMeter(), DriverReceiptContext (+4 more)

### Community 86 - "account-deletion/route.ts"
Cohesion: 0.24
Nodes (11): GET, POST, schema, POST, schema, POST, VALID_TYPES, deletionReceipt (+3 more)

### Community 87 - "HomepageAdSlotSection.tsx"
Cohesion: 0.21
Nodes (10): dompurify, dompurify, FloatingCard(), FloatingCardProps, DefaultPromoBlock(), HomepageAdSlot, HomepageAdSlotSection(), sanitizeHtml() (+2 more)

### Community 88 - "RouteMap.tsx"
Cohesion: 0.22
Nodes (12): RouteCoords, encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl(), DrivingRoute, fetchDrivingRoute() (+4 more)

### Community 89 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 90 - "zoer_health/route.ts"
Cohesion: 0.26
Nodes (12): GET, normalizeUrlPreview(), getConfiguredHostnames(), getConfiguredOrigins(), getHostname(), getJwtSecretCandidate(), normalizeHttpUrl(), normalizePublicUrl() (+4 more)

### Community 91 - "settings-model.ts"
Cohesion: 0.19
Nodes (11): templateIds, emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit, paragraph, saveEmailSettingsSchema (+3 more)

### Community 92 - "activity-state.tsx"
Cohesion: 0.26
Nodes (9): Period, periodDates(), validDay(), validRange(), ActivityProvider(), Context, useStateValue(), apply() (+1 more)

### Community 93 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 94 - "public-driver-settlement-pdf.ts"
Cohesion: 0.21
Nodes (6): calculatorText(), calculateSettlement(), cents(), downloadSettlement(), SettlementForm, settlementPlatforms

### Community 95 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 96 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 97 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 98 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 99 - "sheet.tsx"
Cohesion: 0.24
Nodes (9): @radix-ui/react-dialog, SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle (+1 more)

### Community 100 - "EmailTemplatesPanel.tsx"
Cohesion: 0.24
Nodes (5): EmailTemplatesPage(), EmailTemplatesPanel(), languageLabels, Preview, Template

### Community 101 - "settlements/[token]/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, SettlementLink(), Grant, mac(), payloadType, readSettlementShare(), signSettlementShare()

### Community 102 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 103 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 104 - "DriverGuideSection.tsx"
Cohesion: 0.27
Nodes (9): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+1 more)

### Community 105 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 106 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 107 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 108 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 109 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 110 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 111 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 112 - "toggle-group.tsx"
Cohesion: 0.31
Nodes (7): @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 113 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 114 - "documents/route.ts"
Cohesion: 0.25
Nodes (7): GET, handler, POST, GET, POST, activeCompanyTariffs(), indicativeFare()

### Community 115 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 116 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 117 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 118 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 119 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

### Community 120 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 121 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 122 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 123 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

### Community 124 - "LiveMap.tsx"
Cohesion: 0.33
Nodes (5): leaflet, LiveMap(), LiveMapPoint, Props, words

### Community 126 - "20261019_email_identity.sql"
Cohesion: 0.33
Nodes (3): "schema".security_attempt_email_code(), "schema".security_reset_email_password(), "schema".security_submit_verified_company_subscription()

### Community 127 - "20261109_chiron_realtime.sql"
Cohesion: 0.38
Nodes (3): record_trip_shift, trips_company_realtime_platform_ref_idx, trips_driver_realtime_active_idx

### Community 128 - "20261115_contact_approval_alerts.sql"
Cohesion: 0.33
Nodes (4): approval_mail, approval_mail_ready, "schema".approval_mail_outbox, "schema".security_reserve_mail()

### Community 129 - "definitions.d.ts"
Cohesion: 0.29
Nodes (3): BackgroundGeolocationPlugin, CallbackError, WatcherOptions

### Community 130 - "database-readiness.mjs"
Cohesion: 0.29
Nodes (5): base, checks, headers, now, required

### Community 131 - "road-reports/route.ts"
Cohesion: 0.38
Nodes (6): airportPosition, command, coordinates, driverClient(), GET, POST

### Community 132 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 133 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 134 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 138 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 139 - "contract-template.ts"
Cohesion: 0.40
Nodes (4): CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 141 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 142 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 147 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 148 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 150 - "ModeEnum"
Cohesion: 0.40
Nodes (5): ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET

### Community 151 - "portalHref"
Cohesion: 0.70
Nodes (4): openRegistration(), portalHref(), portalOrigin(), registrationHandoff()

### Community 152 - "driver-activity.ts"
Cohesion: 0.70
Nodes (4): activityColumns, activityFilters(), brusselsDay(), civilDate()

### Community 153 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 156 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 157 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 158 - "company-portal/vehicles/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 159 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 160 - "view/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 161 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 162 - "ModeEnum"
Cohesion: 0.50
Nodes (4): ModeEnum, LOGIN, REGISTER, RESET

### Community 166 - "useInboxState"
Cohesion: 0.67
Nodes (3): useInboxState(), readMessage(), readNotification()

### Community 174 - "PortalEnum"
Cohesion: 0.67
Nodes (3): PortalEnum, ADMIN, COMPANY

## Knowledge Gaps
- **912 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+907 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1323 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateAdminUserToken()` connect `createErrorResponse` to `lib/auth.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _912 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.06863636363636363 - nodes in this community are weakly interconnected._
- **Why does `getAuthRoles()` connect `lib/auth.ts` to `zoer_health/route.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `api-utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.039103442715472066 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.0723399407609934 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.050243719535058115 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 25 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 335 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
