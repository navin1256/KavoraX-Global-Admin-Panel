# KavoraX Global Admin Panel — Codebase Audit & Status Report

**Date of Audit:** 2026-11-04  
**Auditor Role:** Senior Code Auditor  
**Scope:** Internal Administration Console (`KavoraX-Global-Admin-Panel`)  
**Audit Mode:** Read-Only Verification  

---

## 1. Executive Summary

The KavoraX Global Admin Panel is an internal administrative interface built on Nuxt 4 (compatibility mode 2025-07-15) and Vue 3.5. It interfaces with two backend layers: an external Spring Boot 3.4.1 service on port 8080 for authentication, dashboard metrics, demo leads, and contact inquiries, alongside a local Nuxt Nitro server engine managing JSON persistence for products, solutions, industries, pricing, website content, and media assets. Inbound lead intake, CSV exports, authentication session cookies, and CRUD operations for marketing catalogs are implemented and functioning. However, administrative user/role management, lead status mutations, multi-language CMS localization, booking calendar workflows, and system settings persistence remain unstarted or partially implemented with static markup.

**Overall Project Completion:** **43%** (19 Done, 22 Partial, 29 Not Started, 0 Unclear out of 70 audited items).

---

## 2. Project Snapshot

| Property | Value / Evidence |
| :--- | :--- |
| **Framework & Engine** | Nuxt 4.6.1 (`package.json:L18`), Nitro 2.13.4, Vue 3.5.44 (`package.json:L23`), Vite 8.3.4 |
| **Language & Type Checking** | TypeScript 5.8.0 (`package.json:L30`), strict mode enabled (`nuxt.config.ts:L68`) |
| **UI & Styling** | Tailwind CSS 3.4 (`@nuxtjs/tailwindcss: ^6.14.0`), Radix Vue 1.9.17, Lucide Vue Next 1.0.0 |
| **Fonts & Typography** | Fraunces (Headings H1–H6), Inter (Body, UI, Tables, Buttons), JetBrains Mono (Code) (`nuxt.config.ts:L55`, `tailwind.config.ts:L88-100`) |
| **Design Palette** | Canvas `#070D10`, Cards `#0C131D`, Border `#1B2735`, Accent `#10B981` (`tailwind.config.ts:L64-79`) |
| **Package Manager** | pnpm with `pnpm-lock.yaml` and `pnpm-workspace.yaml` |
| **External Backend Target** | Spring Boot 3.4.1 via `runtimeConfig.public.apiBaseUrl` defaulting to `http://localhost:8080/api` (`nuxt.config.ts:L63`, `.env:L4`) |
| **Local Backend Target** | Nuxt Nitro Server Routes (`server/api/*.ts`) backed by JSON files (`server/data/*.json`) and `server/utils/storage.ts` |
| **CI/CD Pipelines** | None (`.github`, `.gitlab-ci.yml`, `Jenkinsfile` are absent) |
| **Git Repository History** | 5 commits on `origin/main` (`85355f5` on 2026-10-16 to `4b5083c` on 2026-10-30); single committer in git history (`Astha Sarkate <asthasarkate4@gmail.com>`). Working tree currently holds 65 staged modifications representing the full-stack upgrade |
| **Test Suites** | 18/18 passing unit tests across 5 files (`tests/unit/*.test.mjs`); 7/7 live backend integration test cases (`tests/integration/live-backend.test.mjs`) |
| **Production Build Status** | `nuxt build` successfully completes in ~1m 17s producing a 3.56 MB server bundle |

---

## 3. Detailed Audit Tables by Area

