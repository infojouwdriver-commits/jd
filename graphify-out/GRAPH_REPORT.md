# Graph Report - JOUW DRIVER  (2026-12-26)

## Corpus Check
- 732 files · ~313,540 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4323 nodes · 14415 edges · 234 communities (161 shown, 73 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c56d95d1`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- useLanguage
- Input
- createPostgrestClient
- usePreferences
- Button
- email-templates/route.ts
- preferences.tsx
- api-utils.ts
- useTripController.ts
- ref_react
- end/route.ts
- lib/auth.ts
- dependencies
- driver/taximeter/page.tsx
- api.ts
- company-changes.ts
- cn
- company-registrations/route.ts
- package.json
- BackgroundGeolocation
- approval-requests/page.tsx
- sidebar.tsx
- api-client.ts
- 20261026_invoice_checkout.sql
- marketing-content.ts
- CompanyRegistration.tsx
- DriverMap.tsx
- native-addresses.ts
- cbe-public-search.ts
- BackgroundGeolocationService.java
- session.tsx
- Trips.tsx
- mobile-location.ts
- SettlementStudioImport.tsx
- DriverSettlementCalculator.tsx
- import-cbe-open-data.py
- dependencies
- use-toast.ts
- utils.ts
- settlement-studio-motion.ts
- mobile/package.json
- samples.ts
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- jouww-cutover.mjs
- SiteAIAgent.tsx
- DriverRegisterForm.tsx
- 20261019_shift_activity.sql
- driver-shifts.ts
- ref_node_fs
- update-customer-portal.sh
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- PlatformLanding.tsx
- form.tsx
- company-social.ts
- RegisterForm.tsx
- AdminCompanyRegistration.tsx
- 20261226_fleet_offer.sql
- renderer.ts
- TripPointJournal.java
- experience/receipt.ts
- CompanyLoginForm.tsx
- welcome-config.ts
- compilerOptions
- CookieBanner.tsx
- municipal-test-documents.ts
- app/layout.tsx
- stripe-billing-core.ts
- "schema".security_operations_centre
- 20261016_native_push.sql
- RouteMap.tsx
- LegalDocument.tsx
- trip-journal.ts
- BackgroundGeolocation
- scripts
- command.tsx
- Cinema.tsx
- jspdf
- convert-database.mjs
- driver/trips/page.tsx
- [resource]/page.tsx
- Override
- 20261019_driver_shifts.sql
- devDependencies
- carousel.tsx
- apply-release.mjs
- public-contact.ts
- 20261226_shift_privacy.sql
- [locale]/page.tsx
- LoginPageClient.tsx
- settlement-extraction/route.ts
- push-worker.mjs
- DriverGuideSection.tsx
- vervoerbewijs.ts
- settings-model.ts
- 20261012_accounts_messages.sql
- public-driver-settlement-pdf.ts
- 20261203_driver_settlement_studio.sql
- chart.tsx
- PublicInfo.tsx
- generate-invoice/route.ts
- DriverFleetShift.tsx
- PDFGenerator
- "schema".security_fleet_locations
- LanguageProvider
- DriverSettlementCalculator
- operational.ts
- pdf-generator.ts
- "schema".company_registrations
- class-variance-authority
- FaqPage.tsx
- chat/route.ts
- pagination.tsx
- configure-stripe.mjs
- recover-db-log.mjs
- scripts
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- subscription-document.ts
- navigation-menu.tsx
- drawer.tsx
- sheet.tsx
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- [...path]/route.ts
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
- database-readiness.mjs
- EmailTemplatesPanel
- activate-chiron-production.sh
- publish-customer-runtime.sh
- update-customer-ui.sh
- "schema".security_issue_subscription_demo
- "schema".security_email_contract
- 20261115_chiron_onboarding.sql
- "schema".road_reports
- road-reports/route.ts
- CompanyRegistryLookup.tsx
- contract-template.ts
- gifenc.d.ts
- admin-enrollment.mjs
- devDependencies
- run
- 20261009_security.sql
- "schema".security_create_driver_account
- "schema".security_email_contract
- invoice_bank_snapshot
- 20261104_company_tariffs.sql
- 20261114_email_templates.sql
- 20261122_company_social_registration.sql
- migrate-secrets.mjs
- ModeEnum
- container-scroll-animation.tsx
- document-links.ts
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
7. `Button` - 178 edges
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
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`

## Communities (234 total, 73 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (128): bcryptjs, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, GET (+120 more)

### Community 1 - "useLanguage"
Cohesion: 0.03
Nodes (115): nextConfig, framer-motion, lucide-react, next, DriverLoginPage(), DriverNotificationsPage(), glassCard, Notification (+107 more)

### Community 2 - "Input"
Cohesion: 0.06
Nodes (111): AdSlot, AdSlotsPage(), EMPTY_FORM, Company, CompanyContractsPage(), Contract, Signature, CompaniesPage() (+103 more)

### Community 3 - "createPostgrestClient"
Cohesion: 0.05
Nodes (85): welcomePayload(), command, GET, POST, GET, PUT, command, filters (+77 more)

### Community 4 - "usePreferences"
Cohesion: 0.10
Nodes (66): DriverMap(), Account(), AccountDeletion(), secureOptions, ActiveTrip(), ActiveTripMap(), airportCopy, guidance (+58 more)

### Community 5 - "Button"
Cohesion: 0.06
Nodes (70): sonner, DeletionStatusPage(), AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), AppExperiencePage(), metadata (+62 more)

