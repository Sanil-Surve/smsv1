# Society Management System (SMS) — Project Specification

> Concise engineering reference distilled from [SMS_Master_Project_Document_v1.0.pdf](../SMS_Master_Project_Document_v1.0.pdf) (Version 1.0 baseline). Treat this as the scope and design baseline; do not treat it as legal advice or a substitute for a society's registered bye-laws and current law.

## 1. Product Overview

- **Product:** Society Management System (SMS) — Digital Co-operative Housing Society ERP.
- **Model:** Multi-tenant B2B2C SaaS. Each society is an isolated tenant (`society_id`) with its own data, users, documents, financials, settings, and subscription entitlements.
- **Geography & Localisation:** Maharashtra, India first; pan-India via state-specific configuration. English default, Marathi localisation, architecture ready for Hindi and other Indian languages.
- **Target Users:** Small/medium/large co-operative housing societies, multi-building complexes, and apartment owners' associations (using separate legal templates).
- **Subscription States:** `trial`, `active`, `grace`, `suspended`, `terminated`. Plans scale by flat count and module bundles (indicative tiers: Basic ≤30, Standard 31–75, Professional 76–150, Large 151–300, Premium 301–500, Enterprise >500 flats; pricing is unvalidated hypothesis).

### Applications

| Application | Primary Users | Purpose |
| --- | --- | --- |
| Super Admin Portal | Platform operator | Onboarding, plans, subscriptions, support, platform config, monitoring |
| Society Web Portal | Committee, office staff, accountant, manager | Administration, finance, governance, operations, reporting |
| Resident Mobile App | Owners, members, tenants, residents | Bills, payments, notices, applications, complaints, bookings, visitor approvals |
| Security Mobile App | Guards, supervisors | Gate entry/exit, deliveries, staff, vehicles, material movement, incidents (offline-capable) |
| Vendor/Professional Portal | Vendors, auditors, consultants | Assigned work orders, invoices, contracts, time-limited read-only audit access |

### Business Objectives (`BO-01`–`BO-10`)

`BO-01` Centralised records (≥90% active records in SMS) · `BO-02` Traceable financial transparency · `BO-03` Controlled membership/ownership/tenant/nominee registers · `BO-04` Automated billing with calculation audit trail · `BO-05` Digitised governance (meetings, minutes, resolutions, ATR) · `BO-06` Member self-service · `BO-07` Gate/visitor event tracking · `BO-08` Linked assets, AMCs, inspections & work orders · `BO-09` Compliance calendar, evidence & rectification tracking · `BO-10` Repeatable SaaS tenant provisioning.

### Out of Scope (Initial Release)

- Direct government filing/approval without authorised API & permission.
- Autonomous legal decision-making, legal advice, or audit certification.
- Automated election certification or statutory voting without a legally validated process.
- Unapproved control of CCTV, lift, access-control, or fire systems.
- Core banking, lending, or insurance underwriting.
- Full redevelopment project management & conveyancing (document tracking only).
- Automatic payment initiation without explicit authority and provider controls.

## 2. Functional Requirements (`FR-001`–`FR-040`)

**Priorities:** **P1** = MVP / launch must-have · **P2** = Release 2 / should-have · **P3** = Later roadmap / could-have.