### A. Authentication and Access Control

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Login / Logout | **Done** | `app/pages/login.vue:L74-175, L264-292`<br>`app/composables/useAuth.ts:L34-90`<br>`app/components/admin/layout/AdminHeader.vue:L46-52` | Communicates with Spring Boot `POST /api/v1/auth/login`. Clears state, deletes session cookies, and redirects to `/login` upon logout. |
| Session / JWT Handling | **Done** | `app/composables/useAuth.ts:L9-24, L55-58`<br>`app/composables/useApiClient.ts:L16-18` | Stores token in `kavorax_admin_token` cookie (maxAge 24h, `SameSite=lax`) and SSR `useState`. Injects `Authorization: Bearer <token>` in API calls. |
| Password Reset | **Partial** | `app/pages/login.vue:L111-118, L294-300` | "Forgot password?" triggers an informational notification advising SSO/IT helpdesk contact. No reset endpoint or email flow exists. |
| Two-Factor Authentication (2FA) | **Not Started** | `app/pages/admin/settings.vue:L222-225` | A static visual badge label "Active" is displayed under Settings, but no 2FA/TOTP logic, QR enrollment, or challenge verification exists. |
| Role-Based Access (owner, admin, editor, developer) | **Partial** | `app/types/api.ts:L24`<br>`app/middleware/auth.global.ts:L4-36` | `AdminUserDto` defines `role: string`, but the application treats all authenticated users identically. No role differentiation exists. |
| Route Guards | **Done** | `app/middleware/auth.global.ts:L11-20, L22-26, L28-35` | Global Nuxt middleware blocks unauthenticated requests to `/admin/**` with redirect query preservation, and reroutes authenticated users away from `/login`. |
| Permission Checks per Screen / Action | **Not Started** | `app/pages/admin/**/*.vue`<br>`app/components/admin/**/*.vue` | No component, route, or button evaluates user permissions before executing edit, delete, or export operations. |
| Account Lockout | **Not Started** | `app/pages/login.vue:L264-292` | Client displays error strings from the API, but lacks failed-attempt tracking, countdown timers, or lockout feedback. |
| Session Timeout | **Partial** | `app/composables/useApiClient.ts:L27-36`<br>`app/pages/login.vue:L231-237` | Intercepts HTTP 401 errors and routes to `/login?sessionExpired=true`. No idle inactivity timer or automatic token refresh mechanism. |

---

### B. User and Team Management

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Create / Edit / Disable Admin Users | **Not Started** | `app/pages/admin/`<br>`server/api/` | No user administration views, modal dialogs, or API endpoints exist in the project. |
| Assign Roles | **Not Started** | `app/pages/admin/` | No interface exists to view or modify roles for team members. |
| Access Review | **Not Started** | `app/pages/admin/` | No user listing or periodic access review functionality exists. |
| Audit / Activity Log | **Partial** | `app/components/admin/dashboard/RecentActivity.vue:L1-107`<br>`server/api/activity.ts:L1-30`<br>`server/data/activity.json:L1-47` | Dashboard displays 5 activity items fetched from `/api/activity` reading `activity.json`. However, no real user audit logging occurs on actual mutations. |

---

### C. Lead Management

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Lead List | **Done** | `app/pages/admin/leads/index.vue:L213-296`<br>`app/composables/useDemoLeadsApi.ts:L1-40` | Sourced from Spring Boot `GET /api/v1/admin/demo-leads` with response pagination headers. |
| Filters / Search | **Done** | `app/pages/admin/leads/index.vue:L142-183, L375-398` | Client-side keyword search across name, company, email, requirements; dropdown filters for lead type and status. |
| Lead Detail (source, UTM, interest, language/market) | **Partial** | `app/components/admin/leads/LeadDetailDrawer.vue:L42-118`<br>`app/types/api.ts:L31-43` | Drawer displays contact info, appointment date, time slot, requirements, and message. UTM parameters, source attribution, and market/language are absent. |
| Status / Stage Changes (new, qualified, demo held, pre-sale, customer) | **Partial** | `app/components/admin/leads/LeadDetailDrawer.vue:L22-26`<br>`server/api/crm.ts:L43-49` | Shows static backend status badge (`PENDING`, `COMPLETED`, `CANCELLED`). No UI controls exist to change stages or advance leads through a sales pipeline. |
| Owner Assignment | **Not Started** | `app/components/admin/leads/LeadDetailDrawer.vue`<br>`app/types/api.ts:L31-43` | No sales representative or account executive assignment controls exist. |
| Notes | **Not Started** | `app/components/admin/leads/LeadDetailDrawer.vue` | Displays prospect's submitted requirements/message, but lacks an internal team notes thread or logging mechanism. |
| Export | **Done** | `app/pages/admin/leads/index.vue:L431-459` | Client-side CSV export generates and downloads a `.csv` file with lead attributes. |
| Duplicate Handling | **Not Started** | `app/pages/admin/leads/index.vue`<br>`app/composables/useDemoLeadsApi.ts` | No deduplication detection, matching flags, or record merging exists. |
| CRM Sync Status / Retry View | **Partial** | `server/api/crm.ts:L1-79`<br>`app/composables/useCrmApi.ts:L1-24` | A Nitro route and composable exist for CRM metadata, but neither is integrated into the leads UI or connected to a webhook retry pipeline. |

