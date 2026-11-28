# Timon Biswas — Portfolio & Admin CMS

Personal portfolio, full-stack Supabase CMS, CV/resume generator, blog, contact inbox, and client-side utilities built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

Live site: [https://timonbiswas.vercel.app](https://timonbiswas.vercel.app)

---

## Key Features

### Public Portfolio
- **Editorial Dark & Light Theme:** Theme-aware CSS variables (`--bg-primary`, `--bg-secondary`, `--border`, `--accent`) with `next-themes`.
- **Curated Homepage Projects Showcase:** Interactive 3D tilt mockups displaying 6 featured projects initially with search, category filters (`Web`, `Mobile`, `CLI & Backend`), an `Expand All` toggle, and a dedicated `/projects` archive.
- **Complete Content Pages:** `/about`, `/skills`, `/projects`, `/experience`, `/education`, `/achievements`, `/blog`, `/blog/[slug]`, `/contact`, and client-side `/tools` (Image Converter, Image Resizer, PDF Tools).
- **Real Data Synchronization:** Content is fetched server-side from Supabase (merging GitHub repositories for projects) with verified static fallbacks.

### Admin Panel (`/admin`)
- **Two-Factor Authentication:** Email OTP (via Resend + Supabase `auth_otps`) + Google Authenticator TOTP (`speakeasy`).
- **HMAC-Signed Session Cookies:** `admin_session` uses HMAC-SHA256 signed tokens with 24-hour expiration, verified in both `src/proxy.ts` and server actions (`requireAdmin()`).
- **Full CRUD Management:**
  - `/admin/dashboard` — Live overview counts and recent inbox messages
  - `/admin/dashboard/profile` — Personal info, bio, stats, and profile media
  - `/admin/dashboard/skills` — Skills and categories
  - `/admin/dashboard/projects` — Projects with Supabase Storage image uploads
  - `/admin/dashboard/experience` — Work and competitive programming milestones
  - `/admin/dashboard/education` — Academic background
  - `/admin/dashboard/achievements` — Awards and certificates with image uploads
  - `/admin/dashboard/blog` — Markdown blog posts with draft/publish workflow
  - `/admin/dashboard/messages` — Visitor contact inbox
  - `/admin/dashboard/settings` — Dynamic site settings
  - `/admin/download` — Resume/CV builder and PDF export
  - `/admin/builder` — Visual resume/portfolio builder

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 18, TypeScript 5
- **Styling & Motion:** Tailwind CSS 3, Framer Motion, Lenis Smooth Scroll
- **Database & Storage:** Supabase (PostgreSQL + Row Level Security + Storage)
- **Email & Auth:** Resend, Speakeasy (TOTP), Web Crypto HMAC-SHA256
- **PDF & Media:** `@react-pdf/renderer`, `jspdf`, `pdf-lib`, `sharp`, `qrcode`
- **Deployment:** Vercel

---

## Local Development & Database Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.local.example` to `.env.local` and fill in your Supabase, Resend, and TOTP secrets.

3. **Initialize Supabase Schema & RLS:**
   Run the SQL scripts in your **Supabase Dashboard → SQL Editor** in order:
   1. `supabase_schema.sql`
   2. `auth_otps.sql`
   3. `site_settings.sql`
   4. `supabase_rls_complete.sql` (enables Row Level Security across all 12 tables)

4. **Run locally or build:**
   ```bash
   npm run dev
   npx tsc --noEmit
   npm run build
   ```

---

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — System architecture, folder structure, security model, and RLS matrix.
- [.env.local.example](.env.local.example) — Required environment variables.