| ID | Module | Minimum Scope | Priority |
| --- | --- | --- | --- |
| `FR-001` | Society onboarding | Create, verify, activate, configure tenant (`draft`, `submitted`, `verification-pending`, `active`, `suspended`, `closed`) | P1 |
| `FR-002` | Society profile | Registration, address, documents, bank accounts, financial year, settings | P1 |
| `FR-003` | User and access | Login, RBAC, MFA, OTP, lockout, session/device management, user lifecycle | P1 |
| `FR-004` | Property hierarchy | Buildings, wings, floors, units/flats, area, type, status | P1 |
| `FR-005` | Ownership | Sole/joint ownership, shares, transfer history, source documents | P1 |
| `FR-006` | Membership | Member, associate, nominal, active status records | P1 |
| `FR-007` | Tenant/occupancy | Lease dates, occupants, police verification status, move-in/out, access expiry | P1 |
| `FR-008` | Share certificates | Certificate numbers, share ranges, issue, transfer, duplicate history | P2 |
| `FR-009` | Nomination | Nominee, relationship, percentages, witness/approval evidence, revision/revocation | P2 |
| `FR-010` | Parking | Slot master, allotment (no double allocation), vehicles, visitor parking, permits | P1 |
| `FR-011` | Maintenance billing | Charge heads, rule bases (equal/area/meter/fixed/actual/formula), runs, arrears, credit notes, interest | P1 |
| `FR-012` | Payments | Gateway, UPI, bank, cheque, cash; receipts; settlement reconciliation | P1 |
| `FR-013` | Accounting | Chart of accounts, double-entry vouchers, journals, ledgers, period locks, statements | P1 |
| `FR-014` | Utilities | Property tax, water, electricity, common utility tracking & allocation | P2 |
| `FR-015` | Meetings | Committee, AGM, SGM, subcommittee meeting records | P1 |
| `FR-016` | Agenda | Agenda preparation, papers, circulation, versioning | P1 |
| `FR-017` | Minutes/resolutions | Attendance, apologies, quorum, votes, dissent, signed minutes, action items/ATR | P1 |
| `FR-018` | Notices | Circulars, notices, audience, delivery/read records, archives | P1 |
| `FR-019` | Applications/NOCs | Configurable types, scrutiny, approvals, fees/deposits, generated letters/NOCs | P1 |
| `FR-020` | Amenities | Facility master, rules, slots, conflict check, booking, deposits, cancellation | P2 |
| `FR-021` | Inventory/assets | Consumables & fixed assets, stock movements, depreciation, warranty, disposal, PO/GRN | P2 |
| `FR-022` | Vendor/contracts | Vendor KYC, quotations, comparisons, contracts, work orders, AMCs, milestones | P2 |
| `FR-023` | Staff/HR | Employee records, shifts, rosters, attendance, leave, payroll support | P2 |
| `FR-024` | Gate security | Visitor entry/exit, resident approval, QR/pre-approved passes, patrols, incidents, offline queue | P1 |
| `FR-025` | Deliveries/material | Courier, food delivery, material inward/outward registers | P1 |
| `FR-026` | Lift management | Equipment, licence, AMC, inspection, breakdown & rescue records | P2 |
| `FR-027` | Fire safety | Extinguishers/hydrants/pumps/alarms, drills, fire audit, rectification | P2 |
| `FR-028` | Structural audit | Reports, risk grading, remedial works, completion evidence | P2 |
| `FR-029` | Complaints | Ticketing, assignment, SLA, escalation, resolution, feedback | P1 |
| `FR-030` | Events | Calendar, registration, budget, sponsorship, expenses, reporting | P3 |
| `FR-031` | Compliance | Versioned legal register, due dates, evidence, reminders | P1 |
| `FR-032` | Audit | Time-limited auditor access, schedules, observations, rectification reports | P1 |
| `FR-033` | Insurance | Policies, coverage, premiums, renewals, claims | P2 |
| `FR-034` | Reports/MIS | Permission-filtered dashboards & PDF/XLSX/CSV exports with metadata | P1 |
| `FR-035` | Documents | S3-compatible object storage, metadata, versioning, signed links, access logging | P1 |
| `FR-036` | Notifications | Push (FCM), email, SMS, approved WhatsApp Business; consent & dispatch tracking | P1 |
| `FR-037` | SaaS administration | Plans, entitlements, billing, provisioning, support tickets, tenant lifecycle | P1 |
| `FR-038` | AI assistant | Search & summarise authorised society docs (labelled, source-linked, human-reviewed) | P3 |
| `FR-039` | Digital voting | Configurable, eligibility-aware voting workflows | P3 |
| `FR-040` | Integrations/API | Payment, messaging, accounting export, hardware APIs | P2 |

## 3. Core Domain Rules & Non-Negotiables