---

### D. Demo / Experience Center Booking Management

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Bookings List / Calendar | **Partial** | `app/pages/admin/leads/index.vue:L107-116, L221, L261-266`<br>`app/components/admin/leads/LeadDetailDrawer.vue:L70-85` | Bookings appear in the leads table filtered by `type: DEMO_BOOKING` with scheduled date/time slot. No calendar or agenda view exists. |
| Online vs Visit Type | **Not Started** | `app/types/api.ts:L31-43`<br>`app/components/admin/leads/LeadDetailDrawer.vue` | No differentiation exists between virtual calls and physical Experience Center site visits. |
| Confirm / Reschedule / Cancel | **Not Started** | `app/components/admin/leads/LeadDetailDrawer.vue:L121-136` | Drawer only provides a `mailto:` compose shortcut and Close button; no appointment mutation controls exist. |
| Availability and Slot Settings | **Not Started** | `app/pages/admin/settings.vue` | No configuration exists for booking availability, working hours, or time slot capacity. |
| Reminders Status | **Not Started** | `app/components/admin/leads/LeadDetailDrawer.vue` | No automated email/SMS reminder status or dispatch tracking exists. |

---

### E. Content Management (CMS)

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Pages | **Done** | `app/pages/admin/content.vue:L27-84, L86-191`<br>`server/api/content.ts:L1-85`<br>`server/data/content.json:L1-133` | Manages 7 website page sections (Home, About, Products, Solutions, Pricing, Contact, Demo) with modal editing of headlines, sublines, and CTAs. |
| Solutions | **Done** | `app/pages/admin/solutions/index.vue:L1-438`<br>`server/api/solutions.ts:L1-140`<br>`server/data/solutions.json:L1-82` | Full CRUD interface (Add, Edit, Delete modals, sector filters, CSV export) managing enterprise solutions. |
| Industries | **Done** | `app/pages/admin/industries/index.vue:L1-375`<br>`server/api/industries.ts:L1-141`<br>`server/data/industries.json:L1-82` | Full CRUD interface (Add, Edit, Delete modals, search, CSV export) managing industry playbooks. |
| Resources / Insights | **Not Started** | `app/pages/admin/` | No resources, articles, case studies, or whitepaper management screens or schemas exist. |
| Careers | **Not Started** | `app/pages/admin/` | No job openings, application tracking, or careers content management exists. |
| SEO Fields (title / description / OG) | **Partial** | `app/pages/admin/content.vue:L151-171`<br>`server/data/content.json` | Page Meta Title and Meta Description are editable per page. Open Graph (`og:*`) tags and social preview cards are absent. |
| Media Library | **Done** | `app/pages/admin/media.vue:L1-391`<br>`server/api/media.ts:L1-190`<br>`public/images/` | Grid and list views of uploaded assets, image preview, upload modal, copy public URL, and asset deletion. |
| Drafts / Publish Workflow | **Partial** | `app/pages/admin/content.vue:L39, L63-66`<br>`server/data/content.json` | Displays a static "Published" badge. No draft states, scheduled releases, review approvals, or rollbacks exist. |
| Multi-Language Content (EN, HI, TA, AR) | **Not Started** | `server/data/content.json`<br>`app/pages/admin/content.vue` | Content models only store single flat English strings. No locale switcher, translations dictionary, or RTL layout exists. |
| Preview | **Done** | `app/pages/admin/content.vue:L15-24` | Direct header action linking to public website instance (`http://localhost:3001`). |

