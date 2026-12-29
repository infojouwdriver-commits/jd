# Graph Report - JOUW DRIVER  (2026-12-29)

## Corpus Check
- 738 files · ~317,292 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4351 nodes · 14495 edges · 226 communities (154 shown, 72 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a003642d`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- ref_react
- Input
- createPostgrestClient
- useTripController.ts
- lib/auth.ts
- next
- usePreferences
- driver/taximeter/page.tsx
- SelectContent
- api.ts
- Card
- cn
- dependencies
- CompanyRegistrationDialog.tsx
- end/route.ts
- session.tsx
- InvoicesFeaturePage.tsx
- email-templates/route.ts
- api-utils.ts
- package.json
- subscription-billing.ts
- BackgroundGeolocation
- settlement-studio-export.ts
- company-changes.ts
- preferences.tsx
- ActiveTripMap.tsx
- mail-service.ts
- company-registrations/route.ts
- native-addresses.ts
- 20261026_invoice_checkout.sql
- RegisterForm.tsx
- cbe-public-search.ts
- documents/route.ts
- consumeRateLimit
- marketing-content.ts
- BackgroundGeolocationService.java
- stripe-billing.ts
- approval-mail-scheduler.ts
- utils.ts
- _layout.tsx
- scripts
- PlatformLanding.tsx
- share/route.ts
- pdf-generator.ts
- SettlementStudioImport.tsx
- import-cbe-open-data.py
- dependencies
- use-toast.ts
- DriverShifts.tsx
- mobile/package.json
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- jouww-cutover.mjs
- label.tsx
- operationFailure
- 20261019_shift_activity.sql
- company-social.ts
- gps-taximeter/page.tsx
- ref_node_fs
- update-customer-portal.sh
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- welcome-config.ts
- form.tsx
- DriverRegisterForm.tsx
- 20261226_fleet_offer.sql
- DriverGuideSection.tsx
- configurePdfFonts
- TripPointJournal.java
- mobile-location.ts
- CookieBanner.tsx
- compilerOptions
- [resource]/page.tsx
- AppLanguage
- app/layout.tsx
- SiteAIAgent
- DriverSettlementsPanel.tsx
- "schema".security_operations_centre
- 20261016_native_push.sql
- LegalDocument.tsx
- BackgroundGeolocation
- command.tsx
- convert-database.mjs
- password/route.ts
- vervoerbewijs.ts
- Override
- 20261019_driver_shifts.sql
- carousel.tsx
- apply-release.mjs
- settlement-extraction/route.ts
- ref_node_crypto
- 20261226_shift_privacy.sql
- push-worker.mjs
- 20261012_accounts_messages.sql
- public-driver-settlement-pdf.ts
- 20261203_driver_settlement_studio.sql
- chart.tsx
- DriverFleetShift.tsx
- createTripJournal
- "schema".security_fleet_locations
- context-menu.tsx
- LanguageProvider
- DriverProfilePage.tsx
- useGeolocation.ts
- "schema".company_registrations
- class-variance-authority
- FaqPage.tsx
- chat/route.ts
- LoginModal.tsx
- pagination.tsx
- configure-stripe.mjs
- recover-db-log.mjs
- scripts
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- navigation-menu.tsx
- drawer.tsx
- sheet.tsx
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- activity/route.ts
- [...path]/route.ts
- DriverSettlementCalculator.tsx
- driverShiftPdf
- makeStudioPdf
- configure-mail.mjs
- ref_node_path
- driver-app/tsconfig.json
- "schema".company_staff_events
- 20261019_email_identity.sql
- 20261109_chiron_realtime.sql
- 20261115_contact_approval_alerts.sql
- definitions.d.ts
- ModeEnum
- activate-chiron-production.sh
- publish-customer-runtime.sh
- update-customer-ui.sh
- AccountDeletion
- "schema".security_issue_subscription_demo
- "schema".security_email_contract
- 20261115_chiron_onboarding.sql
- "schema".road_reports
- LoginForm.tsx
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
- migrate-secrets.mjs
- avatar.tsx
- container-scroll-animation.tsx
- prepare-customer-runtime.sh
- save
- 20261023_app_experience.sql
- "schema".security_save_company_email
- AirportNotices
- gdpr/data-subject-requests/route.ts
- invoices/send/route.ts
- websocket/route.ts
- address-search.ts
- backup.sh
- public.security_enroll_initial_owner
- 20261010_admin_mfa.sql
- trips_user_completion_request_idx
- "schema".security_create_trip_invoice
- "schema".security_reserve_mail
- "schema".security_shift_document_profile
- "schema".settlement_share_revocations
- preflight.mjs
- global-error.tsx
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
7. `Button` - 176 edges
8. `createPostgrestClient()` - 162 edges
9. `requestMiddleware()` - 138 edges
10. `useLanguage()` - 122 edges

## Surprising Connections (you probably didn't know these)
- `locate()` --references--> `Location`  [EXTRACTED]
  driver-app/src/DriverMap.tsx → mobile/plugins/background-geolocation/definitions.d.ts
- `locate()` --indirect_call--> `value()`  [INFERRED]
  driver-app/src/experience/PickupLocation.tsx → scripts/convert-database.mjs
- `load()` --indirect_call--> `endpoint()`  [INFERRED]
  src/app/admin/account-deletions/page.tsx → driver-app/src/native-addresses.ts
- `complete()` --indirect_call--> `endpoint()`  [INFERRED]
  src/app/admin/account-deletions/page.tsx → driver-app/src/native-addresses.ts
- `publish()` --indirect_call--> `draft()`  [INFERRED]
  src/components/app-experience/AppExperiencePanel.tsx → driver-app/src/experience/CompanyRegistration.tsx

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

## Communities (226 total, 72 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (116): bcryptjs, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, DELETE (+108 more)

### Community 1 - "ref_react"
Cohesion: 0.05
Nodes (92): kinds, FailedTrip, Company, Page(), ReceiptEmailSettings(), CompanyDashboardPage(), ContractPrintPage(), PrintableContract (+84 more)

### Community 2 - "Input"
Cohesion: 0.07
Nodes (92): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, ChironSyncPage(), Company, CompanyContractsPage() (+84 more)

### Community 3 - "createPostgrestClient"
Cohesion: 0.05
Nodes (68): welcomePayload(), resend, command, GET, POST, GET, PUT, GET (+60 more)

### Community 4 - "useTripController.ts"
Cohesion: 0.05
Nodes (64): App(), login(), styles, ActionGate, createActionGate(), DriverProfile, DriverVehicle, Context (+56 more)

### Community 5 - "lib/auth.ts"
Cohesion: 0.08
Nodes (69): callback(), GET, PUT, available(), GET, POST, schema, driverLoginSchema (+61 more)

### Community 6 - "next"
Cohesion: 0.04
Nodes (61): nextConfig, framer-motion, lucide-react, next, Page(), AdminLayout(), DashboardPage(), DriverLoginPage() (+53 more)

### Community 7 - "usePreferences"
Cohesion: 0.13
Nodes (53): DriverMap(), Account(), ActiveTrip(), invoice(), ActiveTripMap(), useActivityFilters(), ActivityFilters(), AddressField() (+45 more)

### Community 8 - "driver/taximeter/page.tsx"
Cohesion: 0.05
Nodes (76): leaflet, ReceiptPage(), ReceiptWorkspace(), BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance() (+68 more)

### Community 9 - "SelectContent"
Cohesion: 0.05
Nodes (64): Company, Distributor, Page(), Trip, ApprovalRequest, Company, Driver, Invoice (+56 more)

### Community 10 - "api.ts"
Cohesion: 0.04
Nodes (68): AccountDeletionStatus, AccountInfo, ActivityPage, ActivityQuery, ActivityTrip, ApiError, CompanyRegistrationReceipt, createDriverApi() (+60 more)

### Community 11 - "Card"
Cohesion: 0.07
Nodes (56): sonner, DeletionStatusPage(), AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), ChironSettingsPage(), connectionButton() (+48 more)

### Community 12 - "cn"
Cohesion: 0.05
Nodes (64): @radix-ui/react-dropdown-menu, @radix-ui/react-menubar, CardFooter, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem (+56 more)

### Community 13 - "dependencies"
Cohesion: 0.03
Nodes (70): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+62 more)

### Community 14 - "CompanyRegistrationDialog.tsx"
Cohesion: 0.06
Nodes (38): advance(), draft(), sendCode(), validate(), minimalRegistrationCopy, registrationCopy, fleetCopy(), FleetPlan (+30 more)

### Community 15 - "end/route.ts"
Cohesion: 0.10
Nodes (32): connection, POST, GET, POST, generateTripHash(), generateTripUuid(), getRetentionDate(), POST (+24 more)

### Community 16 - "session.tsx"
Cohesion: 0.05
Nodes (49): logout(), eslint, react, react-dom, @types/react, typescript, zod, main (+41 more)

### Community 17 - "InvoicesFeaturePage.tsx"
Cohesion: 0.07
Nodes (37): Page(), Page(), Page(), Page(), Page(), Page(), FeatureDetailCard(), FeatureDetailCardProps (+29 more)

### Community 18 - "email-templates/route.ts"
Cohesion: 0.08
Nodes (39): EmailTemplatesPage(), forbidden(), GET, invalid(), POST, PUT, serviceClient(), EmailTemplatesPanel() (+31 more)

### Community 19 - "api-utils.ts"
Cohesion: 0.07
Nodes (38): GET, GET, POST, GET, POST, unavailable, GET, normalizeUrlPreview() (+30 more)

### Community 20 - "package.json"
Cohesion: 0.04
Nodes (45): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+37 more)

### Community 21 - "subscription-billing.ts"
Cohesion: 0.11
Nodes (35): qrcode, BankInstructions, bankPaymentPayload(), invoiceBankPayload(), InvoicePaymentState, validIban(), closeInvoiceCheckout(), invoiceCheckout() (+27 more)

### Community 22 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 23 - "settlement-studio-export.ts"
Cohesion: 0.11
Nodes (33): exceljs, dynamic, metadata, SettlementLink(), formats, SharedSettlement(), exportReport(), SettlementStudioPreview() (+25 more)

### Community 24 - "company-changes.ts"
Cohesion: 0.09
Nodes (32): GET, resolveDistributorInfo(), resolveEffectiveUserType(), driverInput, POST, registration, DELETE, POST (+24 more)

### Community 25 - "preferences.tsx"
Cohesion: 0.08
Nodes (31): RoadArt(), BrandMark(), icon, FarePreview, same(), Tariff, useClassicFare(), words (+23 more)

### Community 26 - "ActiveTripMap.tsx"
Cohesion: 0.10
Nodes (37): DriverMapProps, DriverMapView(), calculateRoute(), locate(), navigate(), showWholeRoute(), RouteStatus, token (+29 more)

### Community 27 - "mail-service.ts"
Cohesion: 0.09
Nodes (33): command, POST, POST, POST, POST, POST(), runtime, brevoIdempotencyKey() (+25 more)

### Community 28 - "company-registrations/route.ts"
Cohesion: 0.10
Nodes (37): normalizeCompanyDriverPhone(), unverifiedBestuurderspas, cents, db(), dynamic, edit, failure(), GET (+29 more)

### Community 29 - "native-addresses.ts"
Cohesion: 0.12
Nodes (37): Failure, messages, PickupLocation(), locate(), airportPlaces, airportQueries, buildBelgianSearchUrl(), categories (+29 more)

### Community 30 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 31 - "RegisterForm.tsx"
Cohesion: 0.12
Nodes (31): close(), @hookform/resolvers, react-hook-form, CompanyLoginForm(), CompanyLoginFormData, CompanyLoginFormProps, companyLoginSchema, LoginForm() (+23 more)

### Community 32 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (31): saxes, errors, POST, query, headers, input, POST, unavailable() (+23 more)

### Community 33 - "documents/route.ts"
Cohesion: 0.11
Nodes (28): Company, GET, handler, POST, GET, POST, pricingHandler, activeCompanyTariffs() (+20 more)

### Community 34 - "consumeRateLimit"
Cohesion: 0.10
Nodes (28): POST(), result(), sites, dynamic, GET(), headers, runtime, dynamic (+20 more)

### Community 35 - "marketing-content.ts"
Cohesion: 0.14
Nodes (27): dynamicParams, generateMetadata(), Props, SolutionsPage(), dynamicParams, generateMetadata(), Props, SolutionPage() (+19 more)

### Community 36 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 37 - "stripe-billing.ts"
Cohesion: 0.14
Nodes (29): stripe, runtime, runtime, Checkout, Client, InvoiceSource, processInvoiceCheckout(), InvoiceLink (+21 more)

### Community 38 - "approval-mail-scheduler.ts"
Cohesion: 0.11
Nodes (24): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+16 more)

### Community 39 - "utils.ts"
Cohesion: 0.06
Nodes (24): clsx, @radix-ui/react-accordion, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-slider, react-day-picker (+16 more)

### Community 40 - "_layout.tsx"
Cohesion: 0.10
Nodes (24): Period, periodDates(), validDay(), validRange(), Layout(), Navigation(), ActivityProvider(), Context (+16 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+23 more)

### Community 42 - "PlatformLanding.tsx"
Cohesion: 0.11
Nodes (19): metadata, generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, cinematicCopy, homeAlternates (+11 more)

### Community 43 - "share/route.ts"
Cohesion: 0.12
Nodes (24): input, POST, copy, verificationDesign(), VerificationPurpose, contractDesign(), copy, SignatureEvidence (+16 more)

### Community 44 - "pdf-generator.ts"
Cohesion: 0.14
Nodes (24): jspdf, generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page() (+16 more)

### Community 45 - "SettlementStudioImport.tsx"
Cohesion: 0.17
Nodes (26): SettlementStudioImport(), ai(), choose(), extract(), sourceFile(), targetFor(), uploadMime(), AdjustmentKind (+18 more)

### Community 46 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 47 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+21 more)

### Community 48 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 49 - "DriverShifts.tsx"
Cohesion: 0.15
Nodes (21): qrcode, ShiftPage(), DocumentQr(), DriverShifts(), downloadPdf(), statuses, shiftCopy, km (+13 more)

### Community 50 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 51 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 52 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 53 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 54 - "label.tsx"
Cohesion: 0.11
Nodes (17): ApprovalRequest, ApprovalRequestsPage(), DriverRegistrationRequest, DriverRequestCard(), EmptyState(), GeneralRequestCard(), CompanyPricingPage(), Issued (+9 more)

### Community 55 - "operationFailure"
Cohesion: 0.17
Nodes (18): amount, command, date, formSchema, GET, id, invalid(), POST (+10 more)

### Community 56 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 57 - "company-social.ts"
Cohesion: 0.15
Nodes (20): GET(), dynamic, LoginPage(), metadata, RegistrationPage(), LoginPageClient(), appleKeys, companySocialConfig() (+12 more)

### Community 58 - "gps-taximeter/page.tsx"
Cohesion: 0.17
Nodes (17): guide, Estimator(), details(), dynamicParams, generateMetadata(), MeterPage(), Props, sitemap() (+9 more)

### Community 59 - "ref_node_fs"
Cohesion: 0.12
Nodes (10): compose(), directory, env, [image, revision, target], lock, root, run(), mobileConfig() (+2 more)

### Community 60 - "update-customer-portal.sh"
Cohesion: 0.09
Nodes (21): BILLING_MAIL_MIGRATION, BILLING_MIGRATION, COMPANY_STAFF_MIGRATION, CONTRACT_BILLING_MIGRATION, CUSTOMER_IMAGE, CUSTOMER_REVISION, EMAIL_IDENTITY_MIGRATION, FLEET_MIGRATION (+13 more)

### Community 61 - "20261018_contract_billing.sql"
Cohesion: 0.12
Nodes (12): contract_registration_request, contract_signature_request, "schema".security_activate_contract_billing(), "schema".security_contract_credit_snapshot(), "schema".security_guard_contract_profile(), "schema".security_preserve_signed_contract(), "schema".security_review_company_subscription(), "schema".security_sign_company_contract() (+4 more)

### Community 62 - "20261024_stripe_billing.sql"
Cohesion: 0.15
Nodes (14): "schema".security_stripe_allocate(), "schema".security_stripe_authorize(), "schema".security_stripe_begin(), "schema".security_stripe_lifecycle_guard(), "schema".security_stripe_receipt_preserved(), "schema".stripe_billing_events, "schema".stripe_enrollments, "schema".stripe_payment_receipts (+6 more)

### Community 63 - "welcome-config.ts"
Cohesion: 0.16
Nodes (17): APP_ORIGIN, LEGACY_APP_ORIGIN, DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record() (+9 more)

### Community 64 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 65 - "DriverRegisterForm.tsx"
Cohesion: 0.12
Nodes (21): DriverRegisterForm(), DriverRegisterFormProps, FormField(), ProgressHeader(), Step1Data, step1Schema, Step2Data, step2Schema (+13 more)

### Community 66 - "20261226_fleet_offer.sql"
Cohesion: 0.15
Nodes (11): fleet_activation_once, "schema".fleet_notices, "schema".fleet_rates, "schema".fleet_rewards, "schema".fleet_starts, "schema".fleet_terms, "schema".security_fleet_notice(), "schema".security_fleet_start() (+3 more)

### Community 67 - "DriverGuideSection.tsx"
Cohesion: 0.14
Nodes (17): dompurify, dompurify, DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep (+9 more)

### Community 68 - "configurePdfFonts"
Cohesion: 0.12
Nodes (7): configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, structuredPaymentReference(), PDFGenerator

### Community 70 - "mobile-location.ts"
Cohesion: 0.15
Nodes (14): clearNativeTripPoints(), createNativeLocationWatch(), createNativeTripReplay(), isNativeMobile(), LocationError, NativeLocation, NativeLocationPlugin, nativePlugin (+6 more)

### Community 71 - "CookieBanner.tsx"
Cohesion: 0.18
Nodes (15): PrivacyCenter(), CookieBanner(), CookieCategory, DEFAULT_CATEGORIES, T, CookiePreferencesButton(), Switch, COOKIE_CONSENT_KEY (+7 more)

### Community 72 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 73 - "[resource]/page.tsx"
Cohesion: 0.20
Nodes (15): generateMetadata(), getPage(), isResource(), MarketingResource(), Props, MarketingExplore(), calculatorCopy, calculatorDescription (+7 more)

### Community 75 - "AppLanguage"
Cohesion: 0.18
Nodes (12): gsap, Cinema(), sync(), CinematicText, KineticBeat, kineticStory, mountCinema(), show() (+4 more)

### Community 76 - "app/layout.tsx"
Cohesion: 0.16
Nodes (13): next-themes, dynamic, metadata, RootLayout(), viewport, attemptSilentRefresh(), AuthProvider(), GlobalClientEffects() (+5 more)

### Community 77 - "SiteAIAgent"
Cohesion: 0.19
Nodes (18): apiFetch(), buildApiUrl(), detectChangeIntent(), detectSearchIntent(), formatEntityInfo(), generateId(), SiteAIAgent(), addAssistantMessage() (+10 more)

### Community 78 - "DriverSettlementsPanel.tsx"
Cohesion: 0.20
Nodes (13): fflate, DriverSettlementsPanel(), choose(), downloadGroup(), send(), status(), Version, DriverSettlementCalculator() (+5 more)

### Community 79 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 80 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 81 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 83 - "command.tsx"
Cohesion: 0.17
Nodes (14): cmdk, @radix-ui/react-dialog, @radix-ui/react-popover, CompanyPicker(), Command, CommandDialog(), CommandEmpty, CommandGroup (+6 more)

### Community 84 - "convert-database.mjs"
Cohesion: 0.25
Nodes (13): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), value() (+5 more)

### Community 85 - "password/route.ts"
Cohesion: 0.27
Nodes (11): POST, PUT, GET, POST, GET, POST, saveCompanyAccount(), accessibleMessage() (+3 more)

### Community 86 - "vervoerbewijs.ts"
Cohesion: 0.18
Nodes (13): chironColor(), chironLabel(), fmtDateTime(), fmtGps(), fmtTime(), generateVervoerbewijs(), VervoerbewijsChiron, VervoerbewijsCompany (+5 more)

### Community 87 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 88 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 89 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 90 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 91 - "settlement-extraction/route.ts"
Cohesion: 0.17
Nodes (14): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+6 more)

### Community 92 - "ref_node_crypto"
Cohesion: 0.16
Nodes (8): base, checks, headers, now, required, decodeTotpSecret(), matchingTotpStep(), totpAt()

### Community 93 - "20261226_shift_privacy.sql"
Cohesion: 0.21
Nodes (7): clear_fleet_on_shift_stop, idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_shift_location_clear(), "schema".security_update_driver_fleet_location()

### Community 94 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 95 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 96 - "public-driver-settlement-pdf.ts"
Cohesion: 0.21
Nodes (6): calculatorText(), calculateSettlement(), cents(), downloadSettlement(), SettlementForm, settlementPlatforms

### Community 97 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 98 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 99 - "DriverFleetShift.tsx"
Cohesion: 0.29
Nodes (9): copy, DriverFleetShift(), registerFleetSharingStopper(), distanceMetres(), FleetLocationRow, FleetPoint, FleetWorkStatus, isPublishableFleetPoint() (+1 more)

### Community 100 - "createTripJournal"
Cohesion: 0.38
Nodes (11): createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save(), sync() (+3 more)

### Community 101 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 102 - "context-menu.tsx"
Cohesion: 0.18
Nodes (10): @radix-ui/react-context-menu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut() (+2 more)

### Community 103 - "LanguageProvider"
Cohesion: 0.24
Nodes (8): DriverLayout(), DriverLayoutShell(), detectBrowserLanguage(), LanguageProvider(), normalizeLanguage(), readCookieLanguage(), setDocumentDirection(), setLanguageCookie()

### Community 104 - "DriverProfilePage.tsx"
Cohesion: 0.31
Nodes (9): DriverProfileRoute(), DriverData, DriverProfilePage(), GlassCard(), InfoRow(), SectionHeader(), StatusBadge(), VehicleCard() (+1 more)

### Community 105 - "useGeolocation.ts"
Cohesion: 0.25
Nodes (9): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), isFreshAccurateLocation(), MobileLocationPoint (+1 more)

### Community 106 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 107 - "class-variance-authority"
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 108 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 109 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 110 - "LoginModal.tsx"
Cohesion: 0.22
Nodes (8): LoginModalProps, ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET, LandingLanguage, landingTranslations

### Community 111 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 112 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 113 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 114 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, android, ios, lint, prebuild, start, test, typecheck (+1 more)

### Community 115 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 116 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 117 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 118 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 119 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 120 - "sheet.tsx"
Cohesion: 0.28
Nodes (8): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants

### Community 121 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 122 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 123 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 124 - "activity/route.ts"
Cohesion: 0.54
Nodes (6): GET, activityColumns, activityFilters(), brusselsDay(), civilDate(), summarizeActivity()

### Community 125 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 126 - "DriverSettlementCalculator.tsx"
Cohesion: 0.25
Nodes (6): formats, icons, StudioInputMode, studioInputModes, StudioFormat, studioLogo

### Community 127 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

### Community 128 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 129 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 130 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 131 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

### Community 133 - "20261019_email_identity.sql"
Cohesion: 0.33
Nodes (3): "schema".security_attempt_email_code(), "schema".security_reset_email_password(), "schema".security_submit_verified_company_subscription()

### Community 134 - "20261109_chiron_realtime.sql"
Cohesion: 0.38
Nodes (3): record_trip_shift, trips_company_realtime_platform_ref_idx, trips_driver_realtime_active_idx

### Community 135 - "20261115_contact_approval_alerts.sql"
Cohesion: 0.33
Nodes (4): approval_mail, approval_mail_ready, "schema".approval_mail_outbox, "schema".security_reserve_mail()

### Community 136 - "definitions.d.ts"
Cohesion: 0.29
Nodes (3): BackgroundGeolocationPlugin, CallbackError, WatcherOptions

### Community 137 - "ModeEnum"
Cohesion: 0.24
Nodes (7): ModeEnum, LOGIN, REGISTER, RESET, PortalEnum, ADMIN, COMPANY

### Community 138 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 139 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 140 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 141 - "AccountDeletion"
Cohesion: 0.53
Nodes (6): AccountDeletion(), check(), open(), run(), submit(), ownerKey()

### Community 145 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 146 - "LoginForm.tsx"
Cohesion: 0.40
Nodes (4): GoogleLoginButton(), LoginFormData, LoginFormProps, loginSchema

### Community 147 - "contract-template.ts"
Cohesion: 0.40
Nodes (4): CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 149 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 150 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 155 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 156 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 158 - "migrate-secrets.mjs"
Cohesion: 0.40
Nodes (4): jose, apply, headers, url

### Community 159 - "avatar.tsx"
Cohesion: 0.40
Nodes (4): @radix-ui/react-avatar, Avatar, AvatarFallback, AvatarImage

### Community 160 - "container-scroll-animation.tsx"
Cohesion: 0.50
Nodes (4): ContainerScroll(), ContainerScrollProps, Header(), HeaderProps

### Community 161 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 162 - "save"
Cohesion: 0.50
Nodes (4): clearForm(), commit(), retry(), save()

### Community 165 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 166 - "gdpr/data-subject-requests/route.ts"
Cohesion: 0.83
Nodes (3): POST, VALID_TYPES, calendarMonthDeadline()

### Community 167 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 168 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

## Knowledge Gaps
- **917 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+912 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1339 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **72 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DriverLayoutShell()` connect `LanguageProvider` to `next`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _917 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.07396860167944505 - nodes in this community are weakly interconnected._
- **Why does `DriverLayoutContent()` connect `next` to `ref_react`, `Input`, `DriverFleetShift.tsx`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.0454757245363899 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.07391304347826087 - nodes in this community are weakly interconnected._
- **Should `createPostgrestClient` be split into smaller, more focused modules?**
  _Cohesion score 0.047972587093089665 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 26 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 342 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