- **Entity Separation:** Never collapse **person/user account**, **property ownership**, **co-operative membership**, and **physical occupancy** into one entity. App registration never implies legal membership or ownership rights.
- **Multi-Society Users:** A user may belong to multiple societies but operates within one explicit active society context.
- **Segregation of Duties:** Creator of a payment or voucher must not automatically be the sole approver and poster. Privileged actions (bank changes, voucher posting, member transfers, document issuance) require enhanced controls.
- **Double-Entry Accounting:** Every posted voucher runs in an ACID transaction enforcing `sum(debits) == sum(credits)`. Lock posted periods; corrections use reversal/adjustment workflows only—never silent overwrites. Reconcile payment gateway settlements separately from member receipts.
- **No Hard-Coded Rules/Rates:** Billing rates, quorum, notice periods, voting eligibility, and compliance deadlines must be configurable per society, effective-dated, and traceable to law/registered bye-laws/committee resolution. Do not hard-code 2014 model bye-laws as universal.
- **Immutable History & Audit Trail:** Material records capture `created_at/by`, `updated_at/by`, actor role, society context, old/new values, approval/reversal history, and document version.
- **Offline Gate Sync:** Security events use client-generated unique event IDs with offline queueing, duplicate prevention, and sync status.
- **Legal/Compliance Disclaimer:** Compliance dashboard is a tracking aid, not legal certification. Delivery/read receipts are not legal service unless legally validated. Distinguish informational letters from statutory NOCs.
- **Data Portability:** Support open-format society data export and controlled exit.

## 4. Non-Functional Requirements (`NFR-001`–`NFR-010`)

- `NFR-001` Response time: 95% of normal screens ≤ 3s under agreed load.
- `NFR-002` Standard reports: ≤ 10s for normal volume.
- `NFR-003` Availability: 99.9% monthly target (excl. agreed maintenance).
- `NFR-004` Scalability: Horizontal scaling of app services and workers.
- `NFR-005` Transactions: ACID DB transactions for financial posting.
- `NFR-006` Backup: Automated backups with point-in-time recovery (PITR).
- `NFR-007` RPO: 15 minutes (critical production data).
- `NFR-008` RTO: 4 hours (critical production service).
- `NFR-009` Accessibility: Responsive desktop/tablet/mobile, readable type, keyboard support.
- `NFR-010` Compatibility: Current Chrome, Edge, Safari, Firefox; supported Android/iOS.

