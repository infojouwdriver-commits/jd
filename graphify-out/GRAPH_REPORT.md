# Graph Report - JOUW DRIVER  (2026-12-13)

## Corpus Check
- 710 files · ~300,056 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4119 nodes · 13852 edges · 216 communities (149 shown, 67 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 260 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1920c7ed`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- useLanguage
- Input
- createPostgrestClient
- Button
- usePreferences
- next
- useTripController.ts
- ref_react
- email-templates/route.ts
- stripe-billing.ts
- lib/auth.ts
- api.ts
- dependencies
- cn
- api-client.ts
- validateRequestBody
- ui.tsx
- trips/start/route.ts
- DriverMap.tsx
- BackgroundGeolocation
- package.json
- api-utils.ts
- session.tsx
- app/layout.tsx
- marketing-content.ts
- sidebar.tsx
- _layout.tsx
- 20261026_invoice_checkout.sql
- CompanyRegistration.tsx
- native-addresses.ts
- cbe-public-search.ts
- driver-app/package.json
- driver/taximeter/page.tsx
- BackgroundGeolocationService.java
- ref_node_fs
- mobile-location.ts
- PlatformLanding.tsx
- import-cbe-open-data.py
- dependencies
- use-toast.ts
- utils.ts
- mobile/package.json
- engine.ts
- company-social.ts
- vervoerbewijs.ts
- DriverShifts.tsx
- AuthProvider.tsx
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- jouww-cutover.mjs
- convert-database.mjs
- company-registrations/route.ts
- 20261019_shift_activity.sql
- update-customer-portal.sh
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- pdf-generator.ts
- welcome-config.ts
- form.tsx
- DriverRegisterForm.tsx
- ref_node_crypto
- TripPointJournal.java
- samples.ts
- compilerOptions
- ResetPasswordForm.tsx
- DriverSettlementCalculator.tsx
- DriverProfilePage.tsx
- municipal-test-documents.ts
- "schema".security_operations_centre
- 20261016_native_push.sql
- driver-shift-pdf.ts
- LegalDocument.tsx
- trip-journal.ts
- BackgroundGeolocation
- configure-stripe.mjs
- scripts
- command.tsx
- Override
- 20261019_driver_shifts.sql
- devDependencies
- carousel.tsx
- public-contact.ts
- receipt/page.tsx
- [resource]/page.tsx
- RouteMap.tsx
- approval-mail-scheduler.ts
- settings-model.ts
- push-worker.mjs
- LoginPageClient.tsx
- DriverGuideSection.tsx
- 20261012_accounts_messages.sql
- chart.tsx
- PublicInfo.tsx
- replies/route.ts
- DriverFleetShift.tsx
- renderer.ts
- "schema".security_fleet_locations
- AdminCompanyRegistration.tsx
- "schema".company_registrations
- class-variance-authority
- FaqPage.tsx
- chat/route.ts
- documents/route.ts
- RegisterForm.tsx
- LoginModal.tsx
- pagination.tsx
- sheet.tsx
- recover-db-log.mjs
- scripts
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- navigation-menu.tsx
- receipt-email-model.ts
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- HomepageAdSlotSection.tsx
- end/route.ts
- [...path]/route.ts
- driverShiftPdf
- driver-app/tsconfig.json
- LiveMap.tsx
- "schema".company_staff_events
- 20261019_email_identity.sql
- 20261109_chiron_realtime.sql
- 20261115_contact_approval_alerts.sql
- definitions.d.ts
- road-reports/route.ts
- contract.ts
- activate-chiron-production.sh
- publish-customer-runtime.sh
- update-customer-ui.sh
- AccountDeletion
- "schema".security_issue_subscription_demo
- "schema".security_email_contract
- 20261115_chiron_onboarding.sql
- "schema".road_reports
- contract-template.ts
- devDependencies
- 20261009_security.sql
- "schema".security_create_driver_account
- "schema".security_email_contract
- invoice_bank_snapshot
- 20261104_company_tariffs.sql
- 20261114_email_templates.sql
- 20261122_company_social_registration.sql
- container-scroll-animation.tsx
- driver-activity.ts
- prepare-customer-runtime.sh
- 20261023_app_experience.sql
- "schema".security_save_company_email
- AirportNotices
- company-portal/drivers/route.ts
- company-portal/vehicles/route.ts
- gdpr/data-subject-requests/route.ts
- invoices/send/route.ts
- view/route.ts
- websocket/route.ts
- ModeEnum
- backup.sh
- public.security_enroll_initial_owner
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
1. `createErrorResponse()` - 303 edges
2. `createSuccessResponse()` - 298 edges
3. `generateAdminUserToken()` - 281 edges
4. `cn()` - 230 edges
5. `CrudOperations` - 212 edges
6. `validateRequestBody()` - 189 edges
7. `Button` - 172 edges
8. `createPostgrestClient()` - 158 edges
9. `requestMiddleware()` - 135 edges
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

## Communities (216 total, 67 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (119): bcryptjs, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, GET (+111 more)

### Community 1 - "useLanguage"
Cohesion: 0.05
Nodes (90): Page(), Page(), Page(), CompanyDashboardPage(), DriverMessagesPage(), glassCard, Message, Reply (+82 more)

### Community 2 - "Input"
Cohesion: 0.06
Nodes (77): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, CompaniesPage(), CompaniesPageContent(), Company (+69 more)

### Community 3 - "createPostgrestClient"
Cohesion: 0.05
Nodes (68): welcomePayload(), command, GET, POST, GET, PUT, GET, POST (+60 more)

### Community 4 - "Button"
Cohesion: 0.07
Nodes (85): ApprovalRequest, ApprovalRequestsPage(), DriverRegistrationRequest, DriverRequestCard(), EmptyState(), GeneralRequestCard(), ChironSyncPage(), FailedTrip (+77 more)

### Community 5 - "usePreferences"
Cohesion: 0.11
Nodes (63): DriverMap(), Account(), ActiveTrip(), invoice(), ActiveTripMap(), useActivityFilters(), ActivityFilters(), AddressField() (+55 more)

### Community 6 - "next"
Cohesion: 0.04
Nodes (57): nextConfig, framer-motion, lucide-react, next, AdminLayout(), Page(), Page(), Page() (+49 more)

### Community 7 - "useTripController.ts"
Cohesion: 0.06
Nodes (57): login(), ActionGate, DriverVehicle, Context, enableBackgroundMeter(), stopBackgroundMeter(), syncCarPlayTrip(), completedBatchReceipt() (+49 more)

### Community 8 - "ref_react"
Cohesion: 0.06
Nodes (57): sonner, AccountDeletionsPage(), formatDate(), Request, ChironSettingsPage(), connectionButton(), testConnection(), Company (+49 more)

### Community 9 - "email-templates/route.ts"
Cohesion: 0.05
Nodes (63): resend, dynamic, GET(), headers, available(), GET, POST, schema (+55 more)

### Community 10 - "stripe-billing.ts"
Cohesion: 0.07
Nodes (60): stripe, runtime, runtime, BankInstructions, bankPaymentPayload(), invoiceBankPayload(), InvoicePaymentState, validIban() (+52 more)

### Community 11 - "lib/auth.ts"
Cohesion: 0.09
Nodes (57): callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField(), getDriverEmailCandidates() (+49 more)

### Community 12 - "api.ts"
Cohesion: 0.06
Nodes (50): AccountDeletionStatus, AccountInfo, ActivityPage, ActivityQuery, ActivityTrip, ApiError, CompanyRegistrationReceipt, createDriverApi() (+42 more)

### Community 13 - "dependencies"
Cohesion: 0.03
Nodes (66): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+58 more)

### Community 14 - "cn"
Cohesion: 0.05
Nodes (58): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-menubar, vaul, AccordionContent, AccordionItem, AccordionTrigger (+50 more)

### Community 15 - "api-client.ts"
Cohesion: 0.06
Nodes (48): ContractPrintPage(), PrintableContract, DriverLoginPage(), DriverNotificationsPage(), glassCard, Notification, requestNotificationPermission(), showBrowserNotification() (+40 more)

### Community 16 - "validateRequestBody"
Cohesion: 0.08
Nodes (41): connection, POST, driverInput, POST, registration, POST, POST, PUT (+33 more)

### Community 17 - "ui.tsx"
Cohesion: 0.08
Nodes (38): airportCopy, guidance, roadCopy, styles, appVersionLabel(), RoadArt(), BrandMark(), icon (+30 more)

### Community 18 - "trips/start/route.ts"
Cohesion: 0.09
Nodes (37): Company, POST, canonicalChironEnvironment(), chironDestination(), ChironError, numeric(), rideMessage(), serializeRideMessage() (+29 more)

### Community 19 - "DriverMap.tsx"
Cohesion: 0.08
Nodes (43): DriverMapProps, DriverMapView(), calculateRoute(), locate(), navigate(), showWholeRoute(), navigationBasemap, RouteStatus (+35 more)

### Community 20 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 21 - "package.json"
Cohesion: 0.05
Nodes (41): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+33 more)

### Community 22 - "api-utils.ts"
Cohesion: 0.08
Nodes (36): GET, normalizeUrlPreview(), ApiParams, appendCorsHeaders(), clearCookie(), extractBearerToken(), getAllowedOrigin(), getConfiguredHostnames() (+28 more)

### Community 23 - "session.tsx"
Cohesion: 0.10
Nodes (31): App(), logout(), styles, createActionGate(), apiConnectionKey(), DriverProfile, DriverTripSummary, clearReceiptCache() (+23 more)

### Community 24 - "app/layout.tsx"
Cohesion: 0.07
Nodes (35): next-themes, DriverLayout(), dynamic, metadata, RootLayout(), viewport, apiFetch(), buildApiUrl() (+27 more)

### Community 25 - "marketing-content.ts"
Cohesion: 0.14
Nodes (31): dynamicParams, generateMetadata(), Props, SolutionsPage(), dynamicParams, generateMetadata(), Props, SolutionPage() (+23 more)

### Community 26 - "sidebar.tsx"
Cohesion: 0.07
Nodes (31): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupAction (+23 more)

### Community 27 - "_layout.tsx"
Cohesion: 0.08
Nodes (31): Period, periodDates(), validDay(), validRange(), DriverMessage, DriverNotification, Layout(), Navigation() (+23 more)

### Community 28 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 29 - "CompanyRegistration.tsx"
Cohesion: 0.09
Nodes (27): CompanyRegistrationScreen(), advance(), change(), draft(), field(), sendCode(), validate(), englishOffer (+19 more)

### Community 30 - "native-addresses.ts"
Cohesion: 0.10
Nodes (33): airportPlaces, airportQueries, buildBelgianSearchUrl(), categories, clean(), coordinate(), countries, createAddressSearch() (+25 more)

### Community 31 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (31): saxes, errors, POST, query, headers, input, POST, unavailable() (+23 more)

### Community 32 - "driver-app/package.json"
Cohesion: 0.06
Nodes (32): eslint, react, react-dom, @types/react, typescript, zod, main, name (+24 more)

### Community 33 - "driver/taximeter/page.tsx"
Cohesion: 0.10
Nodes (31): BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), DriverActionButton(), GlassCard(), LocationPoint (+23 more)

### Community 34 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 35 - "ref_node_fs"
Cohesion: 0.09
Nodes (18): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv(), compose(), directory (+10 more)

### Community 36 - "mobile-location.ts"
Cohesion: 0.11
Nodes (23): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch() (+15 more)

### Community 37 - "PlatformLanding.tsx"
Cohesion: 0.12
Nodes (19): metadata, generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, Cinema(), homeAlternates (+11 more)

### Community 38 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 39 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+21 more)

### Community 40 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 41 - "utils.ts"
Cohesion: 0.07
Nodes (20): clsx, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-slider, react-day-picker, react-resizable-panels (+12 more)

### Community 42 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 43 - "engine.ts"
Cohesion: 0.16
Nodes (21): qrcode, gsap, qrcode, three, cinematicCopy, CinematicText, mountCinema(), render() (+13 more)

### Community 44 - "company-social.ts"
Cohesion: 0.13
Nodes (23): jose, apply, headers, url, GET(), metadata, RegistrationPage(), appleKeys (+15 more)

### Community 45 - "vervoerbewijs.ts"
Cohesion: 0.13
Nodes (22): dynamic, GET(), headers, runtime, chironColor(), chironLabel(), fmtDateTime(), fmtGps() (+14 more)

### Community 46 - "DriverShifts.tsx"
Cohesion: 0.13
Nodes (21): ShiftPage(), DocumentQr(), DriverShifts(), downloadPdf(), statuses, shiftCopy, DriverShift, km (+13 more)

### Community 47 - "AuthProvider.tsx"
Cohesion: 0.12
Nodes (23): attemptSilentRefresh(), AuthContext, AuthContextType, AuthProvider(), AuthProviderProps, CookieBanner(), CookieCategory, DEFAULT_CATEGORIES (+15 more)

### Community 48 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 49 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 50 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 51 - "convert-database.mjs"
Cohesion: 0.17
Nodes (20): main(), convertExport(), EXCLUDED, identifier(), integer(), JsonNumber, literal(), main() (+12 more)

### Community 52 - "company-registrations/route.ts"
Cohesion: 0.20
Nodes (21): PUT, review, DELETE, document(), failed(), GET, positiveId(), POST (+13 more)

### Community 53 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 54 - "update-customer-portal.sh"
Cohesion: 0.09
Nodes (21): BILLING_MAIL_MIGRATION, BILLING_MIGRATION, COMPANY_STAFF_MIGRATION, CONTRACT_BILLING_MIGRATION, CUSTOMER_IMAGE, CUSTOMER_REVISION, EMAIL_IDENTITY_MIGRATION, FLEET_MIGRATION (+13 more)

### Community 55 - "20261018_contract_billing.sql"
Cohesion: 0.12
Nodes (12): contract_registration_request, contract_signature_request, "schema".security_activate_contract_billing(), "schema".security_contract_credit_snapshot(), "schema".security_guard_contract_profile(), "schema".security_preserve_signed_contract(), "schema".security_review_company_subscription(), "schema".security_sign_company_contract() (+4 more)

### Community 56 - "20261024_stripe_billing.sql"
Cohesion: 0.15
Nodes (14): "schema".security_stripe_allocate(), "schema".security_stripe_authorize(), "schema".security_stripe_begin(), "schema".security_stripe_lifecycle_guard(), "schema".security_stripe_receipt_preserved(), "schema".stripe_billing_events, "schema".stripe_enrollments, "schema".stripe_payment_receipts (+6 more)

### Community 57 - "pdf-generator.ts"
Cohesion: 0.11
Nodes (10): ChironTestMessage, structuredPaymentReference(), AcceptanceTestReport, CompanyInfo, CompanyInvoiceData, DriverInfo, PDFGenerator, TestResult (+2 more)

### Community 58 - "welcome-config.ts"
Cohesion: 0.16
Nodes (17): APP_ORIGIN, LEGACY_APP_ORIGIN, DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record() (+9 more)

### Community 59 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 60 - "DriverRegisterForm.tsx"
Cohesion: 0.12
Nodes (21): DriverRegisterForm(), DriverRegisterFormProps, FormField(), ProgressHeader(), Step1Data, step1Schema, Step2Data, step2Schema (+13 more)

### Community 61 - "ref_node_crypto"
Cohesion: 0.11
Nodes (12): createEnrollmentHandler(), escapeHtml(), totp(), base, checks, headers, now, required (+4 more)

### Community 63 - "samples.ts"
Cohesion: 0.18
Nodes (16): copy, verificationDesign(), VerificationPurpose, copy, invoiceDesign(), InvoiceEmailData, InvoiceMailPurpose, driverReportDesign() (+8 more)

### Community 64 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 65 - "ResetPasswordForm.tsx"
Cohesion: 0.14
Nodes (15): close(), @hookform/resolvers, react-hook-form, GoogleLoginButton(), LoginFormData, LoginFormProps, loginSchema, EmailFormData (+7 more)

### Community 66 - "DriverSettlementCalculator.tsx"
Cohesion: 0.19
Nodes (12): DriverSettlementCalculator(), download(), fields, summary, MarketingLocale, calculatorText(), calculateSettlement(), cents() (+4 more)

### Community 67 - "DriverProfilePage.tsx"
Cohesion: 0.17
Nodes (15): DeletionStatusPage(), AdminAccountPage(), DriverProfileRoute(), AccountDeletion(), submit(), AccountSettings(), AccountTab(), DriverData (+7 more)

### Community 68 - "municipal-test-documents.ts"
Cohesion: 0.25
Nodes (15): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+7 more)

### Community 70 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 71 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 72 - "driver-shift-pdf.ts"
Cohesion: 0.22
Nodes (9): jspdf, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, drawPdfQr(), renderTariffSheet() (+1 more)

### Community 73 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 74 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 76 - "configure-stripe.mjs"
Cohesion: 0.16
Nodes (10): dir, checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys (+2 more)

### Community 77 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:convert, db:import-staging, dev, dev:debug, lint, preflight (+8 more)

### Community 78 - "command.tsx"
Cohesion: 0.17
Nodes (14): cmdk, @radix-ui/react-dialog, @radix-ui/react-popover, CompanyPicker(), Command, CommandDialog(), CommandEmpty, CommandGroup (+6 more)

### Community 79 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 80 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 81 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+7 more)

### Community 82 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 83 - "public-contact.ts"
Cohesion: 0.24
Nodes (11): POST(), result(), sites, contactEmailDesign(), contactCopy, ContactSubmission, contactTopics, supportEmail (+3 more)

### Community 84 - "receipt/page.tsx"
Cohesion: 0.28
Nodes (12): ReceiptPage(), ReceiptWorkspace(), ExperienceFrame(), ExperienceGauge(), experienceWords, HomeInstruments(), ReceiptPrinter(), ReferenceMeter() (+4 more)

### Community 85 - "[resource]/page.tsx"
Cohesion: 0.22
Nodes (12): generateMetadata(), getPage(), isResource(), MarketingResource(), Props, calculatorCopy, calculatorDescription, chironGuide (+4 more)

### Community 86 - "RouteMap.tsx"
Cohesion: 0.22
Nodes (12): RouteCoords, encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl(), DrivingRoute, fetchDrivingRoute() (+4 more)

### Community 87 - "approval-mail-scheduler.ts"
Cohesion: 0.24
Nodes (11): register(), accountDeletionPage, approvalPath(), ApprovalTab, sendPendingApprovalAlerts(), startApprovalMailScheduler(), run(), accountDeletionEmailDesign() (+3 more)

### Community 88 - "settings-model.ts"
Cohesion: 0.18
Nodes (12): emailLanguages, templateIds, emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit, paragraph (+4 more)

### Community 89 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 90 - "LoginPageClient.tsx"
Cohesion: 0.32
Nodes (11): dynamic, LoginPage(), CompanyLoginForm(), LoginForm(), LoginPageClient(), LoginPageContent(), RegisterForm(), ResetPasswordForm() (+3 more)

### Community 91 - "DriverGuideSection.tsx"
Cohesion: 0.22
Nodes (11): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+3 more)

### Community 92 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 93 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 94 - "PublicInfo.tsx"
Cohesion: 0.24
Nodes (8): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations

### Community 95 - "replies/route.ts"
Cohesion: 0.38
Nodes (8): GET, POST, GET, POST, accessibleMessage(), fields, messageId(), writeMessage()

### Community 96 - "DriverFleetShift.tsx"
Cohesion: 0.29
Nodes (9): copy, DriverFleetShift(), registerFleetSharingStopper(), distanceMetres(), FleetLocationRow, FleetPoint, FleetWorkStatus, isPublishableFleetPoint() (+1 more)

### Community 97 - "renderer.ts"
Cohesion: 0.26
Nodes (11): editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailMessageHtml(), escapeEmail(), isEditableTemplate(), labels (+3 more)

### Community 98 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 99 - "AdminCompanyRegistration.tsx"
Cohesion: 0.18
Nodes (10): submit(), CbeCompany, cbeStatus, companyFields, driverFields, Field, fieldValues(), kboField (+2 more)

### Community 100 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 101 - "class-variance-authority"
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 102 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 103 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 104 - "documents/route.ts"
Cohesion: 0.27
Nodes (8): GET, handler, POST, GET, POST, pricingHandler, activeCompanyTariffs(), indicativeFare()

### Community 105 - "RegisterForm.tsx"
Cohesion: 0.24
Nodes (8): CredentialsFormData, credentialsSchema, RegisterFormProps, VerificationFormData, verificationSchema, InputOTP, InputOTPGroup, InputOTPSeparator

### Community 106 - "LoginModal.tsx"
Cohesion: 0.22
Nodes (8): LoginModalProps, ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET, LandingLanguage, landingTranslations

### Community 107 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 108 - "sheet.tsx"
Cohesion: 0.24
Nodes (9): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants (+1 more)

### Community 109 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 110 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, android, ios, lint, prebuild, start, test, typecheck (+1 more)

### Community 111 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 112 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 113 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 114 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 115 - "receipt-email-model.ts"
Cohesion: 0.22
Nodes (8): Draft, IssuedReceipt, localized, ReceiptAd, receiptAdSchema, receiptEmailHtml(), ReceiptLanguage, receiptSendSchema

### Community 116 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 117 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 118 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 119 - "HomepageAdSlotSection.tsx"
Cohesion: 0.36
Nodes (6): dompurify, dompurify, DefaultPromoBlock(), HomepageAdSlot, HomepageAdSlotSection(), sanitizeHtml()

### Community 120 - "end/route.ts"
Cohesion: 0.43
Nodes (6): generateTripHash(), generateTripUuid(), getRetentionDate(), POST, tripDelivery(), completedTripTimes()

### Community 121 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 122 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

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

### Community 130 - "road-reports/route.ts"
Cohesion: 0.38
Nodes (6): airportPosition, command, coordinates, driverClient(), GET, POST

### Community 131 - "contract.ts"
Cohesion: 0.43
Nodes (5): contractInvitation(), contractDesign(), ContractEmailData, copy, SignatureEvidence

### Community 132 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 133 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 134 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 135 - "AccountDeletion"
Cohesion: 0.53
Nodes (6): AccountDeletion(), check(), open(), run(), submit(), ownerKey()

### Community 139 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 140 - "contract-template.ts"
Cohesion: 0.40
Nodes (4): CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 141 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 146 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 147 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 149 - "container-scroll-animation.tsx"
Cohesion: 0.50
Nodes (4): ContainerScroll(), ContainerScrollProps, Header(), HeaderProps

### Community 150 - "driver-activity.ts"
Cohesion: 0.70
Nodes (4): activityColumns, activityFilters(), brusselsDay(), civilDate()

### Community 151 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 154 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 155 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 156 - "company-portal/vehicles/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 157 - "gdpr/data-subject-requests/route.ts"
Cohesion: 0.83
Nodes (3): POST, VALID_TYPES, calendarMonthDeadline()

### Community 158 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 159 - "view/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 160 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 161 - "ModeEnum"
Cohesion: 0.50
Nodes (4): ModeEnum, LOGIN, REGISTER, RESET

### Community 171 - "PortalEnum"
Cohesion: 0.67
Nodes (3): PortalEnum, ADMIN, COMPANY

## Knowledge Gaps
- **878 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+873 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1263 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateAdminUserToken()` connect `createErrorResponse` to `validateRequestBody`, `lib/auth.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _878 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.06613296206056388 - nodes in this community are weakly interconnected._
- **Why does `requestMiddleware()` connect `createPostgrestClient` to `createErrorResponse`, `email-templates/route.ts`, `lib/auth.ts`, `api-utils.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `useLanguage` be split into smaller, more focused modules?**
  _Cohesion score 0.046908315565031986 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.05640222190571144 - nodes in this community are weakly interconnected._
- **Should `createPostgrestClient` be split into smaller, more focused modules?**
  _Cohesion score 0.05192465192465193 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 193 unresolved internal-endpoint edges and 24 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 307 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
