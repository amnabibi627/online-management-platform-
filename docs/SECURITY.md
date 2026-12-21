# Security, Privacy & Data Handling

This document describes the **actual security controls currently implemented** in **Online Management Site** (`onlinemanagement.site`), the **third-party services** it relies on, and the **planned roadmap** for enterprise and healthcare-grade assurance.

> **Transparency note:** Online Management Site has **not** yet completed an independent third-party security audit, and is **not** currently certified under HIPAA, SOC 2, or ISO 27001. Do not rely on buzzwords — evaluate the controls below against your business and local regulatory requirements before storing regulated patient health records.

---

## 1. Controls Implemented Today (Verified in Repository)

| Control | How It Works | Source Reference |
| --- | --- | --- |
| **Per-account database isolation (RLS)** | Supabase PostgreSQL Row Level Security is enabled across `admins`, `oms_account_access`, `customer_profiles`, `owner_profiles`, and workspace tables. Users can only read/write rows scoped to `auth.uid()`. | `supabase/setup.sql` |
| **HTTPS / HSTS & Browser Security Headers** | Static site delivery enforces `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, and `Permissions-Policy`. | `_headers` |
| **Admin vs. User Role Separation** | Master admin/CEO actions verify membership in `public.admins` via `public.is_oms_admin()` RPC/RLS checks. Client-side UI checks are never the sole security boundary. | `supabase/setup.sql` |
| **Data Export & Backup Controls** | Users can manually export workspace data as **JSON** or **CSV** anytime, and restore from JSON backup files. | `assets/js/category/08-export-and-backup.js` |
| **7-Day Browser-Local Rolling Snapshots** | Daily rolling snapshots are saved in the user's browser `localStorage` for quick accidental-delete recovery (note: local to that browser/device, not a cloud restore guarantee). | `assets/js/category/08-export-and-backup.js`, `09-safety-modals.js` |
| **Recycle Bin & Permanent Deletion** | Deleted records move to the Recycle Bin first for recovery and can be permanently purged by the user. | `assets/js/category/07-workspace-data.js` |
| **Manual Payment Verification (No Stored Cards)** | Subscriptions do not store credit card numbers or auto-charge users. | `index.html`, `18-init-and-subscriptions.js` |

### Infrastructure Encryption
Transport encryption (HTTPS/TLS) and cloud storage encryption are provided by our hosting and database providers (**Cloudflare Pages** and **Supabase**). We do not implement a custom application-layer end-to-end encryption scheme.

---

## 2. Planned Security Roadmap (Not Yet Implemented)

The following items are **not** currently live in production and are tracked as future upgrades, especially important for clinics, medical stores, and laboratories:

- [ ] **Granular Staff-Level Role-Based Access Control (RBAC)** — separate permissions for owners, doctors, receptionists, cashiers, and accountants inside a single business portal.
- [ ] **Two-Factor Authentication (2FA / MFA)** — TOTP authenticator or SMS/email MFA for user and admin logins.
- [ ] **Immutable Audit Logs** — timestamped, tamper-evident history showing who created, viewed, edited, exported, or deleted each record.
- [ ] **Verified Automated Cloud Backups & Restore Drills** — documented cloud backup schedule (e.g., Supabase PITR/daily backups) with periodic restore testing and published verification dates.
- [ ] **Independent Third-Party Security Review / Penetration Test** — external review before claiming audited compliance for regulated healthcare workloads.

---

## 3. Data Retention & Deletion Policy

- **Active accounts:** Workspace records remain stored in your account until you edit, delete, or purge them.
- **Recycle Bin:** Soft-deleted items stay in the Recycle Bin until you restore them or click **Empty Trash** / delete permanently.
- **Local browser snapshots:** Up to 7 daily rolling snapshots are stored locally in your browser's `localStorage` and are removed if you clear browser site data.
- **Account closure & deletion requests:** You can export your JSON/CSV backups anytime and request full account/cloud data deletion via WhatsApp (`+92 304 295 4627`) or email (`onlinemanagementsite627@gmail.com`).

---

## 4. Third-Party Services & Data Sharing

We **never sell, rent, or trade** customer records to advertisers. The platform uses these technical service providers strictly to operate the site:

| Provider | Purpose | Data Involved |
| --- | --- | --- |
| **Supabase** (`lsoprwhjnurfqnsymhzf.supabase.co`) | Authentication, profile storage, subscriptions, cloud-synced records | Account credentials, profile info, subscription metadata, workspace data you save |
| **Cloudflare Pages / Insights** | Static hosting, TLS/HTTPS delivery, security headers, basic web performance metrics | Standard HTTP request metadata & performance telemetry |
| **Google Fonts** (`fonts.googleapis.com`, `fonts.gstatic.com`) | Loading the `Inter` font family | Standard browser font request headers |
| **jsDelivr CDN** (`cdn.jsdelivr.net`) | Serving the `@supabase/supabase-js` library | Standard CDN asset request headers |
| **WhatsApp** (user-initiated only) | Support & manual subscription verification | Only the message you explicitly choose to send |

---

## 5. Domain Credibility & New-Domain Trust Notes

Automated reputation services (such as ScamAdviser) frequently assign low scores to newly registered domains (e.g., ~2 months old) even when HTTPS/SSL is valid. Those automated scores reflect **domain age and limited historical signals**, not proof of malicious activity.

Practical steps to build verifiable long-term trust:
1. Keep owner identity, real contact email, phone/WhatsApp, and transparent policies visible on the site.
2. Verify the domain in **Google Search Console** and publish a consistent **Google Business Profile** and verified social links.
3. Publish real customer case studies / testimonials as active businesses onboard.
4. Keep SSL/HSTS valid and request a **manual re-scan** on ScamAdviser once the domain establishes history and traffic.
5. Complete the roadmap items above (starting with **2FA**, **Audit Logs**, and **Staff RBAC**) before marketing regulated healthcare compliance.

---

## 6. Contact for Security Reports

If you discover a vulnerability or have a security or privacy question, contact:
- **Email:** `onlinemanagementsite627@gmail.com`
- **Phone / WhatsApp:** `+92 304 295 4627`