### Community 6 - "email-templates/route.ts"
Cohesion: 0.05
Nodes (72): dynamic, metadata, SettlementLink(), dynamic, GET(), headers, available(), GET (+64 more)

### Community 7 - "preferences.tsx"
Cohesion: 0.04
Nodes (70): eslint, react, react-dom, @types/react, typescript, zod, main, name (+62 more)

### Community 8 - "api-utils.ts"
Cohesion: 0.05
Nodes (67): GET, POST, schema, POST, schema, GET, PUT, POST (+59 more)

### Community 9 - "useTripController.ts"
Cohesion: 0.06
Nodes (56): login(), styles, ActionGate, createActionGate(), DriverProfile, DriverVehicle, Context, enableBackgroundMeter() (+48 more)

### Community 10 - "ref_react"
Cohesion: 0.07
Nodes (53): kinds, Page(), Page(), Page(), CompanyDashboardPage(), CompanyDashboard(), DriverSettlementsPanel, PortalData (+45 more)

### Community 11 - "end/route.ts"
Cohesion: 0.07
Nodes (52): Company, connection, POST, GET, POST, pricingHandler, POST, generateTripHash() (+44 more)

### Community 12 - "lib/auth.ts"
Cohesion: 0.09
Nodes (56): callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField(), getDriverEmailCandidates() (+48 more)

### Community 13 - "dependencies"
Cohesion: 0.03
Nodes (71): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+63 more)

### Community 14 - "driver/taximeter/page.tsx"
Cohesion: 0.06
Nodes (56): leaflet, ReceiptPage(), ReceiptWorkspace(), BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance() (+48 more)

### Community 15 - "api.ts"
Cohesion: 0.06
Nodes (42): AccountDeletionStatus, AccountInfo, ActivityQuery, ActivityTrip, driverApi, DriverDetails, DriverMessage, DriverNotification (+34 more)

### Community 16 - "company-changes.ts"
Cohesion: 0.08
Nodes (40): driverInput, POST, registration, amount, command, date, formSchema, GET (+32 more)

### Community 17 - "cn"
Cohesion: 0.06
Nodes (51): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, AccordionContent, AccordionItem, AccordionTrigger, Avatar (+43 more)

### Community 18 - "company-registrations/route.ts"
Cohesion: 0.08
Nodes (38): POST, schema, GET, POST, cents, db(), dynamic, edit (+30 more)

### Community 19 - "package.json"
Cohesion: 0.04
Nodes (46): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+38 more)

### Community 20 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 21 - "approval-requests/page.tsx"
Cohesion: 0.08
Nodes (31): ApprovalRequest, ApprovalRequestsPage(), DriverRegistrationRequest, DriverRequestCard(), EmptyState(), GeneralRequestCard(), GdprAdminPage(), metadata (+23 more)

### Community 22 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 23 - "api-client.ts"
Cohesion: 0.09
Nodes (29): dompurify, dompurify, ContractPrintPage(), PrintableContract, ContractReview, SignContractPage(), ContractDocument(), DefaultPromoBlock() (+21 more)

