# Graph Report - JOUW DRIVER  (2026-12-03)

## Corpus Check
- 723 files · ~307,960 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4230 nodes · 14170 edges · 223 communities (152 shown, 71 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 251 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `134819d1`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- generateAdminUserToken
- Input
- ref_react
- Button
- usePreferences
- api-utils.ts
- ActiveTripMap.tsx
- lib/auth.ts
- session.tsx
- DriverRegisterForm.tsx
- dependencies
- driver/taximeter/page.tsx
- CompanyRegistrationDialog.tsx
- SiteAIAgent.tsx
- end/route.ts
- api-client.ts
- cn
- DriverDashboard.tsx
- api.ts
- BackgroundGeolocation
- package.json
- settlement-studio-export.ts
- sidebar.tsx
- 20261026_invoice_checkout.sql
- company-changes.ts
- App.tsx
- driver-app/package.json
- DriverShifts.tsx
- cbe-public-search.ts
- shift-model.ts
- stripe-billing.ts
- BackgroundGeolocationService.java
- marketing-content.ts
- utils.ts
- company-social.ts
- SettlementStudioImport.tsx
- mobile-location.ts
- subscription-billing.ts
- import-cbe-open-data.py
- dependencies
- use-toast.ts
- FleetPanel.tsx
- vervoerbewijs.ts
- mobile/package.json
- jspdf
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- pdf-generator.ts
- jouww-cutover.mjs
- 20261019_shift_activity.sql
- settlements/route.ts
- ref_node_fs
- update-customer-portal.sh
- native-addresses.ts
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- DriverGdprSection.tsx
- form.tsx
- public-contact.ts
- DriverSettlementCalculator.tsx
- samples.ts
- TripPointJournal.java
- company-pricing.ts
- compilerOptions
- ref_node_crypto
- experience/AccountDeletion.tsx
- CompanyRegistration.tsx
- schema.ts
- welcome-config.ts
- [resource]/page.tsx
- DriverSettlementsPanel.tsx
- "schema".security_operations_centre
- 20261016_native_push.sql
- LegalDocument.tsx
- BackgroundGeolocation
- scripts
- command.tsx
- Cinema.tsx
- submit/route.ts
- password/route.ts
- Override
- 20261019_driver_shifts.sql
- devDependencies
- carousel.tsx
- apply-release.mjs
- convert-database.mjs
- RouteMap.tsx
- [locale]/page.tsx
- next_api/contracts/route.ts
- settlement-extraction/route.ts
- settings-model.ts
- PDFGenerator
- push-worker.mjs
- DriverGuideSection.tsx
- 20261012_accounts_messages.sql
- 20261203_driver_settlement_studio.sql
- chart.tsx
- PlatformLanding.tsx
- renderer.ts
- createTripJournal
- "schema".security_fleet_locations
- settlements/[token]/page.tsx
- AdminCompanyRegistration.tsx
- "schema".company_registrations
- FaqPage.tsx
- chat/route.ts
- pagination.tsx
- configure-stripe.mjs
- recover-db-log.mjs
- scripts
- 20261013_mail_delivery.sql
- "schema".company_change_requests
- 20261026_manual_invoices.sql
- navigation-menu.tsx
- toggle-group.tsx
- drawer.tsx
- sheet.tsx
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- HomepageAdSlotSection.tsx
- [...path]/route.ts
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
- marketingOrigin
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
- `close()` --references--> `Alert`  [EXTRACTED]
  driver-app/src/experience/CompanyRegistration.tsx → src/components/ui/alert.tsx
- `publish()` --indirect_call--> `draft()`  [INFERRED]
  src/components/app-experience/AppExperiencePanel.tsx → driver-app/src/experience/CompanyRegistration.tsx
- `DriverMapView()` --references--> `Location`  [EXTRACTED]
  driver-app/src/DriverMap.tsx → mobile/plugins/background-geolocation/definitions.d.ts
- `FleetLocation()` --references--> `Location`  [EXTRACTED]
  driver-app/src/FleetLocation.tsx → mobile/plugins/background-geolocation/definitions.d.ts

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

## Communities (223 total, 71 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.06
Nodes (121): command, GET, POST, GET, GET, executeApprovedRequest(), GET, getTableName() (+113 more)

### Community 1 - "generateAdminUserToken"
Cohesion: 0.04
Nodes (116): welcomePayload(), resend, dynamic, GET(), headers, GET, PUT, POST (+108 more)

### Community 2 - "Input"
Cohesion: 0.06
Nodes (123): sonner, ApprovalRequest, ApprovalRequestsPage(), DriverRegistrationRequest, DriverRequestCard(), EmptyState(), GeneralRequestCard(), ChironSyncPage() (+115 more)

### Community 3 - "ref_react"
Cohesion: 0.03
Nodes (77): nextConfig, framer-motion, lucide-react, next, AdminLayout(), Page(), Page(), Page() (+69 more)

### Community 4 - "Button"
Cohesion: 0.06
Nodes (74): kinds, Page(), Page(), Page(), CompanyDashboardPage(), ContractPrintPage(), PrintableContract, InvoicePayment() (+66 more)

### Community 5 - "usePreferences"
Cohesion: 0.10
Nodes (66): Period, periodDates(), validDay(), validRange(), DriverMap(), Account(), AccountDeletion(), ActiveTrip() (+58 more)

### Community 6 - "api-utils.ts"
Cohesion: 0.05
Nodes (66): POST, schema, POST, schema, GET, PUT, GET, airportPosition (+58 more)

### Community 7 - "ActiveTripMap.tsx"
Cohesion: 0.06
Nodes (57): login(), ActionGate, DriverProfile, DriverVehicle, Context, enableBackgroundMeter(), stopBackgroundMeter(), completedBatchReceipt() (+49 more)

### Community 8 - "lib/auth.ts"
Cohesion: 0.08
Nodes (65): bcryptjs, callback(), PUT, available(), GET, POST, schema, driverLoginSchema (+57 more)

### Community 9 - "session.tsx"
Cohesion: 0.05
Nodes (56): DriverMessage, DriverNotification, Layout(), Navigation(), ActivityProvider(), appVersionLabel(), RoadArt(), BrandMark() (+48 more)

### Community 10 - "DriverRegisterForm.tsx"
Cohesion: 0.06
Nodes (61): class-variance-authority, @hookform/resolvers, react-hook-form, CompanyLoginForm(), CompanyLoginFormData, CompanyLoginFormProps, companyLoginSchema, DriverRegisterForm() (+53 more)

### Community 11 - "dependencies"
Cohesion: 0.03
Nodes (70): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+62 more)