---

### F. Pricing Management

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Per-Market Pricing (INR vs OMR) | **Not Started** | `server/data/pricing.json:L1-67`<br>`app/pages/admin/pricing.vue` | Tiers use flat strings (`price: "Custom Scope"`). No country, market, or multi-currency logic exists. |
| Plans | **Done** | `app/pages/admin/pricing.vue:L26-92`<br>`server/api/pricing.ts:L1-149`<br>`server/data/pricing.json:L1-67` | 3 enterprise tiers configured with Add, Edit, Delete modals and Nitro JSON persistence. |
| Module Add-Ons | **Not Started** | `app/pages/admin/pricing.vue`<br>`server/data/pricing.json` | No data model or UI exists for modular add-ons or per-seat licensing. |
| Tax Note | **Not Started** | `app/pages/admin/pricing.vue` | No tax notices (GST/VAT) are configured or rendered. |
| Buttons | **Partial** | `app/pages/admin/pricing.vue:L73-89`<br>`app/pages/admin/content.vue:L133-149` | Admin buttons exist to configure tiers; public CTA button copy is managed via Content CMS (`sec-pricing`), not per tier. |
| Currency Handling | **Not Started** | `app/pages/admin/settings.vue:L131-139` | Settings tab shows a static dropdown (USD, EUR, GBP, INR), but it is unreactive and unconnected to pricing tiers. |
| Market Switch Settings | **Not Started** | `app/pages/admin/settings.vue` | No controls exist to switch active regional markets. |

---

### G. Forms and Integrations Settings

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Form Configuration | **Not Started** | Entire codebase | Form fields, labels, and destinations are hardcoded; no dynamic form builder or configuration exists. |
| Spam Protection Settings | **Not Started** | Entire codebase | No settings exist for reCAPTCHA, Cloudflare Turnstile, honeypots, or rate limiting. |
| WhatsApp Number / Config | **Not Started** | Entire codebase | Zero references to WhatsApp integration exist in the codebase. |
| CRM Connection Settings (API / Webhooks) | **Not Started** | Entire codebase | No configuration UI exists for external CRM keys, endpoints, or webhooks. |
| Email / Notification Settings | **Partial** | `app/pages/admin/settings.vue:L72-87, L175-204` | Static inputs show contact emails and notification toggles, but lack `v-model` binding or persistence. `sales@kavorax.com` is absent. |
| Newsletter Subscribers | **Not Started** | Entire codebase | No newsletter subscriber list, management UI, or export exists. |

---

### H. Analytics and Reporting

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Dashboard Widgets | **Done** | `app/pages/admin/index.vue:L68-158`<br>`app/components/admin/dashboard/` | 4 summary metric cards, quick actions, recent activity stream, SVG trend chart, and system architecture card. |
| Funnel Metrics | **Partial** | `app/pages/admin/index.vue:L69-101`<br>`app/types/api.ts:L48-56` | Tracks `totalDemoLeads`, `totalDemoBookings`, `totalSessionRequests`, `pendingLeads`. Website visitors, pre-sales, and sign-ups are untracked. |
| Campaign / UTM Reports | **Not Started** | Entire codebase | No UTM campaign reports, channel breakdowns, or referral sources are tracked or displayed. |
| Real vs Mocked Numbers | **Partial** | `app/pages/admin/index.vue:L69-101`<br>`app/components/admin/shared/AdminMetricChart.vue:L137-150` | Stat card numbers are real from `GET /api/v1/admin/dashboard/stats`. However, SVG chart trend points (7D/30D/90D) and footer averages ("4.2 hrs", "99.4%") are hardcoded mocks. |

---

### I. Settings and System

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Site Settings | **Partial** | `app/pages/admin/settings.vue:L47-89` | Company Profile inputs exist, but are unreactive static HTML without API connection or persistence. |
| Domain / Market / Language Settings | **Partial** | `app/pages/admin/settings.vue:L91-111, L115-171` | Displays static URLs and regional dropdowns, but selections are not persisted to any store or backend. |
| Backup Status | **Not Started** | `app/pages/admin/settings.vue` | No backup trigger, schedule, or status view exists. |
| Logs / Monitoring Views | **Partial** | `app/pages/admin/index.vue:L123-157`<br>`app/pages/admin/settings.vue:L230-269` | Static cards show framework and database connectivity labels. No live log tailing or telemetry stream exists. |