### Community 24 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 25 - "marketing-content.ts"
Cohesion: 0.14
Nodes (29): dynamicParams, generateMetadata(), Props, SolutionsPage(), dynamicParams, generateMetadata(), Props, SolutionPage() (+21 more)

### Community 26 - "CompanyRegistration.tsx"
Cohesion: 0.09
Nodes (27): CompanyRegistrationReceipt, advance(), change(), draft(), field(), sendCode(), validate(), englishOffer (+19 more)

### Community 27 - "DriverMap.tsx"
Cohesion: 0.12
Nodes (30): DriverMapProps, DriverMapView(), calculateRoute(), locate(), navigate(), showWholeRoute(), RouteStatus, token (+22 more)

### Community 28 - "native-addresses.ts"
Cohesion: 0.13
Nodes (33): locate(), airportPlaces, airportQueries, buildBelgianSearchUrl(), categories, clean(), coordinate(), countries (+25 more)

### Community 29 - "cbe-public-search.ts"
Cohesion: 0.13
Nodes (30): errors, POST, query, headers, input, POST, unavailable(), Database (+22 more)

### Community 30 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 31 - "session.tsx"
Cohesion: 0.11
Nodes (25): App(), logout(), apiConnectionKey(), clearReceiptCache(), Context, ShiftFleet(), TripContext, TripRuntime() (+17 more)

### Community 32 - "Trips.tsx"
Cohesion: 0.15
Nodes (21): Period, periodDates(), validDay(), validRange(), ActivityPage, RevenueSummary, invoice(), Context (+13 more)

### Community 33 - "mobile-location.ts"
Cohesion: 0.11
Nodes (23): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch() (+15 more)

### Community 34 - "SettlementStudioImport.tsx"
Cohesion: 0.16
Nodes (27): SettlementStudioImport(), ai(), choose(), extract(), sourceFile(), targetFor(), uploadMime(), AdjustmentKind (+19 more)

### Community 35 - "DriverSettlementCalculator.tsx"
Cohesion: 0.16
Nodes (21): Version, formats, SharedSettlement(), formats, icons, StudioInputMode, studioInputModes, MarketingLocale (+13 more)

### Community 36 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 37 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+21 more)

### Community 38 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 39 - "utils.ts"
Cohesion: 0.07
Nodes (20): clsx, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-slider, react-day-picker, react-resizable-panels (+12 more)

### Community 40 - "settlement-studio-motion.ts"
Cohesion: 0.13
Nodes (19): exceljs, fflate, downloadGroup(), SettlementStudioPreview(), studioMoney(), exportStudio(), makeStudioCsv(), createRouteRenderer() (+11 more)

### Community 41 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 42 - "samples.ts"
Cohesion: 0.14
Nodes (21): contractInvitation(), copy, verificationDesign(), VerificationPurpose, contractDesign(), ContractEmailData, copy, SignatureEvidence (+13 more)

### Community 43 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 44 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 45 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 46 - "SiteAIAgent.tsx"
Cohesion: 0.14
Nodes (24): apiFetch(), ApiResponse, buildApiUrl(), ChatMessage, ConversationStep, detectChangeIntent(), detectSearchIntent(), formatEntityInfo() (+16 more)

### Community 47 - "DriverRegisterForm.tsx"
Cohesion: 0.11
Nodes (23): DriverRegisterForm(), DriverRegisterFormProps, FormField(), ProgressHeader(), Step1Data, step1Schema, Step2Data, step2Schema (+15 more)

### Community 48 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 49 - "driver-shifts.ts"
Cohesion: 0.14
Nodes (19): ShiftPage(), DriverReceiptContext, DriverShiftContext, DriverShifts(), downloadPdf(), DriverShift, km, ShiftActivity (+11 more)

### Community 50 - "ref_node_fs"
Cohesion: 0.12
Nodes (10): compose(), directory, env, [image, revision, target], lock, root, run(), mobileConfig() (+2 more)

### Community 51 - "update-customer-portal.sh"
Cohesion: 0.09
Nodes (21): BILLING_MAIL_MIGRATION, BILLING_MIGRATION, COMPANY_STAFF_MIGRATION, CONTRACT_BILLING_MIGRATION, CUSTOMER_IMAGE, CUSTOMER_REVISION, EMAIL_IDENTITY_MIGRATION, FLEET_MIGRATION (+13 more)