### Community 12 - "driver/taximeter/page.tsx"
Cohesion: 0.06
Nodes (54): ReceiptPage(), ReceiptWorkspace(), BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), DriverActionButton() (+46 more)

### Community 13 - "CompanyRegistrationDialog.tsx"
Cohesion: 0.09
Nodes (39): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, CompaniesPage(), CompaniesPageContent(), Company (+31 more)

### Community 14 - "SiteAIAgent.tsx"
Cohesion: 0.05
Nodes (52): next-themes, DriverLayout(), dynamic, metadata, RootLayout(), viewport, apiFetch(), ApiResponse (+44 more)

### Community 15 - "end/route.ts"
Cohesion: 0.10
Nodes (33): connection, POST, GET, GET, POST, generateTripHash(), generateTripUuid(), getRetentionDate() (+25 more)

### Community 16 - "api-client.ts"
Cohesion: 0.06
Nodes (48): DriverLoginPage(), DriverNotificationsPage(), glassCard, Notification, requestNotificationPermission(), showBrowserNotification(), glassCard, labelStyle (+40 more)

### Community 17 - "cn"
Cohesion: 0.06
Nodes (52): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, AccordionContent, AccordionItem, AccordionTrigger, AlertTitle (+44 more)

### Community 18 - "DriverDashboard.tsx"
Cohesion: 0.09
Nodes (41): DeletionStatusPage(), AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), ChironSettingsPage(), connectionButton(), testConnection() (+33 more)

### Community 19 - "api.ts"
Cohesion: 0.07
Nodes (44): AccountInfo, ActivityPage, ActivityQuery, ActivityTrip, DriverDetails, DriverReply, RevenueSummary, APP_ORIGIN (+36 more)

### Community 20 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 21 - "package.json"
Cohesion: 0.04
Nodes (43): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+35 more)

### Community 22 - "settlement-studio-export.ts"
Cohesion: 0.12
Nodes (28): exceljs, fflate, formats, SettlementStudioPreview(), labels, studioCopy(), StudioLabel, studioMoney() (+20 more)