---

### J. UI Quality

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| Design Consistency with Brand | **Partial** | `tailwind.config.ts:L64-79`<br>`app/assets/css/main.css:L1-140` | Uses enterprise dark SaaS palette (`#070D10`, `#0C131D`, `#10B981`) instead of the public site's neon `#08E888` / `#0A0A0A` glow style. Visuals are consistent across all admin pages. |
| Responsiveness | **Done** | `app/layouts/admin.vue:L1-72`<br>`app/components/admin/layout/AdminSidebar.vue:L1-160`<br>`app/components/admin/layout/AdminHeader.vue:L1-75` | Fixed viewport desktop layout (`h-dvh overflow-hidden`), mobile off-canvas drawer with backdrop, and proper horizontal scroll containment (`min-w-0`). |
| Loading / Empty / Error States | **Done** | `app/pages/admin/leads/index.vue:L47-63, L187-210`<br>`app/components/admin/shared/AdminEmptyState.vue:L1-43` | Spinners on async actions, reusable `AdminEmptyState.vue` with action slots, and error alert banners with retry buttons. |
| Form Validation | **Partial** | `app/pages/login.vue:L239-262`<br>`app/pages/admin/products/index.vue:L185-325` | `login.vue` has manual regex validation; modal forms rely on basic HTML5 `required` attributes. `vee-validate` and `zod` are installed but unused. |
| Accessibility | **Partial** | `app/components/admin/leads/LeadDetailDrawer.vue:L6-7`<br>`app/components/admin/layout/AdminBreadcrumbs.vue:L2` | Modals and drawers include `role="dialog"` and `aria-modal="true"`. Some icon-only table buttons lack screen-reader text (`sr-only`). |

---

### K. Code Quality

| Item | Status | Evidence (File Paths & Lines) | Notes |
| :--- | :---: | :--- | :--- |
| TypeScript Usage | **Partial** | `tsconfig.json`<br>`nuxt.config.ts:L67-69` | Strict mode enabled, but `nuxi typecheck` reports 40+ compilation errors (missing `@types/node`, non-existent property `company` on `ContactMessageDto`, return type mismatches in `useApiClient.ts`). |
| Tests | **Done** | `tests/unit/*.test.mjs`<br>`tests/integration/live-backend.test.mjs` | 5 unit suites (18 tests passing); 1 integration suite (7 tests verifying Spring Boot endpoints). |
| Linting | **Not Started** | `package.json:L5-11` | No ESLint, Prettier, or lint script configured in `package.json`. |
| Component Reuse | **Done** | `app/components/admin/shared/` | 6 reusable shared components (`AdminBadge`, `AdminConfirmDialog`, `AdminEmptyState`, `AdminMetricChart`, `AdminSectionCard`, `AdminToastContainer`). |
| Error Handling | **Done** | `app/composables/useApiClient.ts:L27-50`<br>`app/pages/admin/index.vue:L38-53` | Centralized 401 interception, typed error normalization, and non-crashing UI failure states. |
| Secrets in Code | **Done** | `.env`, `.env.example`, `nuxt.config.ts:L61-65` | No hardcoded API keys or passwords. Environment variables use standard Nuxt runtime config defaults. |
| Security Concerns | **Partial** | `app/composables/useAuth.ts:L10-20`<br>`app/pages/admin/leads/index.vue:L431-459` | JWT cookie lacks `HttpOnly` flag (accessible to client JS). CSV export does not sanitize formula injection (`=`, `+`, `-`, `@`). Client-side RBAC is missing. |

---

## 4. Screens and Modules Inventory

