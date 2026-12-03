# Graph Report - JOUW DRIVER  (2026-12-03)

## Corpus Check
- 724 files · ~311,474 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 4240 nodes · 14205 edges · 222 communities (152 shown, 70 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 252 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `335fd322`
- Source hashes are authoritative: run `python3 scripts/code-map.py --check`.
- Rebuild using the pinned environment: `python scripts/code-map.py` (local AST only).

## Community Hubs (Navigation)
- createErrorResponse
- Input
- createPostgrestClient
- ref_react
- next
- api-utils.ts
- usePreferences
- useTripController.ts
- preferences.tsx
- lib/auth.ts
- stripe-billing.ts
- operationFailure
- dependencies
- end/route.ts
- DriverSettlementCalculator.tsx
- cn
- api.ts
- package.json
- SelectContent
- marketing-content.ts
- api
- api-client.ts
- BackgroundGeolocation
- settlement-extraction/route.ts
- dependencies
- sidebar.tsx
- 20261026_invoice_checkout.sql
- driverApi
- approval-requests/page.tsx
- driver-app/package.json
- PlatformLanding.tsx
- cbe-public-search.ts
- BackgroundGeolocationService.java
- scripts
- mobile-location.ts
- AddressField.tsx
- import-cbe-open-data.py
- session.tsx
- use-toast.ts
- driver/taximeter/page.tsx
- app/layout.tsx
- vervoerbewijs.ts
- mobile/package.json
- DriverShifts.tsx
- 20261018_company_lifecycle.sql
- 20261018_subscription_billing.sql
- jouww-cutover.mjs
- CompanyRegistration.tsx
- DriverRegisterForm.tsx
- 20261019_shift_activity.sql
- DirectoryToolbar.tsx
- ref_node_fs
- update-customer-portal.sh
- 20261018_contract_billing.sql
- 20261024_stripe_billing.sql
- approval-mail-scheduler.ts
- form.tsx
- public-contact.ts
- company-social.ts
- RegisterForm.tsx
- engine.ts
- renderer.ts
- samples.ts
- TripPointJournal.java
- CompanyLoginForm.tsx
- compilerOptions
- municipal-test-documents.ts
- schema.ts
- SiteAIAgent
- activity-state.tsx
- "schema".security_operations_centre
- 20261016_native_push.sql
- LegalDocument.tsx
- CookieBanner.tsx
- AdminCompanyRegistration.tsx
- trip-journal.ts
- BackgroundGeolocation
- jspdf
- receipt/page.tsx
- RouteMap.tsx
- Override
- 20261019_driver_shifts.sql
- carousel.tsx
- apply-release.mjs
- convert-database.mjs
- next_api/drivers/route.ts
- next_api/contracts/route.ts
- settings-model.ts
- LoginPageClient.tsx
- push-worker.mjs
- 20261012_accounts_messages.sql
- public-driver-settlement-pdf.ts
- 20261203_driver_settlement_studio.sql
- chart.tsx
- DriverFleetShift.tsx
- PDFGenerator
- AppExperiencePanel
- "schema".security_fleet_locations
- shifts/route.ts
- pdf-generator.ts
- "schema".company_registrations
- HomepageAdSlotSection.tsx
- class-variance-authority
- sheet.tsx
- EmailTemplatesPanel.tsx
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
- drawer.tsx
- email-templates/route.ts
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
- ManagementShell.tsx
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
- migrate-secrets.mjs
- ModeEnum
- container-scroll-animation.tsx
- prepare-customer-runtime.sh
- 20261023_app_experience.sql
- "schema".security_save_company_email
- scroll-area.tsx
- AirportNotices
- company-portal/drivers/route.ts
- company-portal/vehicles/route.ts
- location/route.ts
- invoices/send/route.ts
- view/route.ts
- websocket/route.ts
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
- `publish()` --indirect_call--> `draft()`  [INFERRED]
  src/components/app-experience/AppExperiencePanel.tsx → driver-app/src/experience/CompanyRegistration.tsx
- `DriverMapView()` --references--> `Location`  [EXTRACTED]
  driver-app/src/DriverMap.tsx → mobile/plugins/background-geolocation/definitions.d.ts
- `ActiveTrip()` --references--> `Alert`  [EXTRACTED]
  driver-app/src/experience/ActiveTrip.tsx → src/components/ui/alert.tsx
- `search()` --indirect_call--> `value()`  [INFERRED]
  driver-app/src/experience/AddressField.tsx → scripts/convert-database.mjs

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

## Communities (222 total, 70 thin omitted)

### Community 0 - "createErrorResponse"
Cohesion: 0.07
Nodes (126): POST, GET, GET, executeApprovedRequest(), GET, getTableName(), POST, PUT (+118 more)

### Community 1 - "Input"
Cohesion: 0.07
Nodes (109): sonner, AdSlot, AdSlotsPage(), EMPTY_FORM, ChironSyncPage(), FailedTrip, Company, CompanyContractsPage() (+101 more)

### Community 2 - "createPostgrestClient"
Cohesion: 0.03
Nodes (109): dynamic, metadata, SettlementLink(), dynamic, GET(), headers, command, GET (+101 more)

### Community 3 - "ref_react"
Cohesion: 0.05
Nodes (76): Page(), Page(), ContractPrintPage(), PrintableContract, InvoicePayment(), words, ContractReview, SignContractPage() (+68 more)

### Community 4 - "next"
Cohesion: 0.03
Nodes (74): nextConfig, framer-motion, lucide-react, next, Page(), Page(), Page(), Page() (+66 more)

### Community 5 - "api-utils.ts"
Cohesion: 0.05
Nodes (61): bcryptjs, GET, resolveDistributorInfo(), resolveEffectiveUserType(), connection, GET, POST, GET (+53 more)

### Community 6 - "usePreferences"
Cohesion: 0.12
Nodes (56): DriverMap(), Account(), AccountDeletion(), secureOptions, ActiveTrip(), invoice(), ActiveTripMap(), useActivityFilters() (+48 more)

### Community 7 - "useTripController.ts"
Cohesion: 0.06
Nodes (62): login(), styles, ActionGate, DriverProfile, DriverVehicle, Context, enableBackgroundMeter(), stopBackgroundMeter() (+54 more)

### Community 8 - "preferences.tsx"
Cohesion: 0.05
Nodes (60): DriverMessage, DriverNotification, Layout(), Navigation(), APP_ORIGIN, LEGACY_APP_ORIGIN, appVersionLabel(), RoadArt() (+52 more)

### Community 9 - "lib/auth.ts"
Cohesion: 0.07
Nodes (64): callback(), GET, PUT, driverLoginSchema, findCredentialByPhoneSafely(), findDriverByPhone(), findFirstByField(), getDriverEmailCandidates() (+56 more)

### Community 10 - "stripe-billing.ts"
Cohesion: 0.07
Nodes (61): qrcode, qrcode, stripe, runtime, runtime, copy, invoiceDesign(), InvoiceEmailData (+53 more)

### Community 11 - "operationFailure"
Cohesion: 0.07
Nodes (45): welcomePayload(), PUT, GET, amount, command, date, formSchema, GET (+37 more)

### Community 12 - "dependencies"
Cohesion: 0.03
Nodes (70): dependencies, autoprefixer, bcryptjs, @capacitor/core, class-variance-authority, clsx, cmdk, date-fns (+62 more)

### Community 13 - "end/route.ts"
Cohesion: 0.08
Nodes (47): Company, GET, POST, pricingHandler, generateTripHash(), generateTripUuid(), getRetentionDate(), POST (+39 more)

### Community 14 - "DriverSettlementCalculator.tsx"
Cohesion: 0.09
Nodes (48): exceljs, fflate, DriverSettlementsPanel(), choose(), downloadGroup(), send(), status(), Version (+40 more)

### Community 15 - "cn"
Cohesion: 0.05
Nodes (58): @radix-ui/react-accordion, @radix-ui/react-avatar, @radix-ui/react-context-menu, @radix-ui/react-dropdown-menu, @radix-ui/react-menubar, @radix-ui/react-radio-group, react-resizable-panels, AccordionContent (+50 more)

### Community 16 - "api.ts"
Cohesion: 0.07
Nodes (49): AccountDeletionStatus, AccountInfo, ActivityPage, ActivityQuery, ActivityTrip, DriverDetails, DriverReply, DriverTripSummary (+41 more)

### Community 17 - "package.json"
Cohesion: 0.03
Nodes (53): engines, node, @capacitor/core, eslint, react, react-dom, @types/react, typescript (+45 more)

### Community 18 - "SelectContent"
Cohesion: 0.07
Nodes (49): GdprAdminPage(), metadata, Page(), AcceptanceTestPage(), Company, Driver, Vehicle, glassCard (+41 more)

### Community 19 - "marketing-content.ts"
Cohesion: 0.10
Nodes (42): dynamicParams, generateMetadata(), Props, SolutionsPage(), generateMetadata(), getPage(), isResource(), MarketingResource() (+34 more)

### Community 20 - "api"
Cohesion: 0.08
Nodes (39): DeletionStatusPage(), AccountDeletionsPage(), formatDate(), Request, AdminAccountPage(), kinds, Company, CompanySettingsPage() (+31 more)

### Community 21 - "api-client.ts"
Cohesion: 0.07
Nodes (41): DriverLoginPage(), DriverNotificationsPage(), glassCard, Notification, requestNotificationPermission(), showBrowserNotification(), DriverProfileRoute(), DriverTestPage() (+33 more)

### Community 22 - "BackgroundGeolocation"
Cohesion: 0.07
Nodes (10): Capacitor, CoreLocation, CryptoKit, Foundation, BackgroundGeolocation, formatLocation(), Watcher, TripPointJournal (+2 more)

### Community 23 - "settlement-extraction/route.ts"
Cohesion: 0.09
Nodes (41): AllowedType, extraction, group, outputSchema, POST(), proposal, readBounded(), response() (+33 more)

### Community 24 - "dependencies"
Cohesion: 0.04
Nodes (43): dependencies, expo, expo-application, expo-constants, expo-crypto, expo-file-system, expo-haptics, expo-linking (+35 more)

### Community 25 - "sidebar.tsx"
Cohesion: 0.06
Nodes (32): @radix-ui/react-separator, @radix-ui/react-tooltip, Separator, Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup (+24 more)

### Community 26 - "20261026_invoice_checkout.sql"
Cohesion: 0.08
Nodes (22): invoice_activation_begin, invoice_activation_paid, invoice_checkout_active, invoice_company_begin, invoice_payment_guard, invoice_receipt_immutable, invoice_service_guard, "schema".invoice_checkout_receipts (+14 more)

### Community 27 - "driverApi"
Cohesion: 0.09
Nodes (30): driverApi, Context, ShiftProvider(), useShiftState(), submit(), start(), clearForm(), commit() (+22 more)

### Community 28 - "approval-requests/page.tsx"
Cohesion: 0.10
Nodes (28): ApprovalRequest, ApprovalRequestsPage(), DriverRegistrationRequest, DriverRequestCard(), EmptyState(), GeneralRequestCard(), ChironSettingsPage(), connectionButton() (+20 more)

### Community 29 - "driver-app/package.json"
Cohesion: 0.06
Nodes (32): eslint, react, react-dom, @types/react, typescript, zod, main, name (+24 more)

### Community 30 - "PlatformLanding.tsx"
Cohesion: 0.11
Nodes (22): metadata, generateMetadata(), LocalizedHome(), Props, HomePage(), metadata, Cinema(), cinematicCopy (+14 more)

### Community 31 - "cbe-public-search.ts"
Cohesion: 0.13
Nodes (30): errors, POST, query, headers, input, POST, unavailable(), Database (+22 more)

### Community 32 - "BackgroundGeolocationService.java"
Cohesion: 0.09
Nodes (4): BackgroundGeolocationService, LocalBinder, LocationCallback, Watcher

### Community 33 - "scripts"
Cohesion: 0.06
Nodes (31): devDependencies, eslint, eslint-config-next, @eslint/eslintrc, eslint-plugin-react-hooks, fake-indexeddb, tailwindcss, @tailwindcss/postcss (+23 more)

### Community 34 - "mobile-location.ts"
Cohesion: 0.11
Nodes (23): GeolocationPoint, messages, useGeolocation(), UseGeolocationOptions, LocationPoint, useSmartGeolocation(), clearNativeTripPoints(), createNativeLocationWatch() (+15 more)

### Community 35 - "AddressField.tsx"
Cohesion: 0.14
Nodes (23): AddressField(), search(), Failure, messages, PickupLocation(), locate(), useRoadReports(), submit() (+15 more)

### Community 36 - "import-cbe-open-data.py"
Cohesion: 0.14
Nodes (10): build(), check(), fingerprint(), git(), selected_paths(), address(), build_database(), main() (+2 more)

### Community 37 - "session.tsx"
Cohesion: 0.12
Nodes (22): App(), logout(), createActionGate(), apiConnectionKey(), clearReceiptCache(), directory(), shareAccountExport(), shareShiftReport() (+14 more)

### Community 38 - "use-toast.ts"
Cohesion: 0.12
Nodes (25): @radix-ui/react-toast, Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle (+17 more)

### Community 39 - "driver/taximeter/page.tsx"
Cohesion: 0.13
Nodes (26): BottomSheetModal(), buildGoogleMapsUrl(), buildWazeUrl(), calculateActualDistance(), calculateDistance(), DriverActionButton(), GlassCard(), LocationPoint (+18 more)

### Community 40 - "app/layout.tsx"
Cohesion: 0.10
Nodes (21): next-themes, DriverLayout(), dynamic, metadata, RootLayout(), viewport, attemptSilentRefresh(), AuthProvider() (+13 more)

### Community 41 - "vervoerbewijs.ts"
Cohesion: 0.13
Nodes (23): dynamic, GET(), headers, runtime, chironColor(), chironLabel(), fmtDateTime(), fmtGps() (+15 more)

### Community 42 - "mobile/package.json"
Cohesion: 0.07
Nodes (26): dependencies, @capacitor/android, @capacitor-community/background-geolocation, @capacitor/core, @capacitor/ios, @capacitor/local-notifications, devDependencies, @capacitor/cli (+18 more)

### Community 43 - "DriverShifts.tsx"
Cohesion: 0.15
Nodes (20): ShiftPage(), DocumentQr(), DriverShifts(), downloadPdf(), statuses, shiftCopy, km, ShiftActivity (+12 more)

### Community 44 - "20261018_company_lifecycle.sql"
Cohesion: 0.13
Nodes (14): companies_archive_name, company_lifecycle_events_company, drivers_company_archive, jd_company_driver_guard, jd_company_preserve_history, jd_company_trip_start_guard, jd_company_vehicle_guard, "schema".company_lifecycle_events (+6 more)

### Community 45 - "20261018_subscription_billing.sql"
Cohesion: 0.18
Nodes (20): "schema".security_claim_subscription_mail(), "schema".security_issue_subscription_document(), "schema".security_prepare_subscription_credit(), "schema".security_save_subscription_settings(), "schema".security_subscription_document_balance(), "schema".security_subscription_immutable(), "schema".security_subscription_tick(), "schema".security_void_subscription_preparation() (+12 more)

### Community 46 - "jouww-cutover.mjs"
Cohesion: 0.20
Nodes (23): agreement(), app(), command(), compose(), docker(), edge(), https(), json() (+15 more)

### Community 47 - "CompanyRegistration.tsx"
Cohesion: 0.14
Nodes (21): ApiError, CompanyRegistrationReceipt, createDriverApi(), downloadPdf(), loadProfile(), ownerRead(), profile(), request() (+13 more)

### Community 48 - "DriverRegisterForm.tsx"
Cohesion: 0.11
Nodes (23): DriverRegisterForm(), DriverRegisterFormProps, FormField(), ProgressHeader(), Step1Data, step1Schema, Step2Data, step2Schema (+15 more)

### Community 49 - "20261019_shift_activity.sql"
Cohesion: 0.12
Nodes (12): guard_shift_work, immutable_shift_activity, link_trip_shift, "schema".driver_shift_activity, "schema".security_driver_shifts(), "schema".security_guard_shift_work(), "schema".security_record_trip_shift(), "schema".security_shift_declaration_activity() (+4 more)

### Community 50 - "DirectoryToolbar.tsx"
Cohesion: 0.14
Nodes (17): cmdk, @radix-ui/react-popover, directoryCopy, CompanyOption, CompanyPicker(), DirectoryKind, DirectoryResult, Command (+9 more)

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

### Community 55 - "approval-mail-scheduler.ts"
Cohesion: 0.15
Nodes (18): POST(), result(), sites, register(), accountDeletionPage, approvalPath(), approvalReturnPath(), ApprovalTab (+10 more)

### Community 56 - "form.tsx"
Cohesion: 0.11
Nodes (19): @radix-ui/react-label, @radix-ui/react-slot, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage (+11 more)

### Community 57 - "public-contact.ts"
Cohesion: 0.16
Nodes (15): metadata, Page(), metadata, Page(), ContactPanel(), Locale, PublicInfo(), translations (+7 more)

### Community 58 - "company-social.ts"
Cohesion: 0.17
Nodes (19): GET(), metadata, RegistrationPage(), appleKeys, companySocialConfig(), companySocialFlowCookie, companySocialIdentity, companySocialProofCookie (+11 more)

### Community 59 - "RegisterForm.tsx"
Cohesion: 0.16
Nodes (18): CredentialsFormData, credentialsSchema, RegisterForm(), RegisterFormProps, VerificationFormData, verificationSchema, EmailFormData, emailSchema (+10 more)

### Community 60 - "engine.ts"
Cohesion: 0.21
Nodes (17): gsap, three, mountCinema(), render(), resize(), optimize(), Pose, poses (+9 more)

### Community 61 - "renderer.ts"
Cohesion: 0.13
Nodes (19): Draft, editableTemplateIds, emailBrand, EmailDesignId, EmailEdits, emailLanguages, emailMessageHtml(), escapeEmail() (+11 more)

### Community 62 - "samples.ts"
Cohesion: 0.17
Nodes (16): contractInvitation(), copy, verificationDesign(), VerificationPurpose, contractDesign(), ContractEmailData, copy, SignatureEvidence (+8 more)

### Community 64 - "CompanyLoginForm.tsx"
Cohesion: 0.16
Nodes (16): close(), @hookform/resolvers, react-hook-form, CompanyLoginForm(), CompanyLoginFormData, CompanyLoginFormProps, companyLoginSchema, GoogleLoginButton() (+8 more)

### Community 65 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 66 - "municipal-test-documents.ts"
Cohesion: 0.25
Nodes (15): generateAcceptanceReportPdf(), ensure(), event(), header(), heading(), line(), page(), AcceptanceReportData (+7 more)

### Community 68 - "schema.ts"
Cohesion: 0.14
Nodes (12): chironPortals, companyRegistrationSchema, normalizeCompanyDriverPhone(), optional, password, phone, RegistrationField, registrationFields (+4 more)

### Community 69 - "SiteAIAgent"
Cohesion: 0.19
Nodes (18): apiFetch(), buildApiUrl(), detectChangeIntent(), detectSearchIntent(), formatEntityInfo(), generateId(), SiteAIAgent(), addAssistantMessage() (+10 more)

### Community 70 - "activity-state.tsx"
Cohesion: 0.17
Nodes (14): Period, periodDates(), validDay(), validRange(), ActivityProvider(), Context, useStateValue(), apply() (+6 more)

### Community 71 - ""schema".security_operations_centre"
Cohesion: 0.16
Nodes (5): invoice_test_classification, "schema".security_driver_billing_notice(), "schema".security_invoice_test_classification(), "schema".security_live_statistics(), "schema".security_operations_centre()

### Community 72 - "20261016_native_push.sql"
Cohesion: 0.19
Nodes (9): native_message_push, native_notification_push, native_push_pending, "schema".native_push_devices, "schema".native_push_jobs, "schema".security_claim_native_push(), "schema".security_enqueue_native_push(), "schema".security_push_device() (+1 more)

### Community 73 - "LegalDocument.tsx"
Cohesion: 0.24
Nodes (12): Page(), Props, metadata, PrivacyPolicyPage(), LegalDocument(), legacyEnglishPrivacy, LegalLocale, legalLocales (+4 more)

### Community 74 - "CookieBanner.tsx"
Cohesion: 0.20
Nodes (13): PrivacyCenter(), CookieBanner(), CookieCategory, DEFAULT_CATEGORIES, T, CookiePreferencesButton(), COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION (+5 more)

### Community 75 - "AdminCompanyRegistration.tsx"
Cohesion: 0.14
Nodes (14): AdminCompanyRegistration(), changeOpen(), clearLookup(), submit(), CbeCompany, cbeStatus, companyFields, driverFields (+6 more)

### Community 76 - "trip-journal.ts"
Cohesion: 0.23
Nodes (14): browserJournals, createTripJournal(), complete(), encryptRecord(), list(), ownerKey(), remove(), save() (+6 more)

### Community 78 - "jspdf"
Cohesion: 0.21
Nodes (9): jspdf, configurePdfFonts(), accountExportPdf(), exportCopy, ExportLocale, Row, drawPdfQr(), renderTariffSheet() (+1 more)

### Community 79 - "receipt/page.tsx"
Cohesion: 0.25
Nodes (13): ReceiptPage(), ReceiptWorkspace(), ExperienceFrame(), ExperienceGauge(), experienceWords, HomeInstruments(), ReceiptPrinter(), ReferenceMeter() (+5 more)

### Community 80 - "RouteMap.tsx"
Cohesion: 0.19
Nodes (14): RouteCoords, TripData, encodePolyline(), getLabel(), RouteMap(), RouteMapProps, staticMapUrl(), Coordinate (+6 more)

### Community 81 - "Override"
Cohesion: 0.19
Nodes (3): OnSuccessListener<Location>, ServiceConnection, ServiceReceiver

### Community 82 - "20261019_driver_shifts.sql"
Cohesion: 0.25
Nodes (11): driver_shifts_history, driver_shifts_one_driver, driver_shifts_one_vehicle, immutable_shift_event, preserve_driver_shift, "schema".driver_shift_events, "schema".driver_shifts, "schema".security_driver_shifts() (+3 more)

### Community 83 - "carousel.tsx"
Cohesion: 0.17
Nodes (14): embla-carousel-react, Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext (+6 more)

### Community 84 - "apply-release.mjs"
Cohesion: 0.21
Nodes (10): files, names, values, main(), identifier(), writePrivate(), auditSql(), constraints() (+2 more)

### Community 85 - "convert-database.mjs"
Cohesion: 0.27
Nodes (12): convertExport(), EXCLUDED, integer(), JsonNumber, literal(), main(), parseLossless(), parseSchema() (+4 more)

### Community 86 - "next_api/drivers/route.ts"
Cohesion: 0.25
Nodes (10): driverInput, POST, registration, POST, driverFieldsSchema, driverValidationError(), mutateDriverAccount(), optionalText (+2 more)

### Community 87 - "next_api/contracts/route.ts"
Cohesion: 0.39
Nodes (13): PUT, DELETE, document(), failed(), GET, positiveId(), POST, PUT (+5 more)

### Community 88 - "settings-model.ts"
Cohesion: 0.17
Nodes (13): isEditableTemplate(), templateIds, emailEdits(), emailDesignVersion, EmailSettings, EmailSettingsData, emailSettingsDataSchema, invoiceEdit (+5 more)

### Community 89 - "LoginPageClient.tsx"
Cohesion: 0.19
Nodes (12): dynamic, LoginPage(), LoginForm(), LoginPageClient(), LoginPageContent(), ModeEnum, LOGIN, REGISTER (+4 more)

### Community 90 - "push-worker.mjs"
Cohesion: 0.23
Nodes (10): copy, decryptPushToken(), fcmAccessToken(), fcmPayload(), sendFcm(), serviceAccount(), account, jwt() (+2 more)

### Community 91 - "20261012_accounts_messages.sql"
Cohesion: 0.24
Nodes (4): "schema".security_change_account(), "schema".security_driver_messages(), "schema".security_save_company_account(), "schema".security_write_message()

### Community 92 - "public-driver-settlement-pdf.ts"
Cohesion: 0.21
Nodes (6): calculatorText(), calculateSettlement(), cents(), downloadSettlement(), SettlementForm, settlementPlatforms

### Community 93 - "20261203_driver_settlement_studio.sql"
Cohesion: 0.20
Nodes (4): driver_settlement_company_date, "schema".driver_settlement_command(), "schema".driver_settlement_versions, "schema".security_reserve_mail()

### Community 94 - "chart.tsx"
Cohesion: 0.24
Nodes (11): recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent (+3 more)

### Community 95 - "DriverFleetShift.tsx"
Cohesion: 0.29
Nodes (9): copy, DriverFleetShift(), registerFleetSharingStopper(), distanceMetres(), FleetLocationRow, FleetPoint, FleetWorkStatus, isPublishableFleetPoint() (+1 more)

### Community 97 - "AppExperiencePanel"
Cohesion: 0.24
Nodes (7): sameWelcomeContent(), WELCOME_LANGUAGES, AppExperiencePage(), metadata, AppExperiencePanel(), publish(), prepareWelcomeImage()

### Community 98 - ""schema".security_fleet_locations"
Cohesion: 0.29
Nodes (5): idx_driver_fleet_locations_company, "schema".driver_fleet_locations, "schema".security_driver_fleet_location(), "schema".security_fleet_locations(), "schema".security_update_driver_fleet_location()

### Community 99 - "shifts/route.ts"
Cohesion: 0.24
Nodes (9): airportPosition, command, coordinates, driverClient(), GET, POST, failure(), GET (+1 more)

### Community 100 - "pdf-generator.ts"
Cohesion: 0.22
Nodes (9): ChironTestMessage, structuredPaymentReference(), AcceptanceTestReport, CompanyInfo, CompanyInvoiceData, DriverInfo, TestResult, TripInvoiceData (+1 more)

### Community 101 - ""schema".company_registrations"
Cohesion: 0.27
Nodes (4): company_registrations_status_time, "schema".company_registrations, "schema".security_review_company_registration(), "schema".security_submit_company_registration()

### Community 102 - "HomepageAdSlotSection.tsx"
Cohesion: 0.31
Nodes (7): dompurify, FloatingCard(), FloatingCardProps, DefaultPromoBlock(), HomepageAdSlot, HomepageAdSlotSection(), sanitizeHtml()

### Community 103 - "class-variance-authority"
Cohesion: 0.29
Nodes (8): class-variance-authority, @radix-ui/react-toggle, @radix-ui/react-toggle-group, ToggleGroup, ToggleGroupContext, ToggleGroupItem, Toggle, toggleVariants

### Community 104 - "sheet.tsx"
Cohesion: 0.24
Nodes (9): @radix-ui/react-dialog, SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle (+1 more)

### Community 105 - "EmailTemplatesPanel.tsx"
Cohesion: 0.24
Nodes (5): EmailTemplatesPage(), EmailTemplatesPanel(), languageLabels, Preview, Template

### Community 106 - "FaqPage.tsx"
Cohesion: 0.27
Nodes (8): Page(), FaqAccordionItem(), FaqCategory, faqDataAr, faqDataFr, faqDataNl, FaqItem, FaqPage()

### Community 107 - "chat/route.ts"
Cohesion: 0.42
Nodes (9): getSafeActionType(), getStatusColor(), getStatusLabel(), handleExecuteAction(), handleProposeAction(), handleRejectAction(), POST, sanitizeChanges() (+1 more)

### Community 108 - "DriverGuideSection.tsx"
Cohesion: 0.27
Nodes (9): DriverGuideSection(), getDesc(), getSteps(), getTitle(), GuideLanguage, GuideStep, guideSteps, langLabels (+1 more)

### Community 109 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 110 - "configure-stripe.mjs"
Cohesion: 0.31
Nodes (7): checkedStripeSetup(), enabledStripeEvents, encoded(), main(), stripeApiVersion, stripeRuntimeFiles(), stripeRuntimeKeys

### Community 111 - "recover-db-log.mjs"
Cohesion: 0.39
Nodes (7): assertOnlyLoggingChanged(), compose, digest(), docker(), planLogRecovery(), recoverDatabaseLog(), run()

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

### Community 116 - "drawer.tsx"
Cohesion: 0.25
Nodes (7): vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 117 - "email-templates/route.ts"
Cohesion: 0.50
Nodes (8): forbidden(), GET, invalid(), POST, PUT, serviceClient(), testRecipientAllowed(), readEmailSettings()

### Community 118 - "verify-private-owner.cjs"
Cohesion: 0.29
Nodes (5): assert, {createHmac}, fs, main(), otpAt()

### Community 119 - "20261028_receipt_email.sql"
Cohesion: 0.29
Nodes (3): "schema".receipt_email_settings, "schema".receipt_mail_requests, "schema".security_reserve_mail()

### Community 120 - "20261115_account_deletion.sql"
Cohesion: 0.36
Nodes (5): clear_account_deletion_notice, "schema".account_deletion_requests, "schema".security_clear_account_deletion_notice(), "schema".security_complete_account_deletion(), "schema".security_request_account_deletion()

### Community 121 - "ContractDocument.tsx"
Cohesion: 0.32
Nodes (5): dompurify, CONTRACT_DOCUMENT_CSS, CONTRACT_TEMPLATE_HTML_FR, CONTRACT_TEMPLATE_HTML_NL, ContractData

### Community 122 - "activity/route.ts"
Cohesion: 0.54
Nodes (6): GET, activityColumns, activityFilters(), brusselsDay(), civilDate(), summarizeActivity()

### Community 123 - "[...path]/route.ts"
Cohesion: 0.25
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 124 - "driverShiftPdf"
Cohesion: 0.46
Nodes (7): driverShiftPdf(), ensure(), page(), pairs(), paragraph(), section(), table()

### Community 125 - "makeStudioPdf"
Cohesion: 0.64
Nodes (8): makeStudioPdf(), begin(), finish(), heading(), line(), rect(), room(), text()

### Community 126 - "configure-mail.mjs"
Cohesion: 0.48
Nodes (6): checkedBrevoSetup(), mailRuntimeFiles(), mailRuntimeKeys, main(), readBrevoSetupResponse(), readMailRuntimeEnv()

### Community 127 - "ref_node_path"
Cohesion: 0.33
Nodes (3): dir, aad, openPushCredential()

### Community 128 - "driver-app/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, allowImportingTsExtensions, strict, exclude, extends, expo/tsconfig.base

### Community 129 - "LiveMap.tsx"
Cohesion: 0.33
Nodes (5): leaflet, LiveMap(), LiveMapPoint, Props, words

### Community 131 - "20261019_email_identity.sql"
Cohesion: 0.33
Nodes (3): "schema".security_attempt_email_code(), "schema".security_reset_email_password(), "schema".security_submit_verified_company_subscription()

### Community 132 - "20261109_chiron_realtime.sql"
Cohesion: 0.38
Nodes (3): record_trip_shift, trips_company_realtime_platform_ref_idx, trips_driver_realtime_active_idx

### Community 133 - "20261115_contact_approval_alerts.sql"
Cohesion: 0.33
Nodes (4): approval_mail, approval_mail_ready, "schema".approval_mail_outbox, "schema".security_reserve_mail()

### Community 134 - "definitions.d.ts"
Cohesion: 0.29
Nodes (3): BackgroundGeolocationPlugin, CallbackError, WatcherOptions

### Community 135 - "database-readiness.mjs"
Cohesion: 0.29
Nodes (5): base, checks, headers, now, required

### Community 136 - "ManagementShell.tsx"
Cohesion: 0.43
Nodes (4): AdminLayout(), managementMenu, ManagementShell(), approvalPage

### Community 137 - "activate-chiron-production.sh"
Cohesion: 0.33
Nodes (4): CHIRON_ACTIVATION_PROOF, CHIRON_ACTIVATION_REVISION, activate-chiron-production.sh script, VERIFIED_BACKUP_TAG

### Community 138 - "publish-customer-runtime.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, publish-customer-runtime.sh script, VERIFIED_BACKUP_TAG

### Community 139 - "update-customer-ui.sh"
Cohesion: 0.33
Nodes (4): CUSTOMER_IMAGE, CUSTOMER_REVISION, update-customer-ui.sh script, VERIFIED_BACKUP_TAG

### Community 143 - ""schema".road_reports"
Cohesion: 0.60
Nodes (4): road_reports_expiry_idx, road_reports_reporter_idx, "schema".road_report_votes, "schema".road_reports

### Community 145 - "admin-enrollment.mjs"
Cohesion: 0.60
Nodes (3): createEnrollmentHandler(), escapeHtml(), totp()

### Community 146 - "run"
Cohesion: 0.40
Nodes (5): check(), open(), run(), submit(), ownerKey()

### Community 151 - "20261104_company_tariffs.sql"
Cohesion: 0.70
Nodes (4): company_tariff_documents_history_idx, issued_tariff_document_immutable, "schema".company_tariff_documents, "schema".reject_tariff_document_mutation()

### Community 152 - "20261114_email_templates.sql"
Cohesion: 0.50
Nodes (3): "schema".email_template_audit, "schema".email_template_settings, "schema".security_reserve_mail()

### Community 154 - "migrate-secrets.mjs"
Cohesion: 0.40
Nodes (4): jose, apply, headers, url

### Community 155 - "ModeEnum"
Cohesion: 0.40
Nodes (5): ModeEnum, DRIVER_REGISTER, LOGIN, REGISTER, RESET

### Community 156 - "container-scroll-animation.tsx"
Cohesion: 0.50
Nodes (4): ContainerScroll(), ContainerScrollProps, Header(), HeaderProps

### Community 157 - "prepare-customer-runtime.sh"
Cohesion: 0.50
Nodes (3): CUSTOMER_IMAGE, CUSTOMER_REVISION, prepare-customer-runtime.sh script

### Community 160 - "scroll-area.tsx"
Cohesion: 0.67
Nodes (3): @radix-ui/react-scroll-area, ScrollArea, ScrollBar

### Community 161 - "AirportNotices"
Cohesion: 0.83
Nodes (4): AirportNotices(), publish(), refresh(), update()

### Community 162 - "company-portal/drivers/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 163 - "company-portal/vehicles/route.ts"
Cohesion: 0.50
Nodes (3): DELETE, POST, PUT

### Community 164 - "location/route.ts"
Cohesion: 0.83
Nodes (3): actorId(), GET, POST

### Community 165 - "invoices/send/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 166 - "view/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

### Community 167 - "websocket/route.ts"
Cohesion: 0.50
Nodes (3): GET, POST, unavailable

## Knowledge Gaps
- **902 isolated node(s):** `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG`, `CHIRON_ACTIVATION_PROOF`, `backup-foundation.sh script` (+897 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1308 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **70 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `generateAdminUserToken()` connect `createErrorResponse` to `lib/auth.ts`, `operationFailure`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **What connects `activate-chiron-production.sh script`, `CHIRON_ACTIVATION_REVISION`, `VERIFIED_BACKUP_TAG` to the rest of the system?**
  _902 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `createErrorResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.06822153515257427 - nodes in this community are weakly interconnected._
- **Why does `sendTransactionalMail()` connect `createPostgrestClient` to `createErrorResponse`, `email-templates/route.ts`, `settings-model.ts`, `renderer.ts`?**
  _High betweenness centrality (0.000) - this node is a cross-community bridge._
- **Should `Input` be split into smaller, more focused modules?**
  _Cohesion score 0.06517295597484277 - nodes in this community are weakly interconnected._
- **Should `createPostgrestClient` be split into smaller, more focused modules?**
  _Cohesion score 0.03413359464314878 - nodes in this community are weakly interconnected._
- **Should `ref_react` be split into smaller, more focused modules?**
  _Cohesion score 0.05165289256198347 - nodes in this community are weakly interconnected._
## Extraction diagnostics and limits

- Raw extraction has 194 unresolved internal-endpoint edges and 23 self-loop edges; inspect health.json.
- The simple analysis graph can collapse 326 parallel relations. graph.json preserves the original exported links.
- Source declarations in excluded baseline SQL dumps are not indexed; dynamic HTTP/RPC relationships may be absent. Do not infer nonexistence from a missing edge.
- The exported map has no dangling endpoints; Graphify may create reference nodes, which do not establish a verified definition or runtime call.