### Community 23 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 24 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 25 - "company-changes.ts"
Cohesion: 0.12
Nodes (27): GET, resolveDistributorInfo(), resolveEffectiveUserType(), driverInput, POST, registration, DELETE, GET (+19 more)

### Community 26 - "App.tsx"
Cohesion: 0.10
Nodes (26): App(), logout(), styles, createActionGate(), apiConnectionKey(), driverApi, DriverTripSummary, clearReceiptCache() (+18 more)

### Community 27 - "driver-app/package.json"
Cohesion: 0.06
Nodes (34): eslint, react, react-dom, @types/react, typescript, zod, main, name (+26 more)

### Community 28 - "DriverShifts.tsx"
Cohesion: 0.12
Nodes (28): qrcode, ShiftPage(), DocumentQr(), DriverShifts(), downloadPdf(), statuses, shiftCopy, driverShiftPdf() (+20 more)

### Community 29 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (31): saxes, errors, POST, query, headers, input, POST, unavailable() (+23 more)

### Community 30 - "shift-model.ts"
Cohesion: 0.09
Nodes (27): Context, useShiftState(), submit(), start(), clearForm(), commit(), retry(), save() (+19 more)

### Community 31 - "stripe-billing.ts"
Cohesion: 0.14
Nodes (30): stripe, runtime, runtime, Checkout, Client, closeInvoiceCheckout(), invoiceCheckout(), invoiceRpc() (+22 more)

### Community 32 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 33 - "marketing-content.ts"
Cohesion: 0.15
Nodes (26): dynamicParams, generateMetadata(), Props, SolutionsPage(), dynamicParams, generateMetadata(), Props, SolutionPage() (+18 more)

### Community 34 - "utils.ts"
Cohesion: 0.07
Nodes (22): clsx, @radix-ui/react-checkbox, @radix-ui/react-hover-card, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-slider, react-day-picker (+14 more)

### Community 35 - "company-social.ts"
Cohesion: 0.11
Nodes (26): jose, apply, headers, url, GET(), dynamic, LoginPage(), metadata (+18 more)

### Community 36 - "SettlementStudioImport.tsx"
Cohesion: 0.16
Nodes (27): SettlementStudioImport(), ai(), choose(), extract(), sourceFile(), targetFor(), uploadMime(), AdjustmentKind (+19 more)

### Community 37 - "mobile-location.ts"
Cohesion: 0.11
Nodes (22): messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch(), createNativeTripReplay() (+14 more)

### Community 38 - "subscription-billing.ts"
Cohesion: 0.11
Nodes (22): register(), copy, invoiceDesign(), InvoiceEmailData, InvoiceMailPurpose, InvoiceSource, deliverInvoiceEmail(), sendInvoiceEmail() (+14 more)

### Community 39 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 40 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+21 more)

### Community 41 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 42 - "FleetPanel.tsx"
Cohesion: 0.12
Nodes (21): leaflet, AdminFleetPage(), copy, DriverFleetShift(), FleetPanel(), formatUpdate(), statusClasses, statusLabels (+13 more)

### Community 43 - "vervoerbewijs.ts"
Cohesion: 0.13
Nodes (23): dynamic, GET(), headers, runtime, chironColor(), chironLabel(), fmtDateTime(), fmtGps() (+15 more)

### Community 44 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 45 - "jspdf"
Cohesion: 0.14
Nodes (18): jspdf, qrcode, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, BankInstructions (+10 more)

### Community 46 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 47 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 48 - "pdf-generator.ts"
Cohesion: 0.16
Nodes (21): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+13 more)

### Community 49 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 50 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 51 - "settlements/route.ts"
Cohesion: 0.15
Nodes (17): amount, command, date, formSchema, GET, id, invalid(), POST (+9 more)

### Community 52 - "ref_node_fs"
Cohesion: 0.12
Nodes (10): compose(), directory, env, [image, revision, target], lock, root, run(), mobileConfig() (+2 more)

### Community 53 - "update-customer-portal.sh"
Cohesion: 0.09
Nodes (21): BILLING_MAIL_MIGRATION, BILLING_MIGRATION, COMPANY_STAFF_MIGRATION, CONTRACT_BILLING_MIGRATION, CUSTOMER_IMAGE, CUSTOMER_REVISION, EMAIL_IDENTITY_MIGRATION, FLEET_MIGRATION (+13 more)

### Community 54 - "native-addresses.ts"
Cohesion: 0.16
Nodes (18): search(), locate(), useRoadReports(), submit(), buildBelgianSearchUrl(), categories, coordinate(), createAddressSearch() (+10 more)