| Route Path | Component File | Functional Scope | Completion % |
| :--- | :--- | :--- | :---: |
| `/login` | `app/pages/login.vue` | Admin sign-in, Spring Boot live auth, validation, remember me | **85%** |
| `/` | `app/pages/index.vue` | Session dispatcher (routes to `/admin` or `/login`) | **100%** |
| `/admin/login` | `app/pages/admin/login.vue` | Legacy redirect to `/login` | **100%** |
| `/admin` | `app/pages/admin/index.vue` | Dashboard overview, live Spring Boot metric cards, activity stream | **75%** |
| `/admin/leads` | `app/pages/admin/leads/index.vue` | Demo leads table, search, filters, detail drawer, CSV export | **70%** |
| `/admin/enquiries` | `app/pages/admin/enquiries/index.vue` | Contact inquiries table, search, filters, drawer, CSV export | **70%** |
| `/admin/content` | `app/pages/admin/content.vue` | CMS for 7 website pages, headline/copy/meta modal editing | **70%** |
| `/admin/products` | `app/pages/admin/products/index.vue` | Products catalog CRUD, category filters, CSV export | **75%** |
| `/admin/solutions` | `app/pages/admin/solutions/index.vue` | Solutions catalog CRUD, sector filters, CSV export | **75%** |
| `/admin/industries` | `app/pages/admin/industries/index.vue` | Industries catalog CRUD, compliance standards, CSV export | **75%** |
| `/admin/pricing` | `app/pages/admin/pricing.vue` | 3 pricing tiers CRUD, entitlement feature list configuration | **65%** |
| `/admin/media` | `app/pages/admin/media.vue` | Media assets gallery, image upload to `public/images/`, deletion | **80%** |
| `/admin/settings` | `app/pages/admin/settings.vue` | Company profile, localization, security alerts (static UI only) | **25%** |

---

## 5. Quantitative Count Summary

| Status Category | Count | Percentage |
| :--- | :---: | :---: |
| **Done** (Implemented & functioning end-to-end) | **19** | **27.1%** |
| **Partial** (Started, mock-only, or incomplete) | **22** | **31.4%** |
| **Not Started** (No trace in codebase) | **29** | **41.4%** |
| **Unclear** (Cannot verify from code) | **0** | **0.0%** |
| **Total Audited Items** | **70** | **100.0%** |

---

## 6. Backend API Dependencies Check

| Endpoint | HTTP Method | Screen / Composable | Target Backend | Call Type | Verification & Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `/v1/auth/login` | POST | `app/pages/login.vue` via `useAuth.ts` | Spring Boot (`:8080/api`) | **Real** | Authenticates credentials, returns session JWT & user profile |
| `/v1/admin/dashboard/stats` | GET | `app/pages/admin/index.vue` via `useDashboardApi.ts` | Spring Boot (`:8080/api`) | **Real** | Returns `totalDemoLeads`, `totalDemoBookings`, `totalSessionRequests`, `pendingLeads` |
| `/v1/admin/demo-leads` | GET | `app/pages/admin/leads/index.vue` via `useDemoLeadsApi.ts` | Spring Boot (`:8080/api`) | **Real** | Returns paginated list of demo leads reading `x-total-count` headers |
| `/v1/admin/contact-messages` | GET | `app/pages/admin/enquiries/index.vue` via `useContactMessagesApi.ts` | Spring Boot (`:8080/api`) | **Real** | Returns paginated list of inbound contact inquiries |
| `/api/products` | GET, POST, PUT, DELETE | `app/pages/admin/products/index.vue` via `useProductsApi.ts` | Local Nitro Server | **Real** | Reads and writes `server/data/products.json` |
| `/api/solutions` | GET, POST, PUT, DELETE | `app/pages/admin/solutions/index.vue` via `useSolutionsApi.ts` | Local Nitro Server | **Real** | Reads and writes `server/data/solutions.json` |
| `/api/industries` | GET, POST, PUT, DELETE | `app/pages/admin/industries/index.vue` via `useIndustriesApi.ts` | Local Nitro Server | **Real** | Reads and writes `server/data/industries.json` |
| `/api/pricing` | GET, POST, PUT, DELETE | `app/pages/admin/pricing.vue` via `usePricingApi.ts` | Local Nitro Server | **Real** | Reads and writes `server/data/pricing.json` |
| `/api/content` | GET, PUT | `app/pages/admin/content.vue` via `useContentApi.ts` | Local Nitro Server | **Real** | Reads and writes `server/data/content.json` |
| `/api/media` | GET, POST, DELETE | `app/pages/admin/media.vue` via `useMediaApi.ts` | Local Nitro Server | **Real** | Scans, uploads, and deletes files in `public/images/` |
| `/api/activity` | GET | `app/components/admin/dashboard/RecentActivity.vue` via `useActivityApi.ts` | Local Nitro Server | **Real** | Reads seed events from `server/data/activity.json` |
| `/api/crm` | GET, POST, PATCH | `app/composables/useCrmApi.ts` | Local Nitro Server | **Stub** | Exists in server and composable, but not imported by any screen |

