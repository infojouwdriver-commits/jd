# Graph Report - JOUW DRIVER  (2026-12-13)

## Corpus Check
- 724 files · ~307,958 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4259 nodes · 14272 edges · 226 communities (155 shown, 71 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `edd1a93a`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- Button
- api-utils.ts
- createPostgrestClient
- lucide-react
- Input
- ref_react
- stripe-billing.ts
- DialogContent
- ref_node_crypto
- usePreferences
- useTripController.ts
- preferences.tsx
- dependencies
- end/route.ts
- api.ts
- cn
- SiteAIAgent.tsx
- driver/taximeter/page.tsx
- BackgroundGeolocation
- package.json
- api-client.ts
- session.tsx
- settlement-studio-export.ts
- sidebar.tsx
- 20261026_invoice_checkout.sql
- CompanyRegistration.tsx
- DriverMap.tsx
- CookieBanner.tsx
- BackgroundGeolocationService.java
- cbe-public-search.ts
- driver-app/package.json
- native-addresses.ts
- Trips.tsx
- company-changes.ts
- scripts
- mobile-location.ts
- SettlementStudioImport.tsx
- DriverShifts.tsx
- import-cbe-open-data.py
- dependencies
- use-toast.ts
- vervoerbewijs.ts
- mobile/package.json
- utils.ts
- company-social.ts
- company-registrations/route.ts
- samples.ts
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- jouww-cutover.mjs
- 20261019_shift_activity.sql
- MarketingEditorial.tsx
- ref_node_fs
- update-customer-portal.sh
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- form.tsx
- public-contact.ts
- [resource]/page.tsx
- DriverRegisterForm.tsx
- DriverSettlementCalculator.tsx
- DriverShiftWorkspace.tsx
- TripPointJournal.java
- CompanyLoginForm.tsx
- RegisterForm.tsx
- renderer.ts
- compilerOptions
- welcome-config.ts
- navigation-menu.tsx
- municipal-test-documents.ts
- stripe-billing-core.ts
- LoginPageClient.tsx
- DriverSettlementsPanel.tsx
- "schema".security_operations_centre
- 20261016_native_push.sql
- LegalDocument.tsx
- messages/route.ts
- trip-journal.ts
- BackgroundGeolocation
- command.tsx
- jspdf
- convert-database.mjs
- submit/route.ts
- Override
- 20261019_driver_shifts.sql
- carousel.tsx
- apply-release.mjs
- Cinema.tsx
- RouteMap.tsx
- settlement-extraction/route.ts
- PlatformLanding.tsx
- push-worker.mjs
- marketing-content.ts
- [locale]/page.tsx
- settings-model.ts
- ApiError
- 20261012_accounts_messages.sql
- 20261203_driver_settlement_studio.sql
- chart.tsx
- DriverFleetShift.tsx
- PDFGenerator
- "schema".security_fleet_locations
- settlements/[token]/page.tsx
- pdf-generator.ts
- "schema".company_registrations
- HomepageAdSlotSection.tsx
- FaqPage.tsx
- chat/route.ts
- DriverGuideSection.tsx
- LoginModal.tsx
- pagination.tsx
- configure-stripe.mjs
- recover-db-log.mjs
- scripts
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- drawer.tsx
- sheet.tsx
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- ContractDocument.tsx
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
- account/AccountDeletion.tsx
- EmailTemplatesPanel
- activate-chiron-production.sh
- publish-customer-runtime.sh
- update-customer-ui.sh
- "schema".security_issue_subscription_demo
- "schema".security_email_contract
- 20261115_chiron_onboarding.sql
- "schema".road_reports
- drivers/pricing/route.ts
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
- address-search.ts
- backup.sh
- public.security_enroll_initial_owner
- 20261010_admin_mfa.sql
- trips_user_completion_request_idx
- "schema".security_create_trip_invoice
- "schema".security_reserve_mail
- "schema".security_shift_document_profile
- preflight.mjs
- global-error.tsx
- backup-foundation.sh
- import-private-archive.sh
- 20261121_admin_company_onboarding.sql
- Package.swift
- onboarding-copy.ts

## God Nodes (most connected - your core abstractions)
1. `createErrorResponse()` - 307 edges
2. `createSuccessResponse()` - 303 edges
3. `generateAdminUserToken()` - 283 edges
4. `cn()` - 230 edges
5. `CrudOperations` - 212 edges
6. `validateRequestBody()` - 193 edges
7. `Button` - 176 edges
8. `createPostgrestClient()` - 160 edges
9. `requestMiddleware()` - 137 edges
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
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`

## Communities (226 total, 71 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.06
Nodes (130): GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, DELETE, POST (+122 more)

### Community 1 - "Button"
Cohesion: 0.05
Nodes (103): nextConfig, next, sonner, AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), ApprovalRequest (+95 more)

### Community 2 - "api-utils.ts"
Cohesion: 0.05
Nodes (97): bcryptjs, callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField() (+89 more)

### Community 3 - "createPostgrestClient"
Cohesion: 0.05
Nodes (67): welcomePayload(), command, GET, POST, GET, PUT, GET, POST (+59 more)

### Community 4 - "lucide-react"
Cohesion: 0.03
Nodes (71): framer-motion, lucide-react, AdminLayout(), Page(), Page(), Page(), Page(), Page() (+63 more)

### Community 5 - "Input"
Cohesion: 0.07
Nodes (66): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, CompaniesPage(), CompaniesPageContent(), Company (+58 more)

### Community 6 - "ref_react"
Cohesion: 0.06
Nodes (62): Page(), Page(), Page(), ContractPrintPage(), PrintableContract, InvoicePayment(), action(), words (+54 more)

### Community 7 - "stripe-billing.ts"
Cohesion: 0.05
Nodes (70): amount, command, date, formSchema, GET, id, invalid(), POST (+62 more)

### Community 8 - "DialogContent"
Cohesion: 0.07
Nodes (72): Company, CompanyContractsPage(), Contract, Signature, PlatformContract, PlatformContractsPage(), Company, Distributor (+64 more)

### Community 9 - "ref_node_crypto"
Cohesion: 0.05
Nodes (65): dynamic, GET(), headers, available(), GET, POST, schema, POST (+57 more)

### Community 10 - "usePreferences"
Cohesion: 0.12
Nodes (53): DriverMap(), Account(), AccountDeletion(), secureOptions, ActiveTrip(), ActiveTripMap(), airportCopy, guidance (+45 more)

### Community 11 - "useTripController.ts"
Cohesion: 0.06
Nodes (53): login(), ActionGate, DriverVehicle, Context, enableBackgroundMeter(), stopBackgroundMeter(), completedBatchReceipt(), Props (+45 more)

### Community 12 - "preferences.tsx"
Cohesion: 0.05
Nodes (54): DriverMessage, DriverNotification, Layout(), Navigation(), ActivityProvider(), appVersionLabel(), RoadArt(), BrandMark() (+46 more)

### Community 13 - "dependencies"
Cohesion: 0.03
Nodes (70): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+62 more)

### Community 14 - "end/route.ts"
Cohesion: 0.08
Nodes (44): Company, generateTripHash(), generateTripUuid(), getRetentionDate(), POST, POST, canonicalChironEnvironment(), chironDestination() (+36 more)

### Community 15 - "api.ts"
Cohesion: 0.07
Nodes (45): AccountDeletionStatus, AccountInfo, ActivityQuery, ActivityTrip, driverApi, DriverDetails, DriverReply, APP_ORIGIN (+37 more)

### Community 16 - "cn"
Cohesion: 0.06
Nodes (51): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, AccordionContent, AccordionItem, AccordionTrigger, Avatar (+43 more)

### Community 17 - "SiteAIAgent.tsx"
Cohesion: 0.06
Nodes (45): next-themes, DriverLayout(), dynamic, metadata, RootLayout(), viewport, apiFetch(), ApiResponse (+37 more)

### Community 18 - "driver/taximeter/page.tsx"
Cohesion: 0.09
Nodes (42): BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), DriverActionButton(), GlassCard(), LocationPoint (+34 more)

### Community 19 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 20 - "package.json"
Cohesion: 0.04
Nodes (44): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+36 more)

### Community 21 - "api-client.ts"
Cohesion: 0.08
Nodes (32): kinds, DriverLoginPage(), DriverNotificationsPage(), glassCard, Notification, requestNotificationPermission(), showBrowserNotification(), DriverTestPage() (+24 more)

### Community 22 - "session.tsx"
Cohesion: 0.10
Nodes (29): App(), logout(), styles, createActionGate(), apiConnectionKey(), DriverProfile, DriverTripSummary, clearReceiptCache() (+21 more)

### Community 23 - "settlement-studio-export.ts"
Cohesion: 0.12
Nodes (28): exceljs, fflate, formats, SettlementStudioPreview(), labels, studioCopy(), StudioLabel, studioMoney() (+20 more)

### Community 24 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 25 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 26 - "CompanyRegistration.tsx"
Cohesion: 0.09
Nodes (27): CompanyRegistrationReceipt, advance(), change(), draft(), field(), sendCode(), validate(), englishOffer (+19 more)

### Community 27 - "DriverMap.tsx"
Cohesion: 0.12
Nodes (31): DriverMapProps, DriverMapView(), calculateRoute(), locate(), navigate(), showWholeRoute(), RouteStatus, token (+23 more)

### Community 28 - "CookieBanner.tsx"
Cohesion: 0.10
Nodes (29): DriverProfileRoute(), PrivacyCenter(), DriverData, DriverProfilePage(), GlassCard(), InfoRow(), SectionHeader(), StatusBadge() (+21 more)

### Community 29 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 30 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (30): saxes, POST, headers, input, POST, unavailable(), Database, lookupOpenDataCompany() (+22 more)

### Community 31 - "driver-app/package.json"
Cohesion: 0.06
Nodes (30): eslint, react, react-dom, @types/react, typescript, zod, main, name (+22 more)

### Community 32 - "native-addresses.ts"
Cohesion: 0.13
Nodes (31): airportPlaces, airportQueries, buildBelgianSearchUrl(), categories, clean(), coordinate(), countries, createAddressSearch() (+23 more)

### Community 33 - "Trips.tsx"
Cohesion: 0.15
Nodes (22): Period, periodDates(), validDay(), validRange(), ActivityPage, RevenueSummary, invoice(), Context (+14 more)

### Community 34 - "company-changes.ts"
Cohesion: 0.14
Nodes (22): GET, resolveDistributorInfo(), resolveEffectiveUserType(), driverInput, POST, registration, POST, POST (+14 more)

### Community 35 - "scripts"
Cohesion: 0.06
Nodes (31): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+23 more)

### Community 36 - "mobile-location.ts"
Cohesion: 0.11
Nodes (23): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch() (+15 more)

### Community 37 - "SettlementStudioImport.tsx"
Cohesion: 0.16
Nodes (27): SettlementStudioImport(), ai(), choose(), extract(), sourceFile(), targetFor(), uploadMime(), AdjustmentKind (+19 more)

### Community 38 - "DriverShifts.tsx"
Cohesion: 0.14
Nodes (23): qrcode, qrcode, ShiftPage(), GET, DocumentQr(), DriverShifts(), downloadPdf(), statuses (+15 more)

### Community 39 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 40 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+21 more)

### Community 41 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 42 - "vervoerbewijs.ts"
Cohesion: 0.13
Nodes (23): dynamic, GET(), headers, runtime, chironColor(), chironLabel(), fmtDateTime(), fmtGps() (+15 more)

### Community 43 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 44 - "utils.ts"
Cohesion: 0.07
Nodes (19): clsx, @radix-ui/react-checkbox, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-slider, react-day-picker, react-resizable-panels (+11 more)

### Community 45 - "company-social.ts"
Cohesion: 0.13
Nodes (23): jose, apply, headers, url, GET(), metadata, RegistrationPage(), appleKeys (+15 more)

### Community 46 - "company-registrations/route.ts"
Cohesion: 0.18
Nodes (22): PUT, review, DELETE, document(), failed(), GET, positiveId(), POST (+14 more)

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

### Community 51 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 52 - "MarketingEditorial.tsx"
Cohesion: 0.21
Nodes (19): dynamicParams, generateMetadata(), Props, SolutionsPage(), dynamicParams, generateMetadata(), Props, SolutionPage() (+11 more)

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

### Community 57 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 58 - "public-contact.ts"
Cohesion: 0.16
Nodes (15): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+7 more)

### Community 59 - "[resource]/page.tsx"
Cohesion: 0.18
Nodes (17): generateMetadata(), getPage(), isResource(), MarketingResource(), Props, sitemap(), marketingLocales, marketingTopics (+9 more)

### Community 60 - "DriverRegisterForm.tsx"
Cohesion: 0.12
Nodes (21): DriverRegisterForm(), DriverRegisterFormProps, FormField(), ProgressHeader(), Step1Data, step1Schema, Step2Data, step2Schema (+13 more)

### Community 61 - "DriverSettlementCalculator.tsx"
Cohesion: 0.11
Nodes (13): formats, icons, StudioInputMode, studioInputModes, MarketingLocale, calculatorText(), calculateSettlement(), cents() (+5 more)

### Community 62 - "DriverShiftWorkspace.tsx"
Cohesion: 0.21
Nodes (15): ReceiptPage(), ReceiptWorkspace(), ExperienceFrame(), ExperienceGauge(), experienceWords, HomeInstruments(), ReceiptPrinter(), ReferenceMeter() (+7 more)

### Community 64 - "CompanyLoginForm.tsx"
Cohesion: 0.16
Nodes (16): close(), @hookform/resolvers, react-hook-form, CompanyLoginForm(), CompanyLoginFormData, CompanyLoginFormProps, companyLoginSchema, GoogleLoginButton() (+8 more)

### Community 65 - "RegisterForm.tsx"
Cohesion: 0.17
Nodes (17): CredentialsFormData, credentialsSchema, RegisterForm(), RegisterFormProps, VerificationFormData, verificationSchema, EmailFormData, emailSchema (+9 more)

### Community 66 - "renderer.ts"
Cohesion: 0.14
Nodes (18): Draft, editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailLanguages, emailMessageHtml(), escapeEmail() (+10 more)

### Community 67 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 68 - "welcome-config.ts"
Cohesion: 0.20
Nodes (16): DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record(), sameWelcomeContent(), validWelcomePoster() (+8 more)

### Community 69 - "navigation-menu.tsx"
Cohesion: 0.14
Nodes (16): class-variance-authority, @radix-ui/react-navigation-menu, @radix-ui/react-toggle, @radix-ui/react-toggle-group, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList (+8 more)

### Community 70 - "municipal-test-documents.ts"
Cohesion: 0.25
Nodes (15): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+7 more)

### Community 72 - "stripe-billing-core.ts"
Cohesion: 0.21
Nodes (17): stripe, processInvoiceCheckout(), bind(), completeSetup(), assertStripeInvoice(), finiteSchedule(), stripeCycleAt(), StripeEnrollment (+9 more)

### Community 73 - "LoginPageClient.tsx"
Cohesion: 0.16
Nodes (15): dynamic, LoginPage(), LoginForm(), LoginPageClient(), LoginPageContent(), ModeEnum, LOGIN, REGISTER (+7 more)

### Community 74 - "DriverSettlementsPanel.tsx"
Cohesion: 0.21
Nodes (13): DriverSettlementsPanel(), choose(), downloadGroup(), send(), status(), Version, DriverSettlementCalculator(), exportReport() (+5 more)

### Community 75 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 76 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 77 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 78 - "messages/route.ts"
Cohesion: 0.24
Nodes (11): POST, PUT, GET, GET, POST, POST, saveCompanyAccount(), accessibleMessage() (+3 more)

### Community 79 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 81 - "command.tsx"
Cohesion: 0.17
Nodes (14): cmdk, @radix-ui/react-dialog, @radix-ui/react-popover, CompanyPicker(), Command, CommandDialog(), CommandEmpty, CommandGroup (+6 more)

### Community 82 - "jspdf"
Cohesion: 0.21
Nodes (9): jspdf, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, drawPdfQr(), renderTariffSheet() (+1 more)

### Community 83 - "convert-database.mjs"
Cohesion: 0.25
Nodes (13): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), value() (+5 more)

### Community 84 - "submit/route.ts"
Cohesion: 0.21
Nodes (13): POST(), result(), sites, accountDeletionPage, approvalPath(), approvalReturnPath(), ApprovalTab, approvalTabs (+5 more)

### Community 85 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 86 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 87 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 88 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 89 - "Cinema.tsx"
Cohesion: 0.21
Nodes (10): gsap, sync(), CinematicText, KineticBeat, kineticStory, mountCinema(), show(), syncMotion() (+2 more)

### Community 90 - "RouteMap.tsx"
Cohesion: 0.22
Nodes (12): RouteCoords, encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl(), DrivingRoute, fetchDrivingRoute() (+4 more)

### Community 91 - "settlement-extraction/route.ts"
Cohesion: 0.19
Nodes (13): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+5 more)

### Community 92 - "PlatformLanding.tsx"
Cohesion: 0.25
Nodes (9): Cinema(), MarketingExplore(), downloadCopy, PlatformLanding(), openRegistration(), SocialRegistration, portalHref(), portalOrigin() (+1 more)

### Community 93 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 94 - "marketing-content.ts"
Cohesion: 0.18
Nodes (7): metadata, Benefit, LocaleCopy, marketingOrigin, MarketingTopic, Question, SolutionCopy

### Community 95 - "[locale]/page.tsx"
Cohesion: 0.24
Nodes (9): generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, cinematicCopy, homeAlternates, homepageMetadata() (+1 more)

### Community 96 - "settings-model.ts"
Cohesion: 0.19
Nodes (11): templateIds, emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit, paragraph, saveEmailSettingsSchema (+3 more)

### Community 97 - "ApiError"
Cohesion: 0.35
Nodes (11): ApiError, createDriverApi(), downloadPdf(), loadProfile(), ownerRead(), profile(), request(), requestOnce() (+3 more)

### Community 98 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 99 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 100 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 101 - "DriverFleetShift.tsx"
Cohesion: 0.29
Nodes (9): copy, DriverFleetShift(), registerFleetSharingStopper(), distanceMetres(), FleetLocationRow, FleetPoint, FleetWorkStatus, isPublishableFleetPoint() (+1 more)

### Community 103 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 104 - "settlements/[token]/page.tsx"
Cohesion: 0.27
Nodes (9): dynamic, metadata, SettlementLink(), SharedSettlement(), Grant, mac(), payloadType, readSettlementShare() (+1 more)

### Community 105 - "pdf-generator.ts"
Cohesion: 0.22
Nodes (9): ChironTestMessage, structuredPaymentReference(), AcceptanceTestReport, CompanyInfo, CompanyInvoiceData, DriverInfo, TestResult, TripInvoiceData (+1 more)

### Community 106 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 107 - "HomepageAdSlotSection.tsx"
Cohesion: 0.31
Nodes (7): dompurify, FloatingCard(), FloatingCardProps, DefaultPromoBlock(), HomepageAdSlot, HomepageAdSlotSection(), sanitizeHtml()

### Community 108 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 109 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 110 - "DriverGuideSection.tsx"
Cohesion: 0.27
Nodes (9): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+1 more)

### Community 111 - "LoginModal.tsx"
Cohesion: 0.22
Nodes (8): LoginModalProps, ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET, LandingLanguage, landingTranslations

### Community 112 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 113 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 114 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 115 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, android, ios, lint, prebuild, start, test, typecheck (+1 more)

### Community 116 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 117 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 118 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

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

### Community 124 - "ContractDocument.tsx"
Cohesion: 0.32
Nodes (5): dompurify, CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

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

### Community 131 - "LiveMap.tsx"
Cohesion: 0.33
Nodes (5): leaflet, LiveMap(), LiveMapPoint, Props, words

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

### Community 137 - "database-readiness.mjs"
Cohesion: 0.29
Nodes (5): base, checks, headers, now, required

### Community 138 - "account/AccountDeletion.tsx"
Cohesion: 0.38
Nodes (5): DeletionStatusPage(), AccountDeletion(), submit(), copy, Status

### Community 139 - "EmailTemplatesPanel"
Cohesion: 0.33
Nodes (3): EmailTemplatesPage(), EmailTemplatesPanel(), isEditableTemplate()

### Community 140 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 141 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 142 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 146 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 147 - "drivers/pricing/route.ts"
Cohesion: 0.47
Nodes (5): GET, POST, pricingHandler, activeCompanyTariffs(), indicativeFare()

### Community 149 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 150 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 151 - "run"
Cohesion: 0.40
Nodes (5): check(), open(), run(), submit(), ownerKey()

### Community 156 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 157 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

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

## Knowledge Gaps
- **907 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+902 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1311 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateAdminUserToken()` connect `createErrorResponse` to `api-utils.ts`, `company-changes.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _907 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.0648016155856498 - nodes in this community are weakly interconnected._
- **Why does `getAuthRoles()` connect `company-changes.ts` to `api-utils.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.05065359477124183 - nodes in this community are weakly interconnected._
- **Should `api-utils.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04888888888888889 - nodes in this community are weakly interconnected._
- **Should `createPostgrestClient` be split into smaller, more focused modules?**
  _Cohesion score 0.05232755691471288 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 23 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 333 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
