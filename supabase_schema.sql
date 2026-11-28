-- ══════════════════════════════════════════════════════════════
--  Timon Biswas Portfolio – Full Database Schema
--  Run this ONCE in your Supabase SQL Editor
-- ══════════════════════════════════════════════════════════════

-- 1. Personal Info (Single Row)
CREATE TABLE IF NOT EXISTS personal_info (
  id             INT PRIMARY KEY DEFAULT 1,
  name           TEXT NOT NULL DEFAULT 'Timon Biswas',
  tagline        TEXT DEFAULT 'CSE Student & AI Enthusiast',
  admin_password TEXT,
  totp_secret    TEXT,
  bio            TEXT,
  bio_extended   TEXT,
  location       TEXT DEFAULT 'Dhaka, Bangladesh',
  email          TEXT DEFAULT 'timonbiswas33@gmail.com',
  phone          TEXT DEFAULT '+8801779976858',
  profile_image  TEXT DEFAULT '/images/profile.jpg',
  logo_image     TEXT DEFAULT '/images/logo.png',
  university     TEXT DEFAULT 'SMUCT',
  student_id     TEXT DEFAULT '241071015',
  batch          TEXT DEFAULT '34th',
  stats          JSONB DEFAULT '{"certificates":"4+","icpc_rank":"Honorable Mention","languages":"Java/C++/PHP","projects":"14+"}',
  announcement   JSONB DEFAULT '{"text":"Open to opportunities!","link":"","active":true}',
  updated_at     TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT one_row CHECK (id = 1)
);

-- Seed initial row
INSERT INTO personal_info (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 2. Skill Categories
CREATE TABLE IF NOT EXISTS skill_categories (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Projects
CREATE TABLE IF NOT EXISTS projects (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  slug         TEXT UNIQUE,
  description  TEXT,
  tags         TEXT[] DEFAULT '{}', -- Renamed from tech_stack to tags to match dashboard
  github_url   TEXT DEFAULT '',
  live_url     TEXT DEFAULT '',
  image_url    TEXT DEFAULT '',
  featured     BOOLEAN DEFAULT FALSE,
  status       TEXT DEFAULT 'completed',
  category_id  UUID REFERENCES skill_categories(id) ON DELETE SET NULL,
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Achievements / Certificates
CREATE TABLE IF NOT EXISTS achievements (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  description  TEXT,
  image_url    TEXT DEFAULT '',
  category     TEXT DEFAULT 'Award',
  date         DATE,
  issuer       TEXT,
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Experiences
CREATE TABLE IF NOT EXISTS experiences (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  type         TEXT DEFAULT 'Part-time',
  duration     TEXT,
  description  TEXT,
  tags         TEXT[] DEFAULT '{}',
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Education
CREATE TABLE IF NOT EXISTS education (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution  TEXT NOT NULL,
  degree       TEXT,
  field        TEXT,
  duration     TEXT,
  logo_url     TEXT DEFAULT '',
  url          TEXT DEFAULT '',
  details      TEXT,
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Skills
CREATE TABLE IF NOT EXISTS skills (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  proficiency  INT DEFAULT 80, -- Changed from level to proficiency
  category_id  UUID REFERENCES skill_categories(id) ON DELETE CASCADE,
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Social Links
CREATE TABLE IF NOT EXISTS social_links (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label        TEXT NOT NULL,
  url          TEXT NOT NULL,
  icon         TEXT DEFAULT 'FiLink',
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Contact Messages (Inbox)
CREATE TABLE IF NOT EXISTS messages (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  subject      TEXT,
  message      TEXT NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Blog Posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         TEXT UNIQUE NOT NULL,
  title        TEXT NOT NULL,
  excerpt      TEXT,
  content      TEXT,
  cover_image  TEXT,
  tags         TEXT[] DEFAULT '{}',
  published    BOOLEAN DEFAULT FALSE,
  reading_time INT,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ══ Row Level Security (RLS) ══
ALTER TABLE personal_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Public read-only policies for non-sensitive portfolio tables
-- (personal_info, messages, auth_otps, site_settings remain locked to service_role only)
CREATE POLICY IF NOT EXISTS "Public read projects" ON projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY IF NOT EXISTS "Public read achievements" ON achievements FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY IF NOT EXISTS "Public read experiences" ON experiences FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY IF NOT EXISTS "Public read education" ON education FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY IF NOT EXISTS "Public read skill_categories" ON skill_categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY IF NOT EXISTS "Public read skills" ON skills FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY IF NOT EXISTS "Public read social_links" ON social_links FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY IF NOT EXISTS "Public read published blog_posts" ON blog_posts FOR SELECT TO anon, authenticated USING (published = true);