### Community 52 - "20261018_contract_billing.sql"
Cohesion: 0.12
Nodes (12): contract_registration_request, contract_signature_request, "schema".security_activate_contract_billing(), "schema".security_contract_credit_snapshot(), "schema".security_guard_contract_profile(), "schema".security_preserve_signed_contract(), "schema".security_review_company_subscription(), "schema".security_sign_company_contract() (+4 more)

### Community 53 - "20261024_stripe_billing.sql"
Cohesion: 0.15
Nodes (14): "schema".security_stripe_allocate(), "schema".security_stripe_authorize(), "schema".security_stripe_begin(), "schema".security_stripe_lifecycle_guard(), "schema".security_stripe_receipt_preserved(), "schema".stripe_billing_events, "schema".stripe_enrollments, "schema".stripe_payment_receipts (+6 more)

### Community 54 - "PlatformLanding.tsx"
Cohesion: 0.16
Nodes (12): fleetCopy(), FleetPlan, initialPlan, prices(), metadata, downloadCopy, PlatformLanding(), openRegistration() (+4 more)

### Community 55 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 56 - "company-social.ts"
Cohesion: 0.17
Nodes (19): GET(), metadata, RegistrationPage(), appleKeys, companySocialConfig(), companySocialFlowCookie, companySocialIdentity, companySocialProofCookie (+11 more)

### Community 57 - "RegisterForm.tsx"
Cohesion: 0.16
Nodes (18): CredentialsFormData, credentialsSchema, RegisterForm(), RegisterFormProps, VerificationFormData, verificationSchema, EmailFormData, emailSchema (+10 more)

### Community 58 - "AdminCompanyRegistration.tsx"
Cohesion: 0.11
Nodes (18): AdminCompanyRegistration(), changeOpen(), clearLookup(), submit(), CbeCompany, cbeStatus, companyFields, driverFields (+10 more)

### Community 59 - "20261226_fleet_offer.sql"
Cohesion: 0.15
Nodes (11): fleet_activation_once, "schema".fleet_notices, "schema".fleet_rates, "schema".fleet_rewards, "schema".fleet_starts, "schema".fleet_terms, "schema".security_fleet_notice(), "schema".security_fleet_start() (+3 more)

### Community 60 - "renderer.ts"
Cohesion: 0.13
Nodes (19): Draft, editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailLanguages, emailMessageHtml(), escapeEmail() (+11 more)

### Community 62 - "experience/receipt.ts"
Cohesion: 0.17
Nodes (18): ApiError, createDriverApi(), downloadPdf(), loadProfile(), ownerRead(), profile(), request(), requestOnce() (+10 more)

### Community 63 - "CompanyLoginForm.tsx"
Cohesion: 0.16
Nodes (16): close(), @hookform/resolvers, react-hook-form, CompanyLoginForm(), CompanyLoginFormData, CompanyLoginFormProps, companyLoginSchema, GoogleLoginButton() (+8 more)

### Community 64 - "welcome-config.ts"
Cohesion: 0.19
Nodes (16): DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record(), sameWelcomeContent(), validWelcomePoster() (+8 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 66 - "CookieBanner.tsx"
Cohesion: 0.19
Nodes (14): ReceiptEmailSettings(), CookieBanner(), CookieCategory, DEFAULT_CATEGORIES, T, Switch, COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION (+6 more)

### Community 67 - "municipal-test-documents.ts"
Cohesion: 0.25
Nodes (15): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+7 more)

### Community 69 - "app/layout.tsx"
Cohesion: 0.16
Nodes (13): next-themes, dynamic, metadata, RootLayout(), viewport, attemptSilentRefresh(), AuthProvider(), GlobalClientEffects() (+5 more)

### Community 70 - "stripe-billing-core.ts"
Cohesion: 0.21
Nodes (17): stripe, processInvoiceCheckout(), bind(), completeSetup(), assertStripeInvoice(), finiteSchedule(), stripeCycleAt(), StripeEnrollment (+9 more)

### Community 71 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 72 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 73 - "RouteMap.tsx"
Cohesion: 0.18
Nodes (14): RouteCoords, center, encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl(), Coordinate (+6 more)

### Community 74 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 75 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 77 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:convert, db:import-staging, dev, dev:debug, lint, preflight (+8 more)

