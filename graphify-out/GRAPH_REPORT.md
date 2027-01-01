# Graph Report - JOUW DRIVER  (2027-01-01)

## Corpus Check
- 739 files · ~317,408 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4356 nodes · 14507 edges · 225 communities (153 shown, 72 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `56b4d264`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- ref_react
- Button
- Input
- createPostgrestClient
- useLanguage
- marketing-content.ts
- usePreferences
- next
- stripe-billing.ts
- AuthProvider.tsx
- ref_node_crypto
- ActiveTripMap.tsx
- lib/auth.ts
- cn
- dependencies
- end/route.ts
- session.tsx
- ref_zod
- LanguageContext.tsx
- api-utils.ts
- useTripController.ts
- api.ts
- package.json
- preferences.tsx
- BackgroundGeolocation
- dependencies
- CompanyRegistration.tsx
- settlement-studio-export.ts
- sidebar.tsx
- 20261026_invoice_checkout.sql
- DriverDashboard.tsx
- cbe-public-search.ts
- getAuthRoles
- BackgroundGeolocationService.java
- driver-app/package.json
- driver/taximeter/page.tsx
- DriverShifts.tsx
- mobile-location.ts
- SettlementStudioImport.tsx
- import-cbe-open-data.py
- use-toast.ts
- native-addresses.ts
- company-social.ts
- CookieBanner.tsx
- mobile/package.json
- public-contact.ts
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- next_api/contracts/route.ts
- jouww-cutover.mjs
- SiteAIAgent.tsx
- 20261019_shift_activity.sql
- ref_node_fs
- update-customer-portal.sh
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- pdf-generator.ts
- vervoerbewijs.ts
- welcome-config.ts
- DriverSettlementCalculator.tsx
- 20261226_fleet_offer.sql
- DriverShiftWorkspace.tsx
- samples.ts
- TripPointJournal.java
- compilerOptions
- renderer.ts
- municipal-test-documents.ts
- DriverSettlementsPanel.tsx
- "schema".security_operations_centre
- 20261016_native_push.sql
- LegalDocument.tsx
- trip-journal.ts
- BackgroundGeolocation
- app/taximeter/page.tsx
- scripts
- command.tsx
- convert-database.mjs
- documents/route.ts
- Override
- 20261019_driver_shifts.sql
- devDependencies
- carousel.tsx
- apply-release.mjs
- receipts/[token]/route.ts
- company-pricing.ts
- 20261226_shift_privacy.sql
- form.tsx
- RouteMap.tsx
- settlement-extraction/route.ts
- push-worker.mjs
- settings-model.ts
- 20261012_accounts_messages.sql
- 20261203_driver_settlement_studio.sql
- chart.tsx
- "schema".security_fleet_locations
- settlements/[token]/page.tsx
- AdminCompanyRegistration.tsx
- "schema".company_registrations
- HomepageAdSlotSection.tsx
- FaqPage.tsx
- chat/route.ts
- DriverGuideSection.tsx
- pagination.tsx
- configure-stripe.mjs
- recover-db-log.mjs
- PickupLocation.tsx
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- mountCinema
- navigation-menu.tsx
- toggle-group.tsx
- drawer.tsx
- sheet.tsx
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- ContractDocument.tsx
- activity/route.ts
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
- EmailTemplatesPanel
- contract.ts
- activate-chiron-production.sh
- publish-customer-runtime.sh
- update-customer-ui.sh
- "schema".security_issue_subscription_demo
- "schema".security_email_contract
- 20261115_chiron_onboarding.sql
- "schema".road_reports
- gifenc.d.ts
- admin-enrollment.mjs
- run
- 20261009_security.sql
- "schema".security_create_driver_account
- "schema".security_email_contract
- invoice_bank_snapshot
- 20261104_company_tariffs.sql
- 20261114_email_templates.sql
- 20261122_company_social_registration.sql
- ModeEnum
- container-scroll-animation.tsx
- prepare-customer-runtime.sh
- save
- 20261023_app_experience.sql
- "schema".security_save_company_email
- scroll-area.tsx
- calendar.tsx
- resizable.tsx
- AirportNotices
- company-portal/drivers/route.ts
- invoices/send/route.ts
- websocket/route.ts
- ModeEnum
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
7. `Button` - 176 edges
8. `createPostgrestClient()` - 162 edges
9. `requestMiddleware()` - 138 edges
10. `useLanguage()` - 122 edges

## Surprising Connections (you probably didn't know these)
- `locate()` --indirect_call--> `value()`  [INFERRED]
  driver-app/src/experience/PickupLocation.tsx → scripts/convert-database.mjs
- `load()` --indirect_call--> `endpoint()`  [INFERRED]
  src/app/admin/account-deletions/page.tsx → driver-app/src/native-addresses.ts
- `complete()` --indirect_call--> `endpoint()`  [INFERRED]
  src/app/admin/account-deletions/page.tsx → driver-app/src/native-addresses.ts
- `publish()` --indirect_call--> `draft()`  [INFERRED]
  src/components/app-experience/AppExperiencePanel.tsx → driver-app/src/experience/CompanyRegistration.tsx
- `send()` --indirect_call--> `endpoint()`  [INFERRED]
  src/components/company/DriverSettlementsPanel.tsx → driver-app/src/native-addresses.ts

## Import Cycles
- 2-file cycle: `src/lib/api-utils.ts -> src/lib/create-response.ts -> src/lib/api-utils.ts`
- 2-file cycle: `driver-app/src/experience/session.tsx -> driver-app/src/experience/shift-state.tsx -> driver-app/src/experience/session.tsx`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`

## Communities (225 total, 72 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (127): POST, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, DELETE (+119 more)

### Community 1 - "ref_react"
Cohesion: 0.03
Nodes (101): close(), class-variance-authority, @hookform/resolvers, react-hook-form, Request, kinds, Company, Issued (+93 more)

### Community 2 - "Button"
Cohesion: 0.05
Nodes (77): ApprovalRequest, ApprovalRequestsPage(), DriverRegistrationRequest, DriverRequestCard(), EmptyState(), GeneralRequestCard(), ChironSettingsPage(), connectionButton() (+69 more)

### Community 3 - "Input"
Cohesion: 0.09
Nodes (87): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, ChironSyncPage(), CompanyContractsPage(), EditCompanyPage() (+79 more)

### Community 4 - "createPostgrestClient"
Cohesion: 0.05
Nodes (69): command, GET, GET, PUT, command, filters, GET, POST (+61 more)

### Community 5 - "useLanguage"
Cohesion: 0.04
Nodes (75): framer-motion, DriverNotificationsPage(), glassCard, Notification, requestNotificationPermission(), showBrowserNotification(), DriverProfileRoute(), DriverTestPage() (+67 more)

### Community 6 - "marketing-content.ts"
Cohesion: 0.05
Nodes (74): metadata, generateMetadata(), LocalizedHome(), Props, guide, Estimator(), details(), dynamicParams (+66 more)

### Community 7 - "usePreferences"
Cohesion: 0.12
Nodes (56): ActivityPage, RevenueSummary, Account(), AccountDeletion(), secureOptions, ActiveTrip(), ActiveTripMap(), AddressField() (+48 more)

### Community 8 - "next"
Cohesion: 0.05
Nodes (63): nextConfig, lucide-react, next, sonner, FailedTrip, Company, Contract, Signature (+55 more)

### Community 9 - "stripe-billing.ts"
Cohesion: 0.07
Nodes (62): stripe, runtime, runtime, register(), BankInstructions, bankPaymentPayload(), invoiceBankPayload(), InvoicePaymentState (+54 more)

### Community 10 - "AuthProvider.tsx"
Cohesion: 0.05
Nodes (56): AdminLayout(), DashboardPage(), DriverLayout(), DriverLoginPage(), attemptSilentRefresh(), AuthContext, AuthContextType, AuthProvider() (+48 more)

### Community 11 - "ref_node_crypto"
Cohesion: 0.06
Nodes (55): resend, POST(), result(), sites, command, POST, POST, POST (+47 more)

### Community 12 - "ActiveTripMap.tsx"
Cohesion: 0.06
Nodes (55): DriverMap(), DriverMapProps, DriverMapView(), calculateRoute(), navigate(), showWholeRoute(), RouteStatus, token (+47 more)

### Community 13 - "lib/auth.ts"
Cohesion: 0.09
Nodes (57): callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField(), getDriverEmailCandidates() (+49 more)

### Community 14 - "cn"
Cohesion: 0.05
Nodes (63): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, @radix-ui/react-menubar, @radix-ui/react-radio-group, AccordionContent, AccordionItem (+55 more)

### Community 15 - "dependencies"
Cohesion: 0.03
Nodes (70): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+62 more)

### Community 16 - "end/route.ts"
Cohesion: 0.08
Nodes (37): connection, GET, GET, POST, POST, generateTripHash(), generateTripUuid(), getRetentionDate() (+29 more)

### Community 17 - "session.tsx"
Cohesion: 0.06
Nodes (46): App(), logout(), styles, ActionGate, createActionGate(), apiConnectionKey(), DriverProfile, DriverTripSummary (+38 more)

### Community 18 - "ref_zod"
Cohesion: 0.07
Nodes (46): bcryptjs, dynamic, GET(), headers, GET, POST, schema, POST (+38 more)

### Community 19 - "LanguageContext.tsx"
Cohesion: 0.06
Nodes (40): cinematicCopy, CinematicText, KineticBeat, kineticStory, homeAlternates, copy, FleetTour(), downloadCopy (+32 more)

### Community 20 - "api-utils.ts"
Cohesion: 0.06
Nodes (48): GET, POST, VALID_TYPES, GET, POST, GET, POST, unavailable (+40 more)

### Community 21 - "useTripController.ts"
Cohesion: 0.07
Nodes (42): login(), DriverVehicle, Context, enableBackgroundMeter(), stopBackgroundMeter(), completedBatchReceipt(), locate(), journalBytes() (+34 more)

### Community 22 - "api.ts"
Cohesion: 0.06
Nodes (46): AccountDeletionStatus, AccountInfo, ActivityQuery, ActivityTrip, ApiError, createDriverApi(), downloadPdf(), loadProfile() (+38 more)

### Community 23 - "package.json"
Cohesion: 0.04
Nodes (51): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+43 more)

### Community 24 - "preferences.tsx"
Cohesion: 0.07
Nodes (39): Period, periodDates(), validDay(), validRange(), Layout(), Navigation(), ActivityProvider(), Context (+31 more)

### Community 25 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 26 - "dependencies"
Cohesion: 0.04
Nodes (43): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+35 more)

### Community 27 - "CompanyRegistration.tsx"
Cohesion: 0.09
Nodes (33): CompanyRegistrationReceipt, CompanyRegistrationScreen(), advance(), change(), draft(), field(), sendCode(), validate() (+25 more)

### Community 28 - "settlement-studio-export.ts"
Cohesion: 0.12
Nodes (28): exceljs, fflate, formats, SettlementStudioPreview(), labels, studioCopy(), StudioLabel, studioMoney() (+20 more)

### Community 29 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 30 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 31 - "DriverDashboard.tsx"
Cohesion: 0.11
Nodes (30): DeletionStatusPage(), AccountDeletionsPage(), formatDate(), AdminAccountPage(), CompanySettingsPage(), AdminFleetPage(), AcceptanceTestPage(), AccountDeletion() (+22 more)

### Community 32 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (32): saxes, errors, POST, query, headers, input, POST, unavailable() (+24 more)

### Community 33 - "getAuthRoles"
Cohesion: 0.11
Nodes (24): GET, resolveDistributorInfo(), resolveEffectiveUserType(), driverInput, POST, registration, POST, PUT (+16 more)

### Community 34 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 35 - "driver-app/package.json"
Cohesion: 0.07
Nodes (32): eslint, react, react-dom, @types/react, typescript, zod, main, name (+24 more)

### Community 36 - "driver/taximeter/page.tsx"
Cohesion: 0.11
Nodes (29): placeCopy, rememberPlace(), BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), DriverActionButton() (+21 more)

### Community 37 - "DriverShifts.tsx"
Cohesion: 0.14
Nodes (24): qrcode, qrcode, ShiftPage(), failure(), GET, DocumentQr(), DriverShifts(), downloadPdf() (+16 more)

### Community 38 - "mobile-location.ts"
Cohesion: 0.11
Nodes (23): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch() (+15 more)

### Community 39 - "SettlementStudioImport.tsx"
Cohesion: 0.16
Nodes (27): SettlementStudioImport(), ai(), choose(), extract(), sourceFile(), targetFor(), uploadMime(), AdjustmentKind (+19 more)

### Community 40 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 41 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 42 - "native-addresses.ts"
Cohesion: 0.15
Nodes (27): airportPlaces, airportQueries, buildBelgianSearchUrl(), categories, clean(), coordinate(), countries, createAddressSearch() (+19 more)

### Community 43 - "company-social.ts"
Cohesion: 0.12
Nodes (23): jose, apply, headers, url, GET(), dynamic, LoginPage(), metadata (+15 more)

### Community 44 - "CookieBanner.tsx"
Cohesion: 0.12
Nodes (21): next-themes, dynamic, metadata, RootLayout(), viewport, CookieBanner(), CookieCategory, DEFAULT_CATEGORIES (+13 more)

### Community 45 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 46 - "public-contact.ts"
Cohesion: 0.13
Nodes (19): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+11 more)

### Community 47 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 48 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 49 - "next_api/contracts/route.ts"
Cohesion: 0.18
Nodes (23): cents, db(), dynamic, edit, failure(), GET, notice, POST (+15 more)

### Community 50 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 51 - "SiteAIAgent.tsx"
Cohesion: 0.14
Nodes (24): apiFetch(), ApiResponse, buildApiUrl(), ChatMessage, ConversationStep, detectChangeIntent(), detectSearchIntent(), formatEntityInfo() (+16 more)

### Community 52 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 53 - "ref_node_fs"
Cohesion: 0.12
Nodes (10): compose(), directory, env, [image, revision, target], lock, root, run(), mobileConfig() (+2 more)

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

### Community 58 - "vervoerbewijs.ts"
Cohesion: 0.14
Nodes (17): jspdf, configurePdfFonts(), chironColor(), chironLabel(), fmtDateTime(), fmtGps(), fmtTime(), generateVervoerbewijs() (+9 more)

### Community 59 - "welcome-config.ts"
Cohesion: 0.18
Nodes (17): DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record(), sameWelcomeContent(), validWelcomePoster() (+9 more)

### Community 60 - "DriverSettlementCalculator.tsx"
Cohesion: 0.11
Nodes (13): formats, icons, StudioInputMode, studioInputModes, MarketingLocale, calculatorText(), calculateSettlement(), cents() (+5 more)

### Community 61 - "20261226_fleet_offer.sql"
Cohesion: 0.15
Nodes (11): fleet_activation_once, "schema".fleet_notices, "schema".fleet_rates, "schema".fleet_rewards, "schema".fleet_starts, "schema".fleet_terms, "schema".security_fleet_notice(), "schema".security_fleet_start() (+3 more)

### Community 62 - "DriverShiftWorkspace.tsx"
Cohesion: 0.21
Nodes (15): ReceiptPage(), ReceiptWorkspace(), ExperienceFrame(), ExperienceGauge(), experienceWords, HomeInstruments(), ReceiptPrinter(), ReferenceMeter() (+7 more)

### Community 63 - "samples.ts"
Cohesion: 0.18
Nodes (17): GET, copy, verificationDesign(), VerificationPurpose, copy, invoiceDesign(), InvoiceEmailData, InvoiceMailPurpose (+9 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 66 - "renderer.ts"
Cohesion: 0.15
Nodes (17): Draft, editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailLanguages, emailMessageHtml(), escapeEmail() (+9 more)

### Community 67 - "municipal-test-documents.ts"
Cohesion: 0.25
Nodes (15): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+7 more)

### Community 69 - "DriverSettlementsPanel.tsx"
Cohesion: 0.21
Nodes (13): DriverSettlementsPanel(), choose(), downloadGroup(), send(), status(), Version, DriverSettlementCalculator(), exportReport() (+5 more)

### Community 70 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 71 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 72 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 73 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 75 - "app/taximeter/page.tsx"
Cohesion: 0.24
Nodes (13): idleSearch, Place, TaximeterPage(), TripData, GpsLocationButton(), cleanup(), finish(), useAddressSearch() (+5 more)

### Community 76 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:convert, db:import-staging, dev, dev:debug, lint, preflight (+8 more)

### Community 77 - "command.tsx"
Cohesion: 0.17
Nodes (14): cmdk, @radix-ui/react-dialog, @radix-ui/react-popover, CompanyPicker(), Command, CommandDialog(), CommandEmpty, CommandGroup (+6 more)

### Community 78 - "convert-database.mjs"
Cohesion: 0.25
Nodes (13): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), value() (+5 more)

### Community 79 - "documents/route.ts"
Cohesion: 0.21
Nodes (11): Company, GET, handler, POST, activeCompanyTariffs(), CompanyTariff, drawPdfQr(), Quote (+3 more)

### Community 80 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 81 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 82 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+7 more)

### Community 83 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 84 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 85 - "receipts/[token]/route.ts"
Cohesion: 0.25
Nodes (12): dynamic, GET(), headers, runtime, getVervoerbewijsArrayBuffer(), VervoerbewijsData, documentOrigin, receiptCapability() (+4 more)

### Community 86 - "company-pricing.ts"
Cohesion: 0.27
Nodes (12): GET, PUT, CompanyPricing, companyPricingPatch(), companyTariffs(), defaults, driverPricing(), normalizeCompanyPricing() (+4 more)

### Community 87 - "20261226_shift_privacy.sql"
Cohesion: 0.21
Nodes (7): clear_fleet_on_shift_stop, idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_shift_location_clear(), "schema".security_update_driver_fleet_location()

### Community 88 - "form.tsx"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, @radix-ui/react-slot, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 89 - "RouteMap.tsx"
Cohesion: 0.22
Nodes (12): RouteCoords, encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl(), DrivingRoute, fetchDrivingRoute() (+4 more)

### Community 90 - "settlement-extraction/route.ts"
Cohesion: 0.19
Nodes (13): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+5 more)

### Community 91 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 92 - "settings-model.ts"
Cohesion: 0.19
Nodes (11): templateIds, emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit, paragraph, saveEmailSettingsSchema (+3 more)

### Community 93 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 94 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 95 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 96 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 97 - "settlements/[token]/page.tsx"
Cohesion: 0.27
Nodes (9): dynamic, metadata, SettlementLink(), SharedSettlement(), Grant, mac(), payloadType, readSettlementShare() (+1 more)

### Community 98 - "AdminCompanyRegistration.tsx"
Cohesion: 0.18
Nodes (10): submit(), CbeCompany, cbeStatus, companyFields, driverFields, Field, fieldValues(), kboField (+2 more)

### Community 99 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 100 - "HomepageAdSlotSection.tsx"
Cohesion: 0.31
Nodes (7): dompurify, FloatingCard(), FloatingCardProps, DefaultPromoBlock(), HomepageAdSlot, HomepageAdSlotSection(), sanitizeHtml()

### Community 101 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 102 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 103 - "DriverGuideSection.tsx"
Cohesion: 0.27
Nodes (9): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+1 more)

### Community 104 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 105 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 106 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 107 - "PickupLocation.tsx"
Cohesion: 0.28
Nodes (8): Failure, messages, locate(), useRoadReports(), submit(), freshSearchPoint(), NativeAddress, reverseBelgianAddress()

### Community 108 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 109 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 110 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 111 - "mountCinema"
Cohesion: 0.31
Nodes (6): gsap, Cinema(), sync(), mountCinema(), show(), syncMotion()

### Community 112 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 113 - "toggle-group.tsx"
Cohesion: 0.31
Nodes (7): @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 114 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 115 - "sheet.tsx"
Cohesion: 0.28
Nodes (8): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants

### Community 116 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 117 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 118 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 119 - "ContractDocument.tsx"
Cohesion: 0.32
Nodes (5): dompurify, CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 120 - "activity/route.ts"
Cohesion: 0.54
Nodes (6): GET, activityColumns, activityFilters(), brusselsDay(), civilDate(), summarizeActivity()

### Community 121 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 122 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

### Community 123 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 124 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 125 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 126 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

### Community 127 - "LiveMap.tsx"
Cohesion: 0.33
Nodes (5): leaflet, LiveMap(), LiveMapPoint, Props, words

### Community 129 - "20261019_email_identity.sql"
Cohesion: 0.33
Nodes (3): "schema".security_attempt_email_code(), "schema".security_reset_email_password(), "schema".security_submit_verified_company_subscription()

### Community 130 - "20261109_chiron_realtime.sql"
Cohesion: 0.38
Nodes (3): record_trip_shift, trips_company_realtime_platform_ref_idx, trips_driver_realtime_active_idx

### Community 131 - "20261115_contact_approval_alerts.sql"
Cohesion: 0.33
Nodes (4): approval_mail, approval_mail_ready, "schema".approval_mail_outbox, "schema".security_reserve_mail()

### Community 132 - "definitions.d.ts"
Cohesion: 0.29
Nodes (3): BackgroundGeolocationPlugin, CallbackError, WatcherOptions

### Community 133 - "database-readiness.mjs"
Cohesion: 0.29
Nodes (5): base, checks, headers, now, required

### Community 134 - "EmailTemplatesPanel"
Cohesion: 0.33
Nodes (3): EmailTemplatesPage(), EmailTemplatesPanel(), isEditableTemplate()

### Community 135 - "contract.ts"
Cohesion: 0.43
Nodes (5): contractInvitation(), contractDesign(), ContractEmailData, copy, SignatureEvidence

### Community 136 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 137 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 138 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 142 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 144 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 145 - "run"
Cohesion: 0.40
Nodes (5): check(), open(), run(), submit(), ownerKey()

### Community 150 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 151 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 153 - "ModeEnum"
Cohesion: 0.40
Nodes (5): ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET

### Community 154 - "container-scroll-animation.tsx"
Cohesion: 0.50
Nodes (4): ContainerScroll(), ContainerScrollProps, Header(), HeaderProps

### Community 155 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 156 - "save"
Cohesion: 0.50
Nodes (4): clearForm(), commit(), retry(), save()

### Community 159 - "scroll-area.tsx"
Cohesion: 0.67
Nodes (3): @radix-ui/react-scroll-area, ScrollArea, ScrollBar

### Community 160 - "calendar.tsx"
Cohesion: 0.50
Nodes (3): react-day-picker, Calendar(), CalendarProps

### Community 161 - "resizable.tsx"
Cohesion: 0.50
Nodes (3): react-resizable-panels, ResizableHandle(), ResizablePanelGroup()

### Community 162 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 163 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 164 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 165 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 166 - "ModeEnum"
Cohesion: 0.50
Nodes (4): ModeEnum, LOGIN, REGISTER, RESET

### Community 178 - "PortalEnum"
Cohesion: 0.67
Nodes (3): PortalEnum, ADMIN, COMPANY

## Knowledge Gaps
- **918 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+913 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1340 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **72 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DriverLayoutShell()` connect `AuthProvider.tsx` to `LanguageContext.tsx`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _918 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.06856702619414484 - nodes in this community are weakly interconnected._
- **Why does `DriverLayoutContent()` connect `AuthProvider.tsx` to `Input`, `useLanguage`, `DriverShiftWorkspace.tsx`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.03477011494252873 - nodes in this community are weakly interconnected._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05131917631917632 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.09238329238329239 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 26 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 342 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