**Security & Privacy:** TLS in transit, encryption at rest, strong password hashing, MFA for privileged roles, OTP controls & rate limiting, server-side RBAC + record-level auth, malware scanning & short-lived signed download URLs, login alerts/lockout/revocation, SAST/DAST/VAPT, DPDP Act/Rules & CERT-In readiness (special protection for children's data, IDs, bank details, visitor photos, and employee records). No advertising/model training on society data without lawful basis and explicit authorisation.

## 5. Database Blueprint

### Standards

- **DB Engine:** PostgreSQL (transactional/relational/accounting). Documents in S3-compatible object storage; metadata & ACLs in DB.
- **Keys:** Immutable `UUID` / `UUIDv7` PKs; flat/member/certificate numbers are business identifiers.
- **Tenant Column:** `society_id` on every society-scoped record, enforced with server-side auth + PostgreSQL Row-Level Security (RLS). Never trust an arbitrary client-supplied `society_id`.
- **Money:** `NUMERIC(18,2)` + currency code (never float).
- **Time:** `DATE` for business dates; `TIMESTAMPTZ` stored in UTC and rendered in society time zone.
- **History & Deletion:** `effective_from`, `effective_to`, `change_reason`, approval ref. Controlled enums/reference tables (no free-text statuses). Soft delete master records only; financial/statutory records use reversal/archival.

### Entity Groups (`A`–`U`)

- **A. SaaS / platform:** `platform_users`, `platform_roles`, `platform_permissions`, `plans`, `plan_features`, `subscriptions`, `subscription_invoices`, `tenant_provisioning_jobs`, `support_tickets`, `platform_audit_logs`
- **B. Society master:** `societies`, `society_settings`, `society_registration_documents`, `society_bank_accounts`, `society_contacts`, `society_legal_profiles`, `society_templates`
- **C. Property hierarchy:** `buildings`, `wings`, `floors`, `units`, `unit_types`, `unit_attributes`, `property_documents`
- **D. People & access:** `persons`, `user_accounts`, `user_society_memberships`, `roles`, `permissions`, `role_permissions`, `user_role_assignments`, `user_sessions`, `otp_challenges`
- **E. Ownership & membership:** `ownership_records`, `ownership_parties`, `membership_records`, `associate_memberships`, `membership_applications`, `membership_transfers`, `member_status_history`
- **F. Tenancy / occupancy:** `occupancies`, `tenants`, `occupant_parties`, `lease_documents`, `move_in_out_requests`, `tenant_verification_records`
- **G. Shares & nominations:** `share_certificates`, `share_certificate_shares`, `share_transfers`, `nomination_records`, `nomination_parties`, `nomination_history`
- **H. Parking & vehicles:** `parking_slots`, `parking_allocations`, `vehicles`, `vehicle_residents`, `visitor_parking_permits`
- **I. Billing & payments:** `charge_heads`, `charge_rules`, `billing_cycles`, `billing_runs`, `maintenance_bills`, `bill_lines`, `bill_adjustments`, `payments`, `payment_allocations`, `receipts`, `gateway_transactions`, `refunds`
- **J. Accounting:** `account_groups`, `chart_of_accounts`, `fiscal_periods`, `vouchers`, `voucher_lines`, `journal_entries`, `ledger_balances`, `bank_accounts`, `bank_statements`, `bank_reconciliations`, `budgets`, `fund_accounts`, `fixed_assets`
- **K. Meetings & governance:** `meetings`, `meeting_notices`, `agenda_items`, `meeting_attendees`, `quorum_checks`, `discussions`, `resolutions`, `votes`, `minutes_versions`, `action_items`
- **L. Notices & communication:** `notices`, `notice_audiences`, `notice_attachments`, `delivery_events`, `announcements`, `notification_templates`, `notification_jobs`, `notification_preferences`
- **M. Applications & NOCs:** `application_types`, `applications`, `application_fields`, `application_attachments`, `application_tasks`, `approvals`, `approval_history`, `generated_letters`, `deposits`
- **N. Amenities:** `amenities`, `amenity_rules`, `amenity_slots`, `amenity_bookings`, `booking_payments`, `booking_cancellations`, `facility_incidents`
- **O. Assets / inventory:** `asset_categories`, `assets`, `stock_items`, `stock_movements`, `asset_inspections`, `warranties`, `disposals`, `purchase_requests`, `purchase_orders`, `goods_receipts`
- **P. Vendors / contracts:** `vendors`, `vendor_contacts`, `vendor_documents`, `quotations`, `quotation_comparisons`, `contracts`, `contract_milestones`, `work_orders`, `amcs`, `service_visits`, `vendor_invoices`
- **Q. Staff / HR:** `employees`, `employment_documents`, `shifts`, `duty_rosters`, `attendance`, `leave_requests`, `payroll_periods`, `payroll_items`, `salary_slips`
- **R. Security:** `gate_devices`, `guards`, `visitor_records`, `visitor_approvals`, `gate_events`, `delivery_records`, `domestic_staff_records`, `material_movements`, `patrol_logs`, `security_incidents`, `emergency_alerts`
- **S. Infrastructure / compliance:** `equipment`, `lift_records`, `fire_equipment`, `inspection_records`, `structural_audits`, `audit_observations`, `corrective_actions`, `compliance_items`, `compliance_events`, `insurance_policies`, `insurance_claims`
- **T. Complaints / events:** `complaints`, `complaint_assignments`, `complaint_comments`, `complaint_sla_events`, `events`, `event_registrations`, `event_budgets`, `event_expenses`
- **U. Documents / system:** `documents`, `document_versions`, `document_access_rules`, `document_links`, `audit_logs`, `data_export_jobs`, `retention_policies`, `integration_connections`, `webhook_events`, `background_jobs`

### Key Relationships

- `Society` 1:N all society-scoped records · `Building` 1:N `Wing`/`Floor` 1:N `Unit`
- `Person` M:N `Society` (via user/member/occupant relationships)
- `Unit` 1:N effective-dated `ownership_records`, `membership_records`, and `occupancies` (separate tables)
- `Maintenance bill` 1:N `bill_lines` & `payment_allocations` · `Payment` 1:N `payment_allocations`
- `Voucher` 1:N `voucher_lines` (balanced debits == credits before posting)
- `Meeting` 1:N agenda, attendees, resolutions, minutes versions, action items
- `Asset` 1:N inspections, work orders, AMCs, service visits
- `Application` 1:N attachments, tasks, approvals, generated letters
- `Visitor` 1:N `gate_events` (entry and exit are separate timestamped events)

## 6. Architecture, Stack & API

- **Pattern:** Modular monolith organised by domain boundaries + separate background worker processes (extract services later only when justified).
- **Recommended Stack (PDF baseline):** React / Next.js + TypeScript (web), Flutter (Android/iOS), one primary backend (Java Spring Boot *or* Node.js/NestJS), PostgreSQL, Redis + managed queue, S3-compatible object storage, OIDC/OAuth 2.0 auth, Docker/managed containers in an India-region cloud, centralised logging/metrics/alerts, FCM/email/SMS notifications, authorised payment gateway.
- **Multi-Tenancy:** Derive tenant context from validated identity & membership; enforce RLS + server-side checks across APIs, exports, reports, signed file links, search indexes, and background jobs. Platform support access to society data must be time-limited, reason-coded, approved, and logged.
- **API Standards:** Versioned REST (`/api/v1/*`), OpenAPI/Swagger, idempotency keys for payments/retries, signed webhooks with replay protection & retries, never expose secrets/DB creds to mobile clients.
- **API Domains:** `/api/v1/{platform,societies,properties,members,parking,billing,payments,accounting,governance,applications,security,assets,compliance,documents,reports}`.

## 7. Roles & Web Portal Navigation

**Roles:** Platform Super Admin (no routine unrestricted society-data access), Society Admin, Chairperson, Secretary, Treasurer, Committee Member, Accountant (posting subject to approval), Auditor (time-limited read-only), Society Manager, Flat Owner/Member, Joint/Associate Member, Tenant/Resident (no ownership rights by app role), Security Guard, Vendor, Staff.

**Permission Actions (module/action/record scope):** `view`, `create`, `edit`, `submit`, `approve`, `post`, `export`, `administer`.

**Web Portal Sections (17):** Dashboard · Society & Property · Members & Tenants · Parking & Vehicles · Maintenance & Billing · Accounts & Finance · Meetings & Governance · Notices & Communication · Applications & NOCs · Amenities · Assets & Operations · Vendors & Staff · Security · Audit & Compliance · Complaints & Events · Reports · Settings.

## 8. Release Roadmap & Acceptance Criteria

| Release | Scope |
| --- | --- |
| **MVP / Release 1** | SaaS onboarding, RBAC, society/property master, owners/members/tenants, parking, maintenance billing, receipts, core double-entry accounting, notices, meetings, applications, documents, complaints, basic resident app |
| **Release 1.1** | Payment gateway reconciliation, security app, visitors, deliveries, offline gate queue, enhanced reporting |
| **Release 2** | Amenities, inventory, contracts, AMC, staff, lift, fire, structural audit, utilities, audit/compliance |
| **Release 3** | Advanced analytics, AI document assistant, voting workflows, smart devices, wider integrations |

*(Full illustrative plan runs 12 months in 2-week Agile sprints across dev/QA/UAT/staging/prod, with 8 release gates and a parallel-billing pilot society before commercial launch.)*

### Critical Acceptance Criteria (`AC-01`–`AC-15`)

`AC-01` Zero cross-society leakage across UI/API/exports/search/files · `AC-02` Accurate property master hierarchy & reports · `AC-03` Separate ownership/membership/occupancy with history · `AC-04` Sample bills match independent calculations · `AC-05` Balanced vouchers; trial balance & statements reconcile · `AC-06` Authenticated, idempotent payment callbacks reconciled to receipts & settlements · `AC-07` Traceable meetings (notice→agenda→attendance→quorum→minutes→ATR) · `AC-08` Audited application workflow & generated letters · `AC-09` Timestamped visitor entry/exit & duplicate-free offline sync · `AC-10` Complete audit trail (actor, time, action, approval/reversal) · `AC-11` No unresolved critical/high security findings at go-live · `AC-12` Backup/DR restore meets RPO/RTO · `AC-13` Signed-off migration reconciliation · `AC-14` Open-format society data export/exit · `AC-15` Delivered guides, OpenAPI docs, runbooks, support process.

## 9. Maharashtra Legal Baseline

Prepare the initial version-controlled compliance library (each rule carries source, effective date, jurisdiction, applicability, last-reviewed date) against:
- Maharashtra Co-operative Societies Act, 1960 & Rules, 1961 (plus amendments & circulars)
- Society's own registered bye-laws & approved amendments (references official Model Bye-laws PDF)
- CERT-In Directions (28 Apr 2022) & DPDP Rules, 2025 (staged commencement; validate applicability before launch)
