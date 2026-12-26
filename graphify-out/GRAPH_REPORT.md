# Graph Report - JOUW DRIVER  (2026-12-26)

## Corpus Check
- 731 files · ~313,197 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4320 nodes · 14410 edges · 231 communities (159 shown, 72 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `38312d8a`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- ref_react
- Input
- stripe-billing.ts
- createPostgrestClient
- useAuth
- ref_node_crypto
- usePreferences
- Badge
- next
- lib/auth.ts
- api-utils.ts
- dependencies
- api.ts
- end/route.ts
- DriverSettlementCalculator.tsx
- cn
- TripPanel.tsx
- preferences.tsx
- PlatformLanding.tsx
- marketing-content.ts
- package.json
- settlement-extraction/route.ts
- BackgroundGeolocation
- ActiveTripMap.tsx
- company-registrations/route.ts
- SiteAIAgent.tsx
- company-changes.ts
- sidebar.tsx
- 20261026_invoice_checkout.sql
- CookieBanner.tsx
- cbe-public-search.ts
- driver/taximeter/page.tsx
- driver-app/package.json
- BackgroundGeolocationService.java
- native-journal.ts
- native-addresses.ts
- utils.ts
- react-native
- mobile-location.ts
- CompanyRegistration.tsx
- import-cbe-open-data.py
- dependencies
- company-social.ts
- use-toast.ts
- mobile/package.json
- FeaturePageLayout
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- jouww-cutover.mjs
- 20261019_shift_activity.sql
- ref_node_fs
- update-customer-portal.sh
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- api-client.ts
- session.tsx
- form.tsx
- public-contact.ts
- DriverRegisterForm.tsx
- 20261226_fleet_offer.sql
- DriverGuideSection.tsx
- jspdf
- driver-shifts.ts
- TripPointJournal.java
- welcome-config.ts
- compilerOptions
- ResetPasswordForm.tsx
- RegisterForm.tsx
- renderer.ts
- samples.ts
- DirectoryToolbar.tsx
- app/taximeter/page.tsx
- municipal-test-documents.ts
- "schema".security_operations_centre
- 20261016_native_push.sql
- LegalDocument.tsx
- AdminCompanyRegistration.tsx
- trip-journal.ts
- BackgroundGeolocation
- activity-state.tsx
- TaximeterWorkspace
- scripts
- convert-database.mjs
- receipt/page.tsx
- Override
- 20261019_driver_shifts.sql
- devDependencies
- carousel.tsx
- apply-release.mjs
- submit/route.ts
- settings-model.ts
- 20261226_shift_privacy.sql
- push-worker.mjs
- vervoerbewijs.ts
- 20261012_accounts_messages.sql
- public-driver-settlement-pdf.ts
- 20261203_driver_settlement_studio.sql
- framer-motion
- chart.tsx
- DriverFleetShift.tsx
- PDFGenerator
- "schema".security_fleet_locations
- receipts/[token]/route.ts
- pdf-generator.ts
- PickupLocation.tsx
- "schema".company_registrations
- class-variance-authority
- EmailTemplatesPanel.tsx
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
- replies/route.ts
- sheet.tsx
- verify-private-owner.cjs
- 20261028_receipt_email.sql
- 20261115_account_deletion.sql
- InvoicesFeaturePage.tsx
- ReportsPage.tsx
- TripManagementPage.tsx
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
- contract.ts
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
- DriverSettlementsPanel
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
- totp.ts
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
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 3-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/mail-service.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/security-guard.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`
- 4-file cycle: `src/lib/api-utils.ts -> src/lib/rate-limit.ts -> src/lib/auth.ts -> src/lib/crud-operations.ts -> src/lib/api-utils.ts`

## Communities (231 total, 72 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (126): bcryptjs, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT, DELETE (+118 more)

### Community 1 - "ref_react"
Cohesion: 0.05
Nodes (87): kinds, Page(), Page(), Page(), CompanyDashboardPage(), ContractPrintPage(), PrintableContract, InvoicePayment() (+79 more)

### Community 2 - "Input"
Cohesion: 0.08
Nodes (81): Company, CompanyContractsPage(), Contract, Signature, PlatformContract, PlatformContractsPage(), Company, Distributor (+73 more)

### Community 3 - "stripe-billing.ts"
Cohesion: 0.05
Nodes (80): stripe, amount, command, date, formSchema, GET, id, invalid() (+72 more)

### Community 4 - "createPostgrestClient"
Cohesion: 0.05
Nodes (66): welcomePayload(), qrcode, command, GET, POST, GET, PUT, GET (+58 more)

### Community 5 - "useAuth"
Cohesion: 0.06
Nodes (75): sonner, DeletionStatusPage(), AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), ApprovalRequest, ApprovalRequestsPage() (+67 more)

### Community 6 - "ref_node_crypto"
Cohesion: 0.05
Nodes (73): dynamic, metadata, SettlementLink(), dynamic, GET(), headers, available(), GET (+65 more)

### Community 7 - "usePreferences"
Cohesion: 0.13
Nodes (53): DriverMap(), Account(), AccountDeletion(), secureOptions, ActiveTrip(), invoice(), ActiveTripMap(), useActivityFilters() (+45 more)

### Community 8 - "Badge"
Cohesion: 0.07
Nodes (59): AdSlot, AdSlotsPage(), EMPTY_FORM, AppExperiencePage(), metadata, CompaniesPage(), CompaniesPageContent(), Company (+51 more)

### Community 9 - "next"
Cohesion: 0.04
Nodes (53): nextConfig, lucide-react, next, DriverLayout(), DriverLoginPage(), DriverNotificationsPage(), glassCard, Notification (+45 more)

### Community 10 - "lib/auth.ts"
Cohesion: 0.09
Nodes (57): callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField(), getDriverEmailCandidates() (+49 more)

### Community 11 - "api-utils.ts"
Cohesion: 0.05
Nodes (55): GET, POST, schema, POST, schema, connection, GET, POST (+47 more)

### Community 12 - "dependencies"
Cohesion: 0.03
Nodes (70): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+62 more)

### Community 13 - "api.ts"
Cohesion: 0.06
Nodes (51): App(), styles, ActionGate, createActionGate(), AccountDeletionStatus, AccountInfo, ActivityPage, ActivityQuery (+43 more)

### Community 14 - "end/route.ts"
Cohesion: 0.08
Nodes (44): pricingHandler, generateTripHash(), generateTripUuid(), getRetentionDate(), POST, POST, canonicalChironEnvironment(), chironDestination() (+36 more)

### Community 15 - "DriverSettlementCalculator.tsx"
Cohesion: 0.10
Nodes (42): exceljs, fflate, downloadGroup(), Version, formats, SharedSettlement(), DriverSettlementCalculator(), exportReport() (+34 more)

### Community 16 - "cn"
Cohesion: 0.06
Nodes (54): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, AccordionContent, AccordionItem, AccordionTrigger, Avatar (+46 more)

### Community 17 - "TripPanel.tsx"
Cohesion: 0.08
Nodes (41): Context, enableBackgroundMeter(), stopBackgroundMeter(), completedBatchReceipt(), Props, FleetLocation(), owners, publishFleetPoint() (+33 more)

### Community 18 - "preferences.tsx"
Cohesion: 0.06
Nodes (42): DriverMessage, DriverNotification, Layout(), Navigation(), BrandMark(), icon, companyCopy, copy (+34 more)

### Community 19 - "PlatformLanding.tsx"
Cohesion: 0.07
Nodes (33): fleetCopy(), FleetPlan, initialPlan, gsap, metadata, generateMetadata(), LocalizedHome(), Props (+25 more)

### Community 20 - "marketing-content.ts"
Cohesion: 0.10
Nodes (41): dynamicParams, generateMetadata(), Props, SolutionsPage(), generateMetadata(), getPage(), isResource(), MarketingResource() (+33 more)

### Community 21 - "package.json"
Cohesion: 0.04
Nodes (47): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+39 more)

### Community 22 - "settlement-extraction/route.ts"
Cohesion: 0.09
Nodes (43): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+35 more)

### Community 23 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 24 - "ActiveTripMap.tsx"
Cohesion: 0.09
Nodes (39): DriverMapProps, DriverMapView(), calculateRoute(), locate(), navigate(), showWholeRoute(), RouteStatus, token (+31 more)

### Community 25 - "company-registrations/route.ts"
Cohesion: 0.09
Nodes (39): prices(), normalizeCompanyDriverPhone(), unverifiedBestuurderspas, POST, schema, cents, db(), dynamic (+31 more)

### Community 26 - "SiteAIAgent.tsx"
Cohesion: 0.08
Nodes (37): next-themes, dynamic, metadata, RootLayout(), viewport, apiFetch(), ApiResponse, buildApiUrl() (+29 more)

### Community 27 - "company-changes.ts"
Cohesion: 0.11
Nodes (29): GET, resolveDistributorInfo(), resolveEffectiveUserType(), driverInput, POST, registration, POST, PUT (+21 more)

### Community 28 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 29 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 30 - "CookieBanner.tsx"
Cohesion: 0.09
Nodes (30): DriverProfileRoute(), PrivacyCenter(), DriverData, DriverProfilePage(), GlassCard(), InfoRow(), SectionHeader(), StatusBadge() (+22 more)

### Community 31 - "cbe-public-search.ts"
Cohesion: 0.12
Nodes (31): saxes, errors, POST, query, headers, input, POST, unavailable() (+23 more)

### Community 32 - "driver/taximeter/page.tsx"
Cohesion: 0.10
Nodes (31): buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), LocationPoint, MapPickerSheet(), NavigateButton(), PricingConfig (+23 more)

### Community 33 - "driver-app/package.json"
Cohesion: 0.06
Nodes (31): eslint, react, react-dom, @types/react, typescript, zod, main, name (+23 more)

### Community 34 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 35 - "native-journal.ts"
Cohesion: 0.10
Nodes (20): login(), check(), open(), run(), submit(), journalBytes(), assertNativeCryptoReady(), keys (+12 more)

### Community 36 - "native-addresses.ts"
Cohesion: 0.13
Nodes (30): airportPlaces, airportQueries, buildBelgianSearchUrl(), categories, clean(), coordinate(), countries, createAddressSearch() (+22 more)

### Community 37 - "utils.ts"
Cohesion: 0.07
Nodes (23): clsx, @radix-ui/react-hover-card, @radix-ui/react-popover, @radix-ui/react-progress, @radix-ui/react-radio-group, @radix-ui/react-scroll-area, @radix-ui/react-slider, react-resizable-panels (+15 more)

### Community 38 - "react-native"
Cohesion: 0.12
Nodes (23): RoadArt(), useRouteMotion(), directory(), shareAccountExport(), shareShiftReport(), exportData(), nativeShiftCopy, start() (+15 more)

### Community 39 - "mobile-location.ts"
Cohesion: 0.11
Nodes (23): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch() (+15 more)

### Community 40 - "CompanyRegistration.tsx"
Cohesion: 0.11
Nodes (21): CompanyRegistrationReceipt, change(), field(), englishOffer, passwordField(), privateField(), steps, minimalRegistrationCopy (+13 more)

### Community 41 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 42 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+21 more)

### Community 43 - "company-social.ts"
Cohesion: 0.11
Nodes (24): jose, apply, headers, url, GET(), dynamic, LoginPage(), metadata (+16 more)

### Community 44 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 45 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 46 - "FeaturePageLayout"
Cohesion: 0.13
Nodes (19): Page(), Page(), Page(), FeatureDetailCard(), FeatureDetailCardProps, FeaturePageLayout(), FeaturePageLayoutProps, contentFr (+11 more)

### Community 47 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 48 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 49 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 50 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 51 - "ref_node_fs"
Cohesion: 0.12
Nodes (10): compose(), directory, env, [image, revision, target], lock, root, run(), mobileConfig() (+2 more)

### Community 52 - "update-customer-portal.sh"
Cohesion: 0.09
Nodes (21): BILLING_MAIL_MIGRATION, BILLING_MIGRATION, COMPANY_STAFF_MIGRATION, CONTRACT_BILLING_MIGRATION, CUSTOMER_IMAGE, CUSTOMER_REVISION, EMAIL_IDENTITY_MIGRATION, FLEET_MIGRATION (+13 more)

### Community 53 - "20261018_contract_billing.sql"
Cohesion: 0.12
Nodes (12): contract_registration_request, contract_signature_request, "schema".security_activate_contract_billing(), "schema".security_contract_credit_snapshot(), "schema".security_guard_contract_profile(), "schema".security_preserve_signed_contract(), "schema".security_review_company_subscription(), "schema".security_sign_company_contract() (+4 more)

### Community 54 - "20261024_stripe_billing.sql"
Cohesion: 0.15
Nodes (14): "schema".security_stripe_allocate(), "schema".security_stripe_authorize(), "schema".security_stripe_begin(), "schema".security_stripe_lifecycle_guard(), "schema".security_stripe_receipt_preserved(), "schema".stripe_billing_events, "schema".stripe_enrollments, "schema".stripe_payment_receipts (+6 more)

### Community 55 - "api-client.ts"
Cohesion: 0.15
Nodes (16): useFleetPlan(), fields, FleetPricingAdmin(), ApiError, apiRequest(), ApiResponse, buildApiUrl(), getLoginPath() (+8 more)

### Community 56 - "session.tsx"
Cohesion: 0.16
Nodes (17): logout(), apiConnectionKey(), clearReceiptCache(), Context, ShiftFleet(), TripContext, TripRuntime(), useSessionState() (+9 more)

### Community 57 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 58 - "public-contact.ts"
Cohesion: 0.16
Nodes (15): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+7 more)

### Community 59 - "DriverRegisterForm.tsx"
Cohesion: 0.12
Nodes (21): DriverRegisterForm(), DriverRegisterFormProps, FormField(), ProgressHeader(), Step1Data, step1Schema, Step2Data, step2Schema (+13 more)

### Community 60 - "20261226_fleet_offer.sql"
Cohesion: 0.15
Nodes (11): fleet_activation_once, "schema".fleet_notices, "schema".fleet_rates, "schema".fleet_rewards, "schema".fleet_starts, "schema".fleet_terms, "schema".security_fleet_notice(), "schema".security_fleet_start() (+3 more)

### Community 61 - "DriverGuideSection.tsx"
Cohesion: 0.14
Nodes (17): dompurify, dompurify, DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep (+9 more)

### Community 62 - "jspdf"
Cohesion: 0.15
Nodes (14): jspdf, qrcode, Company, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row (+6 more)

### Community 63 - "driver-shifts.ts"
Cohesion: 0.16
Nodes (17): ShiftPage(), DriverShifts(), downloadPdf(), DriverShift, km, ShiftActivity, shiftDeclaration, ShiftDetail (+9 more)

### Community 65 - "welcome-config.ts"
Cohesion: 0.19
Nodes (16): DEFAULT_WELCOME, localized(), MAX_WELCOME_IMAGE_BYTES, MAX_WELCOME_JSON_BYTES, parseWelcome(), record(), sameWelcomeContent(), validWelcomePoster() (+8 more)

### Community 66 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 67 - "ResetPasswordForm.tsx"
Cohesion: 0.14
Nodes (15): close(), @hookform/resolvers, react-hook-form, GoogleLoginButton(), LoginFormData, LoginFormProps, loginSchema, EmailFormData (+7 more)

### Community 68 - "RegisterForm.tsx"
Cohesion: 0.22
Nodes (16): CompanyLoginForm(), LoginForm(), LoginPageContent(), CredentialsFormData, credentialsSchema, RegisterForm(), RegisterFormProps, VerificationFormData (+8 more)

### Community 69 - "renderer.ts"
Cohesion: 0.15
Nodes (17): Draft, editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailLanguages, emailMessageHtml(), escapeEmail() (+9 more)

### Community 70 - "samples.ts"
Cohesion: 0.18
Nodes (15): copy, verificationDesign(), VerificationPurpose, copy, invoiceDesign(), InvoiceEmailData, InvoiceMailPurpose, driverReportDesign() (+7 more)

### Community 72 - "DirectoryToolbar.tsx"
Cohesion: 0.20
Nodes (12): @radix-ui/react-dialog, directoryCopy, CompanyOption, CompanyPicker(), DirectoryKind, DirectoryResult, Command, CommandDialog() (+4 more)

### Community 73 - "app/taximeter/page.tsx"
Cohesion: 0.20
Nodes (15): TaximeterPage(), TripData, GpsLocationButton(), cleanup(), finish(), GpsLocationButtonProps, GpsStatus, LABELS (+7 more)

### Community 74 - "municipal-test-documents.ts"
Cohesion: 0.26
Nodes (14): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+6 more)

### Community 75 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 76 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 77 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 78 - "AdminCompanyRegistration.tsx"
Cohesion: 0.14
Nodes (14): AdminCompanyRegistration(), changeOpen(), clearLookup(), submit(), CbeCompany, cbeStatus, companyFields, driverFields (+6 more)

### Community 79 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 81 - "activity-state.tsx"
Cohesion: 0.18
Nodes (13): Period, periodDates(), validDay(), validRange(), ActivityProvider(), Context, useStateValue(), apply() (+5 more)

### Community 82 - "TaximeterWorkspace"
Cohesion: 0.16
Nodes (14): rememberPlace(), leaflet, BottomSheetModal(), DriverActionButton(), GlassCard(), TaximeterPage(), TaximeterWorkspace(), chooseEnd() (+6 more)

### Community 83 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:convert, db:import-staging, dev, dev:debug, lint, preflight (+8 more)

### Community 84 - "convert-database.mjs"
Cohesion: 0.25
Nodes (13): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), value() (+5 more)

### Community 85 - "receipt/page.tsx"
Cohesion: 0.26
Nodes (13): ReceiptPage(), ReceiptWorkspace(), ExperienceFrame(), ExperienceGauge(), experienceWords, HomeInstruments(), ReceiptPrinter(), ReferenceMeter() (+5 more)

### Community 86 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 87 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 88 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+7 more)

### Community 89 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 90 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 91 - "submit/route.ts"
Cohesion: 0.22
Nodes (12): POST(), result(), sites, accountDeletionPage, approvalPath(), approvalReturnPath(), ApprovalTab, approvalTabs (+4 more)

### Community 92 - "settings-model.ts"
Cohesion: 0.17
Nodes (13): isEditableTemplate(), templateIds, emailEdits(), emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit (+5 more)

### Community 93 - "20261226_shift_privacy.sql"
Cohesion: 0.21
Nodes (7): clear_fleet_on_shift_stop, idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_shift_location_clear(), "schema".security_update_driver_fleet_location()

### Community 94 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 95 - "vervoerbewijs.ts"
Cohesion: 0.22
Nodes (11): chironColor(), chironLabel(), fmtDateTime(), fmtGps(), fmtTime(), generateVervoerbewijs(), VervoerbewijsChiron, VervoerbewijsCompany (+3 more)

### Community 96 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 97 - "public-driver-settlement-pdf.ts"
Cohesion: 0.21
Nodes (6): calculatorText(), calculateSettlement(), cents(), downloadSettlement(), SettlementForm, settlementPlatforms

### Community 98 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 99 - "framer-motion"
Cohesion: 0.17
Nodes (4): framer-motion, FeatureCardProps, ParallaxSectionProps, StatCounterProps

### Community 100 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 101 - "DriverFleetShift.tsx"
Cohesion: 0.29
Nodes (9): copy, DriverFleetShift(), registerFleetSharingStopper(), distanceMetres(), FleetLocationRow, FleetPoint, FleetWorkStatus, isPublishableFleetPoint() (+1 more)

### Community 103 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 104 - "receipts/[token]/route.ts"
Cohesion: 0.33
Nodes (9): dynamic, GET(), headers, runtime, getVervoerbewijsArrayBuffer(), receiptCapability(), receiptDocumentUrl(), signature() (+1 more)

### Community 105 - "pdf-generator.ts"
Cohesion: 0.22
Nodes (9): ChironTestMessage, structuredPaymentReference(), AcceptanceTestReport, CompanyInfo, CompanyInvoiceData, DriverInfo, TestResult, TripInvoiceData (+1 more)

### Community 106 - "PickupLocation.tsx"
Cohesion: 0.31
Nodes (9): Failure, messages, PickupLocation(), locate(), useRoadReports(), submit(), freshSearchPoint(), NativeAddress (+1 more)

### Community 107 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 108 - "class-variance-authority"
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 109 - "EmailTemplatesPanel.tsx"
Cohesion: 0.24
Nodes (5): EmailTemplatesPage(), EmailTemplatesPanel(), languageLabels, Preview, Template

### Community 110 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 111 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 112 - "LoginModal.tsx"
Cohesion: 0.22
Nodes (8): LoginModalProps, ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET, LandingLanguage, landingTranslations

### Community 113 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 114 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 115 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

### Community 116 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, android, ios, lint, prebuild, start, test, typecheck (+1 more)

### Community 117 - "20261013_mail_delivery.sql"
Cohesion: 0.36
Nodes (7): mail_deliveries_quota, mail_deliveries_recipient, "schema".mail_deliveries, "schema".mail_delivery_events, "schema".mail_delivery_mutex, "schema".security_complete_mail(), "schema".security_reserve_mail()

### Community 118 - ""schema".company_change_requests"
Cohesion: 0.28
Nodes (3): company_changes_company_created, "schema".company_change_requests, "schema".security_review_company_change()

### Community 119 - "20261026_manual_invoices.sql"
Cohesion: 0.36
Nodes (5): manual_invoice_immutable, manual_payment_immutable, "schema".manual_invoice_payments, "schema".manual_invoices, "schema".security_manual_invoice()

### Community 120 - "navigation-menu.tsx"
Cohesion: 0.28
Nodes (8): @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 121 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 122 - "replies/route.ts"
Cohesion: 0.50
Nodes (6): GET, POST, accessibleMessage(), fields, messageId(), writeMessage()

### Community 123 - "sheet.tsx"
Cohesion: 0.28
Nodes (8): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants

### Community 124 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 125 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 126 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 127 - "InvoicesFeaturePage.tsx"
Cohesion: 0.32
Nodes (6): Page(), contentFr, contentNl, icons, InvoicesFeaturePage(), PublicStats

### Community 128 - "ReportsPage.tsx"
Cohesion: 0.32
Nodes (6): Page(), contentFr, contentNl, icons, PublicStats, ReportsPage()

### Community 129 - "TripManagementPage.tsx"
Cohesion: 0.32
Nodes (6): Page(), contentFr, contentNl, icons, PublicStats, TripManagementPage()

### Community 130 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 131 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

### Community 132 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 133 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 134 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 135 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

### Community 137 - "20261019_email_identity.sql"
Cohesion: 0.33
Nodes (3): "schema".security_attempt_email_code(), "schema".security_reset_email_password(), "schema".security_submit_verified_company_subscription()

### Community 138 - "20261109_chiron_realtime.sql"
Cohesion: 0.38
Nodes (3): record_trip_shift, trips_company_realtime_platform_ref_idx, trips_driver_realtime_active_idx

### Community 139 - "20261115_contact_approval_alerts.sql"
Cohesion: 0.33
Nodes (4): approval_mail, approval_mail_ready, "schema".approval_mail_outbox, "schema".security_reserve_mail()

### Community 140 - "definitions.d.ts"
Cohesion: 0.29
Nodes (3): BackgroundGeolocationPlugin, CallbackError, WatcherOptions

### Community 141 - "database-readiness.mjs"
Cohesion: 0.29
Nodes (5): base, checks, headers, now, required

### Community 142 - "contract.ts"
Cohesion: 0.43
Nodes (5): contractInvitation(), contractDesign(), ContractEmailData, copy, SignatureEvidence

### Community 143 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 144 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 145 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 149 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 150 - "contract-template.ts"
Cohesion: 0.40
Nodes (4): CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 152 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 153 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, eslint, eslint-config-expo, @types/react, typescript

### Community 158 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 159 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 161 - "DriverSettlementsPanel"
Cohesion: 0.60
Nodes (4): DriverSettlementsPanel(), choose(), send(), status()

### Community 162 - "driver-activity.ts"
Cohesion: 0.70
Nodes (4): activityColumns, activityFilters(), brusselsDay(), civilDate()

### Community 163 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 166 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 167 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 168 - "company-portal/vehicles/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 169 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 170 - "view/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 171 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 172 - "ModeEnum"
Cohesion: 0.50
Nodes (4): ModeEnum, LOGIN, REGISTER, RESET

### Community 174 - "totp.ts"
Cohesion: 0.83
Nodes (3): decodeTotpSecret(), matchingTotpStep(), totpAt()

### Community 184 - "PortalEnum"
Cohesion: 0.67
Nodes (3): PortalEnum, ADMIN, COMPANY

## Knowledge Gaps
- **913 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+908 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **72 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateAdminUserToken()` connect `createErrorResponse` to `lib/auth.ts`, `company-changes.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _913 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.06747850103571652 - nodes in this community are weakly interconnected._
- **Why does `syncTripEvent()` connect `end/route.ts` to `createErrorResponse`, `createPostgrestClient`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.049441786283891544 - nodes in this community are weakly interconnected._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.08053007135575943 - nodes in this community are weakly interconnected._
- **Should `stripe-billing.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04797843665768194 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 25 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 336 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
