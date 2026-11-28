# Architecture & Security Reference

## 1. System Architecture Diagram

```mermaid
flowchart TD
  Visitor["Public Visitor"] -->|"HTTPS"| NextApp["Next.js 16 App Router"]
  Admin["Admin User"] -->|"Protected /admin/*"| Proxy["src/proxy.ts (HMAC Session Check)"]
  Proxy -->|"Valid Token"| AdminUI["Admin Dashboard & Builders"]
  Proxy -->|"Invalid / Missing"| LoginUI["/admin (Email + OTP + TOTP)"]

  NextApp -->|"Server Components"| DataLayer["src/data/portfolio.ts"]
  AdminUI -->|"Server Actions (requireAdmin)"| AdminActions["src/lib/admin-actions.ts"]
  LoginUI -->|"Email OTP"| Resend["Resend Email API"]

  DataLayer -->|"service_role (Bypasses RLS)"| Supabase["Supabase PostgreSQL & Storage"]
  DataLayer -->|"Public Repos"| GitHub["GitHub API"]
  DataLayer -->|"Fallback"| StaticData["Verified Static Fallbacks"]
  AdminActions -->|"service_role CRUD"| Supabase
```

## 2. Admin Authentication & Session Flow

```mermaid
sequenceDiagram
  participant A as "Admin Browser"
  participant S as "Server Actions (admin-actions.ts)"
  participant DB as "Supabase (auth_otps / personal_info)"
  participant R as "Resend API"

  A->>S: "1. sendEmailOTPAction(email)"
  S->>DB: "Verify email === personal_info.email"
  S->>DB: "Store 6-digit OTP (10m expiry)"
  S->>R: "Send OTP email"
  A->>S: "2. loginAdminAction(email, emailOTP, totpToken)"
  S->>DB: "Verify & delete OTP"
  S->>S: "Verify TOTP via speakeasy"
  S-->>A: "Set HttpOnly HMAC-SHA256 admin_session cookie (24h)"
```

## 3. Project Structure

```text
src/
├── proxy.ts                         # Route protection for /admin/* using HMAC session verification
├── app/
│   ├── page.tsx                     # Homepage (Hero, Beliefs, About, Skills, Curated Projects, Experience, Education, Achievements, Contact)
│   ├── layout.tsx                   # Root layout, metadata/OG, ThemeProvider, AdminProvider, HeaderStack, Footer
│   ├── globals.css                  # Design tokens (dark/light CSS variables) & utility classes
│   ├── about/ skills/ projects/     # Dedicated public portfolio pages
│   ├── experience/ education/       # Career & academic detail pages
│   ├── achievements/ blog/ contact/ # Certificates, Markdown blog, and contact page
│   ├── tools/                       # Client-side image & PDF utilities
│   ├── admin/
│   │   ├── page.tsx                 # 3-step Admin Login (Email -> Email OTP -> TOTP)
│   │   ├── setup/                   # Initial TOTP QR setup UI
│   │   ├── builder/                 # Resume/Portfolio visual builder
│   │   ├── download/                # Admin CV/Resume PDF builder & download
│   │   └── dashboard/               # Protected Admin CMS routes (profile, skills, projects, experience, education, achievements, blog, messages, settings)
│   └── api/
│       ├── contact/route.ts         # Validates & stores messages in Supabase + sends Resend email
│       ├── resume/route.ts          # Serves generated/stored CV PDF
│       ├── totp/route.ts            # Verifies TOTP step-up session
│       └── admin/                   # TOTP setup & verification endpoints
├── components/
│   ├── admin/                       # AdminLayout, AdminProvider, AdminOverlay, EditableSection
│   ├── layout/                      # HeaderStack, Navbar, Footer (homepage notebook scoped), SmoothScroll
│   ├── sections/                    # Hero, ContactForm, StackedBeliefs, AwardsList
│   └── ui/                          # InteractiveProjectMockups (curated 6 + expand), ThemeToggle, ScrollReveal, etc.
├── data/
│   └── portfolio.ts                 # Server-side data fetchers (Supabase + GitHub API + static fallbacks)
├── lib/
│   ├── supabase.ts                  # Browser anon client + server-only service_role createAdminClient()
│   ├── session.ts                   # Web Crypto HMAC-SHA256 signed admin session tokens
│   ├── admin-actions.ts             # Server actions guarded by requireAdmin()
│   ├── totp.ts                      # Speakeasy TOTP generation & verification
│   └── upload.ts                    # Client upload helper calling uploadAdminAsset()
└── types/
    └── index.ts                     # Shared TypeScript interfaces
```

---

## 4. Security Model

### Authentication & Session Management
- **Login Flow:** Authorized admin email (matched against `personal_info.email`) → 6-digit Email OTP stored in `auth_otps` (10-minute expiry, deleted after use) → 6-digit TOTP verification via `speakeasy`.
- **Signed Session Cookie:** `admin_session` is an `httpOnly`, `sameSite: lax` cookie containing `admin.<expiry>.<hmac_sha256_signature>`. Both `src/proxy.ts` and `requireAdmin()` verify the signature and expiration using constant-time comparison.
- **Server-Side Authorization:** Every mutating and sensitive read server action (`updatePersonalInfo`, `createProject`, `getAllAdminData`, `getInboxMessages`, `uploadAdminAsset`, blog/achievement/skill/education/experience CRUD) calls `await requireAdmin()`.
- **Upload & Contact Validation:** `uploadAdminAsset` restricts uploads to allowed image/PDF MIME types and ≤ 5 MB. `/api/contact` validates email format and field lengths.

---

## 5. Database & Row Level Security (RLS)

All 12 tables in Supabase have RLS enabled via `supabase_rls_complete.sql`:

| Table | `anon` / Public Access | `service_role` (Server) | Purpose |
| :--- | :--- | :--- | :--- |
| `personal_info` | **Blocked** | Full access | Profile, email, `totp_secret` |
| `auth_otps` | **Blocked** | Full access | Temporary email login OTP codes |
| `messages` | **Blocked** | Full access | Visitor contact form submissions |
| `site_settings` | **Blocked** | Full access | CMS site copy & feature flags |
| `blog_posts` | `SELECT` where `published = true` | Full access | Public articles (drafts hidden) |
| `projects` | `SELECT` only | Full access | Portfolio projects |
| `achievements` | `SELECT` only | Full access | Awards & certificates |
| `experiences` | `SELECT` only | Full access | Career & competition milestones |
| `education` | `SELECT` only | Full access | Academic history |
| `skill_categories` | `SELECT` only | Full access | Skill groupings |
| `skills` | `SELECT` only | Full access | Individual skills |
| `social_links` | `SELECT` only | Full access | Social & developer profiles |

---

## 6. Production Deployment Checklist (Vercel)

1. Ensure all variables in `.env.local.example` are configured in **Vercel → Project Settings → Environment Variables** (especially `RESEND_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `TOTP_SECRET`, and `ADMIN_SESSION_SECRET`).
2. Run `supabase_rls_complete.sql` in **Supabase Dashboard → SQL Editor**.
3. Verify `npx tsc --noEmit` and `npm run build` pass before pushing.
