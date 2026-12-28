# Graph Report - JOUW DRIVER  (2026-12-28)

## Corpus Check
- 734 files · ~315,089 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4334 nodes · 14436 edges · 230 communities (157 shown, 73 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3b55e93`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- api-utils.ts
- ref_react
- Input
- DialogContent
- operationFailure
- framer-motion
- useTripController.ts
- preferences.tsx
- usePreferences
- next
- ref_node_crypto
- lib/auth.ts
- lucide-react
- cn
- dependencies
- end/route.ts
- driver/taximeter/page.tsx
- BackgroundGeolocation
- package.json
- Shifts.tsx
- ActiveTripMap.tsx
- native-addresses.ts
- api.ts
- settlement-studio-export.ts
- sidebar.tsx
- 20261026_invoice_checkout.sql
- company-registrations/route.ts
- marketing-content.ts
- CompanyRegistration.tsx
- BackgroundGeolocationService.java
- cbe-public-search.ts
- utils.ts
- mobile-location.ts
- company-social.ts
- next_api/drivers/route.ts
- SettlementStudioImport.tsx
- DriverShifts.tsx
- api-client.ts
- import-cbe-open-data.py
- dependencies
- use-toast.ts
- session.tsx
- mobile/package.json
- vervoerbewijs.ts
- 20261018_company_lifecycle.sql
- PlatformLanding.tsx
- 20261018_subscription_billing.sql
- samples.ts
- jouww-cutover.mjs
- account-deletion/route.ts
- SiteAIAgent.tsx
- 20261019_shift_activity.sql
- ref_node_fs
- update-customer-portal.sh
- welcome-config.ts
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- DriverSettlementCalculator.tsx
- 20261226_fleet_offer.sql
- public-contact.ts
- renderer.ts
- TripPointJournal.java
- compilerOptions
- municipal-test-documents.ts
- AppLanguage
- app/layout.tsx
- stripe-billing-core.ts
- submit/route.ts
- RouteMap.tsx
- [resource]/page.tsx
- DriverSettlementsPanel.tsx
- "schema".security_operations_centre
- 20261016_native_push.sql
- jspdf
- DriverLayoutShell.tsx
- LegalDocument.tsx
- trip-journal.ts
- BackgroundGeolocation
- scripts
- command.tsx
- convert-database.mjs
- AdminCompanyRegistration.tsx
- Override
- FleetPanel.tsx
- 20261019_driver_shifts.sql
- devDependencies
- carousel.tsx
- apply-release.mjs
- 20261226_shift_privacy.sql
- form.tsx
- ManagementShell.tsx
- settlement-extraction/route.ts
- CookieBanner.tsx
- push-worker.mjs
- [locale]/page.tsx
- DriverGuideSection.tsx
- settings-model.ts
- 20261012_accounts_messages.sql
- 20261203_driver_settlement_studio.sql
- chart.tsx
- DriverFleetShift.tsx
- PDFGenerator
- "schema".security_fleet_locations
- settlements/[token]/page.tsx
- LandingNav.tsx
- pdf-generator.ts
- "schema".company_registrations
- FaqPage.tsx
- chat/route.ts
- configure-stripe.mjs
- recover-db-log.mjs
- scripts
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- navigation-menu.tsx
- toggle-group.tsx
- drawer.tsx
- documents/route.ts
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
- AccountDeletion
- "schema".security_issue_subscription_demo
- "schema".security_email_contract
- 20261115_chiron_onboarding.sql
- "schema".road_reports
- LanguageProvider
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
- container-scroll-animation.tsx
- driver-activity.ts
- prepare-customer-runtime.sh
- 20261023_app_experience.sql
- "schema".security_save_company_email
- scroll-area.tsx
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

## Communities (230 total, 73 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (129): bcryptjs, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, DELETE (+121 more)

### Community 1 - "api-utils.ts"
Cohesion: 0.04
Nodes (93): welcomePayload(), command, GET, POST, GET, PUT, POST, POST (+85 more)

### Community 2 - "ref_react"
Cohesion: 0.05
Nodes (82): SUBSCRIPTION_OFFER, subscriptionOfferCopy, DeletionStatusPage(), kinds, Page(), Page(), Page(), CompanyDashboardPage() (+74 more)

### Community 3 - "Input"
Cohesion: 0.06
Nodes (74): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, CompaniesPage(), CompaniesPageContent(), Company (+66 more)

### Community 4 - "DialogContent"
Cohesion: 0.06
Nodes (82): class-variance-authority, Company, CompanyContractsPage(), Contract, Signature, Company, EditCompanyPage(), Company (+74 more)

### Community 5 - "operationFailure"
Cohesion: 0.05
Nodes (77): amount, command, date, formSchema, GET, id, invalid(), POST (+69 more)

### Community 6 - "framer-motion"
Cohesion: 0.03
Nodes (70): framer-motion, DriverNotificationsPage(), glassCard, Notification, requestNotificationPermission(), showBrowserNotification(), DriverProfileRoute(), DriverTestPage() (+62 more)

### Community 7 - "useTripController.ts"
Cohesion: 0.05
Nodes (63): App(), login(), styles, ActionGate, createActionGate(), DriverProfile, DriverVehicle, Context (+55 more)

### Community 8 - "preferences.tsx"
Cohesion: 0.04
Nodes (73): eslint, react, react-dom, @types/react, typescript, zod, main, name (+65 more)

### Community 9 - "usePreferences"
Cohesion: 0.12
Nodes (57): Period, periodDates(), validDay(), validRange(), DriverMap(), Account(), ActiveTrip(), ActiveTripMap() (+49 more)

### Community 10 - "next"
Cohesion: 0.07
Nodes (66): nextConfig, next, sonner, AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), ApprovalRequest (+58 more)

### Community 11 - "ref_node_crypto"
Cohesion: 0.05
Nodes (65): resend, dynamic, GET(), headers, available(), GET, POST, schema (+57 more)

### Community 12 - "lib/auth.ts"
Cohesion: 0.08
Nodes (64): callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField(), getDriverEmailCandidates() (+56 more)

### Community 13 - "lucide-react"
Cohesion: 0.06
Nodes (62): @hookform/resolvers, lucide-react, react-hook-form, CompanyLoginForm(), CompanyLoginFormData, CompanyLoginFormProps, companyLoginSchema, DriverRegisterForm() (+54 more)

### Community 14 - "cn"
Cohesion: 0.05
Nodes (65): @radix-ui/react-accordion, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, @radix-ui/react-menubar, AccordionContent, AccordionItem, AccordionTrigger, AlertTitle (+57 more)

### Community 15 - "dependencies"
Cohesion: 0.03
Nodes (71): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+63 more)

### Community 16 - "end/route.ts"
Cohesion: 0.08
Nodes (42): Company, generateTripHash(), generateTripUuid(), getRetentionDate(), POST, canonicalChironEnvironment(), chironDestination(), ChironError (+34 more)

### Community 17 - "driver/taximeter/page.tsx"
Cohesion: 0.08
Nodes (50): ReceiptPage(), ReceiptWorkspace(), BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), DriverActionButton() (+42 more)

### Community 18 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 19 - "package.json"
Cohesion: 0.04
Nodes (43): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+35 more)

### Community 20 - "Shifts.tsx"
Cohesion: 0.09
Nodes (32): Context, useShiftState(), submit(), start(), shiftDate(), ShiftDocumentQr(), Shifts(), clearForm() (+24 more)

### Community 21 - "ActiveTripMap.tsx"
Cohesion: 0.09
Nodes (37): DriverMapProps, DriverMapView(), calculateRoute(), locate(), navigate(), showWholeRoute(), RouteStatus, token (+29 more)

### Community 22 - "native-addresses.ts"
Cohesion: 0.11
Nodes (39): Failure, messages, PickupLocation(), locate(), useRoadReports(), submit(), airportPlaces, airportQueries (+31 more)

### Community 23 - "api.ts"
Cohesion: 0.08
Nodes (33): AccountDeletionStatus, AccountInfo, ActivityPage, ActivityQuery, ActivityTrip, ApiError, createDriverApi(), downloadPdf() (+25 more)

### Community 24 - "settlement-studio-export.ts"
Cohesion: 0.12
Nodes (28): exceljs, fflate, formats, SettlementStudioPreview(), labels, studioCopy(), StudioLabel, studioMoney() (+20 more)

### Community 25 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 26 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 27 - "company-registrations/route.ts"
Cohesion: 0.11
Nodes (32): cents, db(), dynamic, edit, failure(), GET, notice, POST (+24 more)

### Community 28 - "marketing-content.ts"
Cohesion: 0.14
Nodes (29): dynamicParams, generateMetadata(), Props, SolutionsPage(), dynamicParams, generateMetadata(), Props, SolutionPage() (+21 more)

### Community 29 - "CompanyRegistration.tsx"
Cohesion: 0.09
Nodes (28): CompanyRegistrationReceipt, apply(), CompanyRegistrationScreen(), advance(), change(), close(), draft(), field() (+20 more)

### Community 30 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 31 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (30): saxes, POST, headers, input, POST, unavailable(), Database, lookupOpenDataCompany() (+22 more)

### Community 32 - "utils.ts"
Cohesion: 0.06
Nodes (23): clsx, @radix-ui/react-avatar, @radix-ui/react-checkbox, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-slider, react-day-picker (+15 more)

### Community 33 - "mobile-location.ts"
Cohesion: 0.11
Nodes (23): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch() (+15 more)

### Community 34 - "company-social.ts"
Cohesion: 0.11
Nodes (26): jose, apply, headers, url, GET(), dynamic, LoginPage(), metadata (+18 more)

### Community 35 - "next_api/drivers/route.ts"
Cohesion: 0.13
Nodes (21): driverInput, POST, registration, POST, PUT, POST, GET, POST (+13 more)

### Community 36 - "SettlementStudioImport.tsx"
Cohesion: 0.16
Nodes (27): SettlementStudioImport(), ai(), choose(), extract(), sourceFile(), targetFor(), uploadMime(), AdjustmentKind (+19 more)

### Community 37 - "DriverShifts.tsx"
Cohesion: 0.14
Nodes (23): qrcode, ShiftPage(), GET, DocumentQr(), DriverShifts(), downloadPdf(), statuses, shiftCopy (+15 more)

### Community 38 - "api-client.ts"
Cohesion: 0.12
Nodes (21): DriverLoginPage(), DriverGoogleLoginButton(), DriverLoginClient(), DriverLoginContent(), LanguageToggle(), useFleetPlan(), fields, FleetPricingAdmin() (+13 more)

### Community 39 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 40 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+21 more)

### Community 41 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 42 - "session.tsx"
Cohesion: 0.12
Nodes (22): logout(), apiConnectionKey(), invoice(), clearReceiptCache(), directory(), shareAccountExport(), shareReceipt(), shareShiftReport() (+14 more)

### Community 43 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 44 - "vervoerbewijs.ts"
Cohesion: 0.13
Nodes (22): dynamic, GET(), headers, runtime, chironColor(), chironLabel(), fmtDateTime(), fmtGps() (+14 more)

### Community 45 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 46 - "PlatformLanding.tsx"
Cohesion: 0.13
Nodes (15): fleetCopy(), FleetPlan, initialPlan, inviteHelp, prices(), metadata, FleetTour(), downloadCopy (+7 more)

### Community 47 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 48 - "samples.ts"
Cohesion: 0.15
Nodes (20): contractInvitation(), copy, verificationDesign(), VerificationPurpose, contractDesign(), ContractEmailData, copy, SignatureEvidence (+12 more)

### Community 49 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 50 - "account-deletion/route.ts"
Cohesion: 0.13
Nodes (18): GET, POST, schema, POST, schema, POST, VALID_TYPES, deletionReceipt (+10 more)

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

### Community 55 - "welcome-config.ts"
Cohesion: 0.16
Nodes (17): APP_ORIGIN, LEGACY_APP_ORIGIN, DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record() (+9 more)

### Community 56 - "20261018_contract_billing.sql"
Cohesion: 0.12
Nodes (12): contract_registration_request, contract_signature_request, "schema".security_activate_contract_billing(), "schema".security_contract_credit_snapshot(), "schema".security_guard_contract_profile(), "schema".security_preserve_signed_contract(), "schema".security_review_company_subscription(), "schema".security_sign_company_contract() (+4 more)

### Community 57 - "20261024_stripe_billing.sql"
Cohesion: 0.15
Nodes (14): "schema".security_stripe_allocate(), "schema".security_stripe_authorize(), "schema".security_stripe_begin(), "schema".security_stripe_lifecycle_guard(), "schema".security_stripe_receipt_preserved(), "schema".stripe_billing_events, "schema".stripe_enrollments, "schema".stripe_payment_receipts (+6 more)

### Community 58 - "DriverSettlementCalculator.tsx"
Cohesion: 0.11
Nodes (13): formats, icons, StudioInputMode, studioInputModes, MarketingLocale, calculatorText(), calculateSettlement(), cents() (+5 more)

### Community 59 - "20261226_fleet_offer.sql"
Cohesion: 0.15
Nodes (11): fleet_activation_once, "schema".fleet_notices, "schema".fleet_rates, "schema".fleet_rewards, "schema".fleet_starts, "schema".fleet_terms, "schema".security_fleet_notice(), "schema".security_fleet_start() (+3 more)

### Community 60 - "public-contact.ts"
Cohesion: 0.16
Nodes (14): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+6 more)

### Community 61 - "renderer.ts"
Cohesion: 0.13
Nodes (19): Draft, editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailLanguages, emailMessageHtml(), escapeEmail() (+11 more)

### Community 63 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 64 - "municipal-test-documents.ts"
Cohesion: 0.25
Nodes (15): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+7 more)

### Community 66 - "AppLanguage"
Cohesion: 0.18
Nodes (12): gsap, Cinema(), sync(), CinematicText, KineticBeat, kineticStory, mountCinema(), show() (+4 more)

### Community 67 - "app/layout.tsx"
Cohesion: 0.16
Nodes (13): next-themes, dynamic, metadata, RootLayout(), viewport, attemptSilentRefresh(), AuthProvider(), GlobalClientEffects() (+5 more)

### Community 68 - "stripe-billing-core.ts"
Cohesion: 0.21
Nodes (17): stripe, processInvoiceCheckout(), bind(), completeSetup(), assertStripeInvoice(), finiteSchedule(), stripeCycleAt(), StripeEnrollment (+9 more)

### Community 69 - "submit/route.ts"
Cohesion: 0.18
Nodes (15): POST(), result(), sites, accountDeletionPage, approvalPage, approvalPath(), approvalReturnPath(), ApprovalTab (+7 more)

### Community 70 - "RouteMap.tsx"
Cohesion: 0.16
Nodes (15): RouteCoords, center, PinPicker(), encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl() (+7 more)

### Community 71 - "[resource]/page.tsx"
Cohesion: 0.22
Nodes (14): generateMetadata(), getPage(), isResource(), MarketingResource(), Props, calculatorCopy, calculatorDescription, chironGuide (+6 more)

### Community 72 - "DriverSettlementsPanel.tsx"
Cohesion: 0.21
Nodes (13): DriverSettlementsPanel(), choose(), downloadGroup(), send(), status(), Version, DriverSettlementCalculator(), exportReport() (+5 more)

### Community 73 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 74 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 75 - "jspdf"
Cohesion: 0.19
Nodes (10): jspdf, qrcode, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, drawPdfQr() (+2 more)

### Community 76 - "DriverLayoutShell.tsx"
Cohesion: 0.18
Nodes (11): DriverLayout(), DriverInfo, DriverLayoutContent(), DriverLayoutShell(), TabItem(), VehicleData, DriverSplashScreen(), DriverSplashScreenProps (+3 more)

### Community 77 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 78 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 80 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:convert, db:import-staging, dev, dev:debug, lint, preflight (+8 more)

### Community 81 - "command.tsx"
Cohesion: 0.17
Nodes (14): cmdk, @radix-ui/react-dialog, @radix-ui/react-popover, CompanyPicker(), Command, CommandDialog(), CommandEmpty, CommandGroup (+6 more)

### Community 82 - "convert-database.mjs"
Cohesion: 0.25
Nodes (13): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), value() (+5 more)

### Community 83 - "AdminCompanyRegistration.tsx"
Cohesion: 0.14
Nodes (13): AdminCompanyRegistration(), changeOpen(), clearLookup(), submit(), CbeCompany, cbeStatus, companyFields, driverFields (+5 more)

### Community 84 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 85 - "FleetPanel.tsx"
Cohesion: 0.20
Nodes (11): leaflet, AdminFleetPage(), FleetPanel(), formatUpdate(), statusClasses, statusLabels, LiveMap(), LiveMapPoint (+3 more)

### Community 86 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 87 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+7 more)

### Community 88 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 89 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 90 - "20261226_shift_privacy.sql"
Cohesion: 0.21
Nodes (7): clear_fleet_on_shift_stop, idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_shift_location_clear(), "schema".security_update_driver_fleet_location()

### Community 91 - "form.tsx"
Cohesion: 0.19
Nodes (12): @radix-ui/react-label, @radix-ui/react-slot, FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext (+4 more)

### Community 92 - "ManagementShell.tsx"
Cohesion: 0.29
Nodes (9): AdminLayout(), DashboardPage(), AdminDashboard(), DashboardClient(), managementMenu, managementSections, sectionFor(), sections (+1 more)

### Community 93 - "settlement-extraction/route.ts"
Cohesion: 0.19
Nodes (13): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+5 more)

### Community 94 - "CookieBanner.tsx"
Cohesion: 0.25
Nodes (12): CookieBanner(), CookieCategory, DEFAULT_CATEGORIES, T, COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION, COOKIE_PREFERENCES_EVENT, CookieConsent (+4 more)

### Community 95 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 96 - "[locale]/page.tsx"
Cohesion: 0.24
Nodes (9): generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, cinematicCopy, homeAlternates, homepageMetadata() (+1 more)

### Community 97 - "DriverGuideSection.tsx"
Cohesion: 0.22
Nodes (11): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+3 more)

### Community 98 - "settings-model.ts"
Cohesion: 0.19
Nodes (11): templateIds, emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit, paragraph, saveEmailSettingsSchema (+3 more)

### Community 99 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 100 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 101 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 102 - "DriverFleetShift.tsx"
Cohesion: 0.29
Nodes (9): copy, DriverFleetShift(), registerFleetSharingStopper(), distanceMetres(), FleetLocationRow, FleetPoint, FleetWorkStatus, isPublishableFleetPoint() (+1 more)

### Community 104 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 105 - "settlements/[token]/page.tsx"
Cohesion: 0.27
Nodes (9): dynamic, metadata, SettlementLink(), SharedSettlement(), Grant, mac(), payloadType, readSettlementShare() (+1 more)

### Community 106 - "LandingNav.tsx"
Cohesion: 0.29
Nodes (8): AnimatedLogo(), AnimatedLogoProps, LandingNav(), LandingNavProps, LANG_OPTIONS, LanguageSwitcher(), ThemeToggle(), ThemeToggleProps

### Community 107 - "pdf-generator.ts"
Cohesion: 0.22
Nodes (9): ChironTestMessage, structuredPaymentReference(), AcceptanceTestReport, CompanyInfo, CompanyInvoiceData, DriverInfo, TestResult, TripInvoiceData (+1 more)

### Community 108 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 109 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 110 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 111 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 112 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 113 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, android, ios, lint, prebuild, start, test, typecheck (+1 more)

### Community 114 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 115 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 116 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 117 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 118 - "toggle-group.tsx"
Cohesion: 0.31
Nodes (7): @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 119 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 120 - "documents/route.ts"
Cohesion: 0.25
Nodes (7): GET, handler, POST, GET, POST, activeCompanyTariffs(), indicativeFare()

### Community 121 - "sheet.tsx"
Cohesion: 0.28
Nodes (8): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants

### Community 122 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 123 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 124 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 125 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 126 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

### Community 127 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 128 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 129 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 130 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

### Community 132 - "20261019_email_identity.sql"
Cohesion: 0.33
Nodes (3): "schema".security_attempt_email_code(), "schema".security_reset_email_password(), "schema".security_submit_verified_company_subscription()

### Community 133 - "20261109_chiron_realtime.sql"
Cohesion: 0.38
Nodes (3): record_trip_shift, trips_company_realtime_platform_ref_idx, trips_driver_realtime_active_idx

### Community 134 - "20261115_contact_approval_alerts.sql"
Cohesion: 0.33
Nodes (4): approval_mail, approval_mail_ready, "schema".approval_mail_outbox, "schema".security_reserve_mail()

### Community 135 - "definitions.d.ts"
Cohesion: 0.29
Nodes (3): BackgroundGeolocationPlugin, CallbackError, WatcherOptions

### Community 136 - "database-readiness.mjs"
Cohesion: 0.29
Nodes (5): base, checks, headers, now, required

### Community 137 - "EmailTemplatesPanel"
Cohesion: 0.33
Nodes (3): EmailTemplatesPage(), EmailTemplatesPanel(), isEditableTemplate()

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

### Community 146 - "LanguageProvider"
Cohesion: 0.47
Nodes (6): detectBrowserLanguage(), LanguageProvider(), normalizeLanguage(), readCookieLanguage(), setDocumentDirection(), setLanguageCookie()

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

### Community 158 - "ModeEnum"
Cohesion: 0.40
Nodes (5): ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET

### Community 159 - "container-scroll-animation.tsx"
Cohesion: 0.50
Nodes (4): ContainerScroll(), ContainerScrollProps, Header(), HeaderProps

### Community 160 - "driver-activity.ts"
Cohesion: 0.70
Nodes (4): activityColumns, activityFilters(), brusselsDay(), civilDate()

### Community 161 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 164 - "scroll-area.tsx"
Cohesion: 0.67
Nodes (3): @radix-ui/react-scroll-area, ScrollArea, ScrollBar

### Community 165 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 166 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 167 - "company-portal/vehicles/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 168 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 169 - "view/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 170 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 171 - "ModeEnum"
Cohesion: 0.50
Nodes (4): ModeEnum, LOGIN, REGISTER, RESET

### Community 183 - "PortalEnum"
Cohesion: 0.67
Nodes (3): PortalEnum, ADMIN, COMPANY

## Knowledge Gaps
- **915 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+910 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1336 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **73 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DashboardClient()` connect `ManagementShell.tsx` to `next`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _915 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.06539362277067196 - nodes in this community are weakly interconnected._
- **Should `api-utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03988968777701172 - nodes in this community are weakly interconnected._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.04904001850566736 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.061718098415346125 - nodes in this community are weakly interconnected._
- **Should `DialogContent` be split into smaller, more focused modules?**
  _Cohesion score 0.05963302752293578 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 26 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 339 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