### Community 55 - "20261018_contract_billing.sql"
Cohesion: 0.12
Nodes (12): contract_registration_request, contract_signature_request, "schema".security_activate_contract_billing(), "schema".security_contract_credit_snapshot(), "schema".security_guard_contract_profile(), "schema".security_preserve_signed_contract(), "schema".security_review_company_subscription(), "schema".security_sign_company_contract() (+4 more)

### Community 56 - "20261024_stripe_billing.sql"
Cohesion: 0.15
Nodes (14): "schema".security_stripe_allocate(), "schema".security_stripe_authorize(), "schema".security_stripe_begin(), "schema".security_stripe_lifecycle_guard(), "schema".security_stripe_receipt_preserved(), "schema".stripe_billing_events, "schema".stripe_enrollments, "schema".stripe_payment_receipts (+6 more)

### Community 57 - "DriverGdprSection.tsx"
Cohesion: 0.15
Nodes (18): DriverProfileRoute(), PrivacyCenter(), DriverData, DriverProfilePage(), GlassCard(), InfoRow(), SectionHeader(), StatusBadge() (+10 more)

### Community 58 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 59 - "public-contact.ts"
Cohesion: 0.16
Nodes (15): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+7 more)

### Community 60 - "DriverSettlementCalculator.tsx"
Cohesion: 0.11
Nodes (13): formats, icons, StudioInputMode, studioInputModes, MarketingLocale, calculatorText(), calculateSettlement(), cents() (+5 more)

### Community 61 - "samples.ts"
Cohesion: 0.17
Nodes (16): contractInvitation(), copy, verificationDesign(), VerificationPurpose, contractDesign(), ContractEmailData, copy, SignatureEvidence (+8 more)

### Community 63 - "company-pricing.ts"
Cohesion: 0.18
Nodes (17): Company, CompanyPricing, companyPricingPatch(), CompanyTariff, companyTariffs(), defaults, driverPricing(), normalizeCompanyPricing() (+9 more)

### Community 64 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 66 - "ref_node_crypto"
Cohesion: 0.16
Nodes (12): GET, handler, POST, POST, registration, close(), send(), activeCompanyTariffs() (+4 more)

### Community 67 - "experience/AccountDeletion.tsx"
Cohesion: 0.20
Nodes (15): AccountDeletionStatus, ApiError, createDriverApi(), downloadPdf(), loadProfile(), ownerRead(), profile(), request() (+7 more)

### Community 68 - "CompanyRegistration.tsx"
Cohesion: 0.15
Nodes (15): CompanyRegistrationReceipt, advance(), change(), draft(), field(), sendCode(), validate(), englishOffer (+7 more)

### Community 69 - "schema.ts"
Cohesion: 0.14
Nodes (12): chironPortals, companyRegistrationSchema, normalizeCompanyDriverPhone(), optional, password, phone, RegistrationField, registrationFields (+4 more)

### Community 70 - "welcome-config.ts"
Cohesion: 0.22
Nodes (15): DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record(), sameWelcomeContent(), validWelcomePoster() (+7 more)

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

### Community 75 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 77 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:convert, db:import-staging, dev, dev:debug, lint, preflight (+8 more)

### Community 78 - "command.tsx"
Cohesion: 0.17
Nodes (14): cmdk, @radix-ui/react-dialog, @radix-ui/react-popover, CompanyPicker(), Command, CommandDialog(), CommandEmpty, CommandGroup (+6 more)

### Community 79 - "Cinema.tsx"
Cohesion: 0.19
Nodes (11): gsap, Cinema(), sync(), CinematicText, KineticBeat, kineticStory, mountCinema(), show() (+3 more)

### Community 80 - "submit/route.ts"
Cohesion: 0.21
Nodes (13): POST(), result(), sites, accountDeletionPage, approvalPath(), approvalReturnPath(), ApprovalTab, approvalTabs (+5 more)

### Community 81 - "password/route.ts"
Cohesion: 0.27
Nodes (11): POST, PUT, GET, POST, GET, POST, saveCompanyAccount(), accessibleMessage() (+3 more)

### Community 82 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 83 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 84 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+7 more)

### Community 85 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 86 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 87 - "convert-database.mjs"
Cohesion: 0.27
Nodes (12): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), parseSchema() (+4 more)

