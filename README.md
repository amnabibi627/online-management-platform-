# Business Management System

All-in-one business management web app: a static HTML/CSS/JavaScript site.
Category workspaces, homepage Owner/User accounts, and the cashbook use
Supabase; some presentation settings and local-only tools still rely on browser
storage.

## Features

- **CEO access**: Supabase Auth login with server-side admin-role verification
- **Owner accounts**: sign up with a business category, restricted access to that category only
- **8 industry categories**: Clinic, Academy, Restaurant, General Store, Beauty Salon,
  Petrol Pump, Medical Store, Laboratory: each with 7 essential CRUD modules
- **Custom categories**: CEO can add new categories with generic modules
- **Feature modules**: add, edit, delete entries with per-feature validation
- **Entry count badges** on every feature card
- **Per-category "All Data" sheet**: Excel-like view of every saved entry with search,
  row-level edit/delete and CSV export
- **Owner profile**: header + profile photo (DP) upload, bio, contact links
  (Facebook, Instagram, TikTok, WhatsApp, Email) and an embedded portfolio viewer.
  The photo is resized to 512 px and stored in three places (localStorage,
  IndexedDB and the cloud), so it can no longer disappear on its own. When the
  CEO is signed in it is also published to `site_profile`, which is the copy
  every visitor sees
- **User accounts**: a real "User Sign Up" page in the header (separate from the
  Owner Account button). Users fill in full name, mobile, email, city, password
  and confirm password, then sign in to post ratings and comments. Signing in
  does not fill the review name for you: every reviewer types the public name
  they want shown, and clicking the "Your Name" box no longer jumps to signup
- **Ratings & comments**: only signed-in users can post a 1–5 star rating and a
  comment; average score and star distribution shown live. Reviews are public on
  the landing page for every visitor to read. A user can delete only their own
  review; the CEO (site owner) can delete any review and reply to any review,
  with replies visible to everyone
- **Cashbook**: explicit per-account, per-category income and expense entries
  stored in Supabase. Received/paid totals, receivables, unpaid expenses and
  net cash are reported separately; operational feature records are never
  guessed to be financial transactions
- **Category subscriptions**: each category requires its own subscription:
  PKR 3,000/month, PKR 9,000/3 months, or PKR 12,000/6 months. JazzCash
  payments are manually checked by the CEO before access is approved
- **Category workspace cloud storage**: Supabase Auth and per-account cloud
  data for subscribed category workspaces

## Project structure

The site is plain HTML/CSS/JavaScript with **no build step**. Pages live at the
repository root so every public URL stays short and stable; everything else is
grouped under `assets/`.

```text
.
├── index.html                 Home page (accounts, reviews, admin)
├── clinic.html                ┐
├── academy.html               │ 8 category pages. Each is a small HTML shell;
├── restaurant.html            │ content and workspaces are rendered by
├── generalstore.html          │ assets/js/category/*.js.
├── beautysalon.html           │
├── petrolpump.html            │
├── laboratory.html            │
├── medicalstore.html          ┘
├── signup.html                Standalone sign-up page
├── 404.html                   Not-found page
├── CNAME                      Custom domain (onlinemanagement.site)
├── _headers                   Cloudflare Pages security + cache headers
├── robots.txt / sitemap.xml   Search-engine files
├── favicon.svg
│
├── assets/
│   ├── css/
│   │   ├── styles.css          Home page entry: imports home/*.css in order
│   │   ├── category.css        Category entry: imports category/*.css in order
│   │   ├── home/               Home page styles, split by feature (01..11)
│   │   ├── category/           Category styles, split by feature (01..09)
│   │   ├── pages/              Page-only styles (home sign-up modal)
│   │   └── signup.css          Standalone sign-up page styles
│   ├── js/
│   │   ├── home/               Home page scripts, split by feature (01..19)
│   │   ├── category/           Category scripts, split by feature (01..14)
│   │   ├── feature-registry.js Category catalog, form fields, Supabase client
│   │   ├── security.js         Console warning + browser-side guards
│   │   ├── ui.js               Small shared UI helpers
│   │   └── signup.js           Standalone sign-up page logic
│   └── img/                    Photos and device mockup image
│
├── supabase/setup.sql          Database schema, functions and RLS policies
├── docs/
│   ├── ARCHITECTURE.md         How the pieces fit together
│   ├── FILE-MAP.md             Every file and what it is for
│   ├── CONTRIBUTING.md         Rules for safe edits + checklists
│   └── templates/              Category page template (copy to repo root)
├── README.md
└── SETUP.md
```

### Load order matters

There is no bundler. `index.html` and the category pages include the split
scripts directly, **in numeric order** (`01-…js`, `02-…js`, …). These are classic
scripts, so top-level `const`/`let` declarations are shared between the files.
Never reorder or remove a script tag unless you also move the code it depends on.

The CSS entry files (`assets/css/styles.css` and `assets/css/category.css`) use
`@import` in cascade order. Edit the partials, not the entry files.

### Where to start

| I want to change… | Edit… |
|---|---|
| Home page markup | `index.html` |
| Home page behaviour | `assets/js/home/<feature>.js` |
| Home page styling | `assets/css/home/<section>.css` |
| A category page's markup | `clinic.html`, `academy.html`, … |
| Category page behaviour | `assets/js/category/<feature>.js` |
| Category page styling | `assets/css/category/<section>.css` |
| A tool/feature field | `assets/js/feature-registry.js` |
| Database schema, RLS, RPCs | `supabase/setup.sql` |
| Deployment / security | `SETUP.md` |

See [`docs/FILE-MAP.md`](docs/FILE-MAP.md) for a one-line description of every
file and [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) before making changes.

## Running

Just open `index.html` in a browser: no build step, no dependencies.

The app loads Supabase from a CDN. Home-page features that use `localStorage`
remain available on that browser without a connection. Category workspace
sign-in and data, Owner/User accounts, CEO access, public reviews, and the
cashbook require Supabase. Supabase-backed features
cannot sign in or save/load cloud records while the service is unavailable;
browser-local features remain limited to that device.

## Security and current limits

- **Category workspace access** is enforced by Supabase row-level security:
  every category needs its own active subscription. The CEO approval functions
  also check the admin role on the server.
- **Owner and User credentials use Supabase Auth.** Their profile records and
  public reviews are stored in Supabase tables protected by row-level security.
  Old browser-only account records are not accepted as proof of identity.
- **JazzCash payments are manual.** The CEO checks the payment in JazzCash and
  approves the request in the admin panel. The site does not have payment-gateway
  verification.
- **The cashbook is an explicit cash-tracking tool, not double-entry
  accounting.** Older feature records are not imported as transactions, and
  cashbook totals are only as complete as the transactions the user records.
- **CSP and transport headers** are configured through `_headers`; production
  behavior depends on deploying through a host that applies those headers.
- **Browser content restrictions are not security.** The site does not block
  copy, printing, or DevTools; those browser features cannot reliably protect
  client-delivered content.

Full instructions are in [SETUP.md](SETUP.md).

## Supabase setup

The client uses a public project URL and publishable key (safe for client side use).
Database schema:

```sql
create table public.app_data (
  user_id uuid not null references auth.users on delete cascade,
  key text not null,
  value jsonb,
  updated_at timestamptz default now(),
  primary key (user_id, key)
);
alter table public.app_data enable row level security;
create policy "own data" on public.app_data
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

Email confirmation must be disabled (Authentication → Email → Confirm email OFF)
because accounts are keyed by mobile number.

Run [`supabase/setup.sql`](supabase/setup.sql) once to create the CEO `admins`
table, the public `site_profile` table and lock down `app_data`.