### Community 78 - "command.tsx"
Cohesion: 0.17
Nodes (14): cmdk, @radix-ui/react-dialog, @radix-ui/react-popover, CompanyPicker(), Command, CommandDialog(), CommandEmpty, CommandGroup (+6 more)

### Community 79 - "Cinema.tsx"
Cohesion: 0.19
Nodes (11): gsap, Cinema(), sync(), CinematicText, KineticBeat, kineticStory, mountCinema(), show() (+3 more)

### Community 80 - "jspdf"
Cohesion: 0.21
Nodes (9): jspdf, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, drawPdfQr(), renderTariffSheet() (+1 more)

### Community 81 - "convert-database.mjs"
Cohesion: 0.25
Nodes (13): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), value() (+5 more)

### Community 82 - "driver/trips/page.tsx"
Cohesion: 0.15
Nodes (12): glassCard, labelStyle, platformLogos, Summary, TranslationKeys, translations, Trip, DocumentQr() (+4 more)

### Community 83 - "[resource]/page.tsx"
Cohesion: 0.21
Nodes (13): generateMetadata(), getPage(), isResource(), MarketingResource(), Props, calculatorCopy, calculatorDescription, chironGuide (+5 more)

### Community 84 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 85 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 86 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+7 more)

### Community 87 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 88 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 89 - "public-contact.ts"
Cohesion: 0.24
Nodes (11): POST(), result(), sites, contactEmailDesign(), contactCopy, ContactSubmission, contactTopics, supportEmail (+3 more)

### Community 90 - "20261226_shift_privacy.sql"
Cohesion: 0.21
Nodes (7): clear_fleet_on_shift_stop, idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_shift_location_clear(), "schema".security_update_driver_fleet_location()

### Community 91 - "[locale]/page.tsx"
Cohesion: 0.22
Nodes (10): generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, cinematicCopy, homeAlternates, homepageMetadata() (+2 more)

### Community 92 - "LoginPageClient.tsx"
Cohesion: 0.19
Nodes (12): dynamic, LoginPage(), LoginForm(), LoginPageClient(), LoginPageContent(), ModeEnum, LOGIN, REGISTER (+4 more)

### Community 93 - "settlement-extraction/route.ts"
Cohesion: 0.19
Nodes (13): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+5 more)

### Community 94 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 95 - "DriverGuideSection.tsx"
Cohesion: 0.22
Nodes (11): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+3 more)

### Community 96 - "vervoerbewijs.ts"
Cohesion: 0.22
Nodes (11): chironColor(), chironLabel(), fmtDateTime(), fmtGps(), fmtTime(), generateVervoerbewijs(), VervoerbewijsChiron, VervoerbewijsCompany (+3 more)

### Community 97 - "settings-model.ts"
Cohesion: 0.19
Nodes (11): templateIds, emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit, paragraph, saveEmailSettingsSchema (+3 more)

### Community 98 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 99 - "public-driver-settlement-pdf.ts"
Cohesion: 0.21
Nodes (6): calculatorText(), calculateSettlement(), cents(), downloadSettlement(), SettlementForm, settlementPlatforms

### Community 100 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 101 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 102 - "PublicInfo.tsx"
Cohesion: 0.24
Nodes (8): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations

### Community 103 - "generate-invoice/route.ts"
Cohesion: 0.30
Nodes (9): dynamic, GET(), headers, runtime, POST, getVervoerbewijsArrayBuffer(), VervoerbewijsData, receiptDocumentUrl() (+1 more)

### Community 104 - "DriverFleetShift.tsx"
Cohesion: 0.29
Nodes (9): copy, DriverFleetShift(), registerFleetSharingStopper(), distanceMetres(), FleetLocationRow, FleetPoint, FleetWorkStatus, isPublishableFleetPoint() (+1 more)

### Community 106 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 107 - "LanguageProvider"
Cohesion: 0.24
Nodes (8): DriverLayout(), DriverLayoutShell(), detectBrowserLanguage(), LanguageProvider(), normalizeLanguage(), readCookieLanguage(), setDocumentDirection(), setLanguageCookie()

### Community 108 - "DriverSettlementCalculator"
Cohesion: 0.27
Nodes (9): DriverSettlementsPanel(), choose(), send(), status(), DriverSettlementCalculator(), exportReport(), report(), sharePrepared() (+1 more)