### Community 88 - "RouteMap.tsx"
Cohesion: 0.22
Nodes (12): RouteCoords, encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl(), DrivingRoute, fetchDrivingRoute() (+4 more)

### Community 89 - "[locale]/page.tsx"
Cohesion: 0.24
Nodes (10): generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, cinematicCopy, homeAlternates, homepageMetadata() (+2 more)

### Community 90 - "next_api/contracts/route.ts"
Cohesion: 0.43
Nodes (12): DELETE, document(), failed(), GET, positiveId(), POST, PUT, generateContractHTML() (+4 more)

### Community 91 - "settlement-extraction/route.ts"
Cohesion: 0.19
Nodes (13): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+5 more)

### Community 92 - "settings-model.ts"
Cohesion: 0.18
Nodes (12): emailLanguages, templateIds, emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit, paragraph (+4 more)

### Community 94 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 95 - "DriverGuideSection.tsx"
Cohesion: 0.22
Nodes (11): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+3 more)

### Community 96 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 97 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 98 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 99 - "PlatformLanding.tsx"
Cohesion: 0.30
Nodes (8): MarketingExplore(), downloadCopy, PlatformLanding(), openRegistration(), SocialRegistration, portalHref(), portalOrigin(), registrationHandoff()

### Community 100 - "renderer.ts"
Cohesion: 0.24
Nodes (11): editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailMessageHtml(), escapeEmail(), labels, renderEmail() (+3 more)

### Community 101 - "createTripJournal"
Cohesion: 0.38
Nodes (11): createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save(), sync() (+3 more)

### Community 102 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 103 - "settlements/[token]/page.tsx"
Cohesion: 0.27
Nodes (9): dynamic, metadata, SettlementLink(), SharedSettlement(), Grant, mac(), payloadType, readSettlementShare() (+1 more)

### Community 104 - "AdminCompanyRegistration.tsx"
Cohesion: 0.18
Nodes (10): submit(), CbeCompany, cbeStatus, companyFields, driverFields, Field, fieldValues(), kboField (+2 more)

### Community 105 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 106 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 107 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 108 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 109 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 110 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 111 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, android, ios, lint, prebuild, start, test, typecheck (+1 more)

### Community 112 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 113 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 114 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 115 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 116 - "toggle-group.tsx"
Cohesion: 0.31
Nodes (7): @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 117 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 118 - "sheet.tsx"
Cohesion: 0.28
Nodes (8): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants

### Community 119 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 120 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 121 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 122 - "HomepageAdSlotSection.tsx"
Cohesion: 0.36
Nodes (6): dompurify, dompurify, DefaultPromoBlock(), HomepageAdSlot, HomepageAdSlotSection(), sanitizeHtml()

### Community 123 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 124 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 125 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 126 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 127 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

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

### Community 143 - "contract-template.ts"
Cohesion: 0.40
Nodes (4): CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 145 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 146 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 147 - "run"
Cohesion: 0.40
Nodes (5): check(), open(), run(), submit(), ownerKey()

### Community 152 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 153 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 155 - "ModeEnum"
Cohesion: 0.40
Nodes (5): ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET

### Community 156 - "container-scroll-animation.tsx"
Cohesion: 0.50
Nodes (4): ContainerScroll(), ContainerScrollProps, Header(), HeaderProps

### Community 157 - "driver-activity.ts"
Cohesion: 0.70
Nodes (4): activityColumns, activityFilters(), brusselsDay(), civilDate()

### Community 158 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 161 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 162 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 163 - "company-portal/vehicles/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 164 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 165 - "view/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 166 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 167 - "ModeEnum"
Cohesion: 0.50
Nodes (4): ModeEnum, LOGIN, REGISTER, RESET

### Community 177 - "PortalEnum"
Cohesion: 0.67
Nodes (3): PortalEnum, ADMIN, COMPANY

## Knowledge Gaps
- **902 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+897 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1308 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `requestMiddleware()` connect `api-utils.ts` to `lib/auth.ts`, `createErrorResponse`, `generateAdminUserToken`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _902 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.06052753969835891 - nodes in this community are weakly interconnected._
- **Why does `generateAdminUserToken()` connect `generateAdminUserToken` to `lib/auth.ts`, `company-changes.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `generateAdminUserToken` be split into smaller, more focused modules?**
  _Cohesion score 0.03809248971935647 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.056736035049288064 - nodes in this community are weakly interconnected._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.03263305322128852 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 22 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 324 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
