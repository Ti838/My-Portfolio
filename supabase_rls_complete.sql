-- ══════════════════════════════════════════════════════════════════════════════
--  Timon Biswas Portfolio — Complete RLS & Schema Hardening Script
--  Run this in your Supabase SQL Editor to enable Row Level Security on ALL tables
-- ══════════════════════════════════════════════════════════════════════════════

-- Ensure missing columns exist
ALTER TABLE personal_info ADD COLUMN IF NOT EXISTS resume_url TEXT DEFAULT '';

-- 1. Enable RLS on all tables
ALTER TABLE personal_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE auth_otps ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- 2. Drop existing policies (idempotent re-run)
DROP POLICY IF EXISTS "Public read projects" ON projects;
DROP POLICY IF EXISTS "Public read achievements" ON achievements;
DROP POLICY IF EXISTS "Public read experiences" ON experiences;
DROP POLICY IF EXISTS "Public read education" ON education;
DROP POLICY IF EXISTS "Public read skill_categories" ON skill_categories;
DROP POLICY IF EXISTS "Public read skills" ON skills;
DROP POLICY IF EXISTS "Public read social_links" ON social_links;
DROP POLICY IF EXISTS "Public read published blog_posts" ON blog_posts;

-- 3. Public Read-Only Policies (Portfolio display data; writes require service_role)
CREATE POLICY "Public read projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read achievements"
  ON achievements FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read experiences"
  ON experiences FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read education"
  ON education FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read skill_categories"
  ON skill_categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read skills"
  ON skills FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read social_links"
  ON social_links FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read published blog_posts"
  ON blog_posts FOR SELECT
  TO anon, authenticated
  USING (published = true);

-- 4. Private Tables (NO public/anon policies = completely locked down; server uses service_role):
--    - personal_info (contains totp_secret / admin_password / email)
--    - auth_otps     (contains login OTP codes)
--    - messages      (contains private visitor contact submissions)
--    - site_settings (managed exclusively via admin server actions)
