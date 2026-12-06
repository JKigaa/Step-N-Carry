/*
# SkillBridge Stage 1: course catalogue schema

1. New Tables
- `course_categories`: extensible course categories (name, slug, description, icon).
- `trainers`: public trainer profiles (name, title, bio, country, avatar).
- `courses`: course catalogue entries with title, slug, description, learning outcomes, requirements, category, trainer, thumbnail, duration, level, price in KES, language, featured/published flags, rating and enrolment count.

2. Security
- RLS enabled on all three tables.
- Public read access (anon + authenticated) for categories, trainers, and published courses.
- No write policies yet: content management arrives with the admin portal in a later stage.

3. Notes
- Prices are stored as `price_kes` (Kenyan Shillings base currency). A price of 0 means the course is free.
- No currency conversion is performed; the column is named explicitly to keep future multi-currency support clean.
- Seeds are added in a separate migration.
*/

CREATE TABLE IF NOT EXISTS course_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text,
  icon text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS trainers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  title text,
  bio text,
  country text,
  avatar_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  outcomes jsonb NOT NULL DEFAULT '[]'::jsonb,
  requirements jsonb NOT NULL DEFAULT '[]'::jsonb,
  category_id uuid REFERENCES course_categories(id) ON DELETE SET NULL,
  trainer_id uuid REFERENCES trainers(id) ON DELETE SET NULL,
  thumbnail_url text,
  duration_hours numeric NOT NULL DEFAULT 0,
  level text NOT NULL DEFAULT 'Beginner' CHECK (level IN ('Beginner','Intermediate','Advanced')),
  price_kes numeric NOT NULL DEFAULT 0,
  language text NOT NULL DEFAULT 'English',
  is_featured boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT false,
  rating numeric(2,1) NOT NULL DEFAULT 4.5,
  students_count integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE course_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE trainers ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON course_categories, trainers, courses TO anon, authenticated;

DROP POLICY IF EXISTS "Public read categories" ON course_categories;
CREATE POLICY "Public read categories" ON course_categories FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public read trainers" ON trainers;
CREATE POLICY "Public read trainers" ON trainers FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public read published courses" ON courses;
CREATE POLICY "Public read published courses" ON courses FOR SELECT TO anon, authenticated USING (is_published = true);

CREATE INDEX IF NOT EXISTS courses_category_idx ON courses(category_id);
CREATE INDEX IF NOT EXISTS courses_published_idx ON courses(is_published);