---

## 7. Extra Functionality Found (Out of Initial Scope)

1. **Lightweight Reactive Toast System:** Built custom composable [`useAdminToast.ts`](file:///c:/Users/aaa/Desktop/KavoraX-Global-Admin-Panel/app/composables/useAdminToast.ts) and container [`AdminToastContainer.vue`](file:///c:/Users/aaa/Desktop/KavoraX-Global-Admin-Panel/app/components/admin/shared/AdminToastContainer.vue) avoiding heavy external notification dependencies.
2. **Reusable Confirmation Dialog:** Implemented [`AdminConfirmDialog.vue`](file:///c:/Users/aaa/Desktop/KavoraX-Global-Admin-Panel/app/components/admin/shared/AdminConfirmDialog.vue) with modal focus trap and warning/danger color schemes for destructive deletions.
3. **SVG Telemetry Trend Visualizer:** Implemented [`AdminMetricChart.vue`](file:///c:/Users/aaa/Desktop/KavoraX-Global-Admin-Panel/app/components/admin/shared/AdminMetricChart.vue) rendering smooth SVG bezier curves and gradient area fills without external charting libraries.
4. **Client-Side CSV Exporters:** Built CSV export routines with RFC-4180 quote escaping in `leads`, `enquiries`, `products`, `solutions`, and `industries`.
5. **Atomic File Storage Engine:** Developed [`server/utils/storage.ts`](file:///c:/Users/aaa/Desktop/KavoraX-Global-Admin-Panel/server/utils/storage.ts) implementing atomic file writes (`writeFileSync` via temporary file replacement) to prevent JSON corruption during concurrent operations.
6. **Viewport Scroll Containment Architecture:** Implemented a single scroll-container shell in [`app/layouts/admin.vue`](file:///c:/Users/aaa/Desktop/KavoraX-Global-Admin-Panel/app/layouts/admin.vue) (`h-dvh overflow-hidden` with fixed header/sidebar and internal `overflow-y-auto` main scroller) eliminating double scrollbars.

---

## 8. Technical Debt, Bugs, and Security Risks

1. **TypeScript Typecheck Failures (`nuxi typecheck` exit code 2):**
   - Property `company` accessed on `ContactMessageDto` in `ContactDetailDrawer.vue:L57` and `enquiries/index.vue:L341, 389` when the backend DTO definition does not include it.
   - Property `compliance` used instead of `complianceStandard` in `industries/index.vue:L85, 215, 303, 335`.
   - Property `mediaList` accessed instead of `mediaItems` in `media.vue:L307`.
   - String `"Enterprise Standard"` assigned to restricted union type in `products/index.vue:L348, 383`.
   - Missing `@types/node` causing TS errors for `node:fs`, `node:path`, `process`, and `Buffer` in `server/api/media.ts` and `server/utils/storage.ts`.
2. **Insecure Cookie Token Storage (XSS Exposure):**
   - In `app/composables/useAuth.ts:L10-20`, `kavorax_admin_token` is stored in a standard browser cookie without the `HttpOnly` flag because the client reads it to assemble the `Authorization: Bearer` header. Any client-side XSS vulnerability could expose this token.
3. **CSV Formula Injection Risk:**
   - Client-side CSV export functions in `leads/index.vue` and `enquiries/index.vue` directly concatenate user input. If an inbound lead inputs a company or name starting with `=`, `+`, `-`, or `@`, spreadsheet applications (Excel, LibreOffice) may interpret the cell as an executable formula.
4. **Unreactive & Unpersisted Settings Page:**
   - Form inputs in `app/pages/admin/settings.vue` (Company Name, Tagline, Contact Email, Timezone, Currency) are static HTML elements with no `v-model` binding. Clicking "Save Changes" triggers a success toast, but no data is written to any store or backend.
5. **Absence of Client-Side Role-Based Authorization:**
   - Any valid authenticated session has unfettered access to all 11 admin routes and destructive endpoints (delete products, delete pricing tiers). Role checks (`owner`, `admin`, `editor`, `developer`) are not enforced in middleware or UI components.
6. **Hardcoded Mock Data in Trend Chart:**
   - `AdminMetricChart.vue` uses hardcoded series arrays for 7D/30D/90D data points and static footer numbers ("4.2 hrs avg response", "99.4% resolution"), which do not reflect database values.
7. **Orphan Composables and Dead Code:**
   - `app/composables/useLeads.ts` contains 361 lines of hardcoded mock leads (`INITIAL_DEMO_LEADS`), but is never imported anywhere in the project.
   - `app/composables/useCrmApi.ts` and `server/api/crm.ts` exist as unlinked stubs.
8. **Lack of CI/CD Workflow Automation:**
   - No automated testing or linting pipelines exist in `.github/workflows` to prevent broken builds or type errors from reaching production branches.
9. **Dual Architecture Synchronization Gap:**
   - Content and catalog data reside in local JSON files on the admin server (`server/data/*.json`), while public web applications operate as separate deployments. Without an automated sync or shared database, changes in the admin CMS will not automatically propagate to the public site in production.
10. **Single-Language CMS Constraint:**
    - The CMS data schema only supports flat English strings, providing no mechanism to manage localized copy for Hindi, Tamil, or Arabic.

---

## 9. Top 10 Priority Action Items

1. **Resolve Typecheck Errors:** Fix DTO property mismatches (`message.company`, `complianceStandard`, `mediaItems`), install `@types/node` in `devDependencies`, and correct `useApiClient.ts` return generics to achieve clean `nuxi typecheck` (0 errors).
2. **Implement Lead Status Mutation API:** Connect `LeadDetailDrawer.vue` to a backend status update endpoint so administrators can advance leads from `PENDING` to `COMPLETED` / `QUALIFIED` / `CANCELLED`.
3. **Wire Settings Page to Persistent Storage:** Add reactive `v-model` bindings to `app/pages/admin/settings.vue` and create a persistent Nitro `/api/settings` endpoint to store company profile and regional preferences.
4. **Enforce Role-Based Access Control (RBAC):** Read `user.role` from `useAuth()` in `app/middleware/auth.global.ts` and UI views to restrict destructive actions (plan deletion, product deletion, user settings) to authorized roles.
5. **Sanitize CSV Exports Against Formula Injection:** Prepend a single quote `'` to any cell value beginning with `=`, `+`, `-`, or `@` across all export routines.
6. **Purge Orphaned Code:** Remove `app/composables/useLeads.ts` to eliminate obsolete mock datasets from the bundle, and integrate or clean `useCrmApi.ts`.
7. **Integrate Cloud Object Storage for Media:** Replace local filesystem writes in `server/api/media.ts` (`public/images/`) with an S3 / Cloudflare R2 / Google Cloud Storage provider for multi-instance deployments.
8. **Enable Multi-Language Content Schema:** Refactor `server/data/content.json` and `content.vue` to support localized content dictionaries for English, Hindi, Tamil, and Arabic.
9. **Build Experience Center Booking Workflow:** Add a calendar/agenda view, virtual vs in-person filter, and appointment reschedule/cancel controls to `app/pages/admin/leads/index.vue`.
10. **Establish CI/CD Quality Gate:** Create `.github/workflows/ci.yml` running `pnpm test`, `nuxi typecheck`, and `nuxt build` on every push to enforce production readiness.