### Community 109 - "operational.ts"
Cohesion: 0.31
Nodes (9): accountDeletionPage, approvalPath(), approvalReturnPath(), ApprovalTab, approvalTabs, approvalTarget(), ApprovalAlert, approvalEmailDesign() (+1 more)

### Community 110 - "pdf-generator.ts"
Cohesion: 0.22
Nodes (9): ChironTestMessage, structuredPaymentReference(), AcceptanceTestReport, CompanyInfo, CompanyInvoiceData, DriverInfo, TestResult, TripInvoiceData (+1 more)

### Community 111 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 112 - "class-variance-authority"
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 113 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 114 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 115 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 116 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 117 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 118 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, android, ios, lint, prebuild, start, test, typecheck (+1 more)

### Community 119 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 120 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 121 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 122 - "subscription-document.ts"
Cohesion: 0.36
Nodes (7): qrcode, BankInstructions, bankPaymentPayload(), invoiceBankPayload(), InvoicePaymentState, validIban(), euro()

### Community 123 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 124 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 125 - "sheet.tsx"
Cohesion: 0.28
Nodes (8): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants

### Community 126 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 127 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 128 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 129 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 130 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

### Community 131 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 132 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 133 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 134 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

### Community 136 - "20261019_email_identity.sql"
Cohesion: 0.33
Nodes (3): "schema".security_attempt_email_code(), "schema".security_reset_email_password(), "schema".security_submit_verified_company_subscription()

### Community 137 - "20261109_chiron_realtime.sql"
Cohesion: 0.38
Nodes (3): record_trip_shift, trips_company_realtime_platform_ref_idx, trips_driver_realtime_active_idx

### Community 138 - "20261115_contact_approval_alerts.sql"
Cohesion: 0.33
Nodes (4): approval_mail, approval_mail_ready, "schema".approval_mail_outbox, "schema".security_reserve_mail()

### Community 139 - "definitions.d.ts"
Cohesion: 0.29
Nodes (3): BackgroundGeolocationPlugin, CallbackError, WatcherOptions

### Community 140 - "database-readiness.mjs"
Cohesion: 0.29
Nodes (5): base, checks, headers, now, required

### Community 141 - "EmailTemplatesPanel"
Cohesion: 0.33
Nodes (3): EmailTemplatesPage(), EmailTemplatesPanel(), isEditableTemplate()

### Community 142 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 143 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 144 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 148 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 149 - "road-reports/route.ts"
Cohesion: 0.40
Nodes (5): airportPosition, command, coordinates, driverClient(), GET

### Community 150 - "CompanyRegistryLookup.tsx"
Cohesion: 0.33
Nodes (4): CompanyRegistryLookup(), copy, RegistryCompany, Result

### Community 151 - "contract-template.ts"
Cohesion: 0.40
Nodes (4): CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 153 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 154 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 155 - "run"
Cohesion: 0.40
Nodes (5): check(), open(), run(), submit(), ownerKey()

### Community 160 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 161 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 163 - "migrate-secrets.mjs"
Cohesion: 0.40
Nodes (4): jose, apply, headers, url

### Community 164 - "ModeEnum"
Cohesion: 0.40
Nodes (5): ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET

### Community 165 - "container-scroll-animation.tsx"
Cohesion: 0.50
Nodes (4): ContainerScroll(), ContainerScrollProps, Header(), HeaderProps

### Community 166 - "document-links.ts"
Cohesion: 0.60
Nodes (4): documentOrigin, receiptCapability(), signature(), verifyReceiptCapability()

### Community 167 - "driver-activity.ts"
Cohesion: 0.70
Nodes (4): activityColumns, activityFilters(), brusselsDay(), civilDate()

### Community 168 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 171 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 172 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 173 - "company-portal/vehicles/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 174 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 175 - "view/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 176 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

## Knowledge Gaps
- **913 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+908 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1333 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **73 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateAdminUserToken()` connect `createErrorResponse` to `company-changes.ts`, `lib/auth.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _913 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.0652767878355904 - nodes in this community are weakly interconnected._
- **Why does `SharedSettlement()` connect `DriverSettlementCalculator.tsx` to `settlement-studio-motion.ts`, `Button`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.027124907612712492 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.06468155500413565 - nodes in this community are weakly interconnected._
- **Should `createPostgrestClient` be split into smaller, more focused modules?**
  _Cohesion score 0.04576771653543307 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 25 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 336 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
