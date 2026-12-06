/*
# SkillBridge Stage 2-5: learning platform schema

1. New Tables
- profiles: one row per registered user (id matches auth user id) with full name and role (student, trainer, admin).
- enrolments: a student's enrolment in a course, with status and completion date. One enrolment per user per course.
- modules: course modules, ordered.
- lessons: lessons inside modules (video or text), ordered.
- lesson_progress: which lessons a student has completed.
- assessments: quizzes and assignments attached to courses/modules.
- quiz_questions: multiple-choice questions with the correct answer stored server-side.
- submissions: student quiz/assignment submissions with score, feedback and status.
- certificates: issued certificates with unique certificate numbers.
- opportunities: jobs, internships, attachments, graduate and freelance listings.
- transactions: payment records with status pending/verified/failed.

2. Modified Tables
- trainers: adds nullable user_id linking a trainer profile to a login account.

3. Security
- RLS enabled on every new table with role-appropriate policies.
- Students read their own data only; trainers manage their own courses; admins manage the platform.
- Quiz correct answers are never readable by students; grading happens server-side via RPC.
- Public certificate verification exposes only name, course, date and validity.

4. Functions
- is_admin(), is_trainer(), is_trainer_for(course), is_enrolled(course): permission helpers.
- get_quiz(assessment), submit_quiz(assessment, answers): student-safe quiz delivery and server-side grading.
- maybe_issue_certificate(course): issues a certificate when requirements are met.
- verify_certificate(number): public certificate verification.
- handle_new_user(): trigger creating a student profile on signup.
- enforce_role_change(): trigger preventing non-admins from changing roles.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student','trainer','admin')),
  country text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE trainers ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES profiles(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS enrolments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','completed','cancelled')),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  UNIQUE (user_id, course_id)
);

CREATE TABLE IF NOT EXISTS modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title text NOT NULL,
  summary text,
  position integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id uuid NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  title text NOT NULL,
  lesson_type text NOT NULL DEFAULT 'text' CHECK (lesson_type IN ('video','text')),
  video_url text,
  content text,
  position integer NOT NULL DEFAULT 0,
  duration_minutes integer NOT NULL DEFAULT 10
);

CREATE TABLE IF NOT EXISTS lesson_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  module_id uuid REFERENCES modules(id) ON DELETE CASCADE,
  title text NOT NULL,
  type text NOT NULL CHECK (type IN ('quiz','assignment')),
  description text,
  pass_score integer NOT NULL DEFAULT 60,
  position integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  question text NOT NULL,
  options jsonb NOT NULL DEFAULT '[]'::jsonb,
  correct_index integer NOT NULL DEFAULT 0,
  position integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  score numeric,
  feedback text,
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','graded')),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  graded_at timestamptz
);

CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  certificate_number text NOT NULL UNIQUE,
  issued_at timestamptz NOT NULL DEFAULT now(),
  revoked boolean NOT NULL DEFAULT false,
  UNIQUE (user_id, course_id)
);

CREATE TABLE IF NOT EXISTS opportunities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  organisation text NOT NULL,
  opportunity_type text NOT NULL CHECK (opportunity_type IN ('job','internship','attachment','graduate','freelance')),
  country text NOT NULL,
  city text,
  arrangement text NOT NULL DEFAULT 'remote' CHECK (arrangement IN ('remote','hybrid','on-site')),
  description text NOT NULL,
  requirements jsonb NOT NULL DEFAULT '[]'::jsonb,
  compensation text,
  currency text NOT NULL DEFAULT 'KES',
  deadline date,
  apply_instructions text,
  apply_url text,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  course_id uuid REFERENCES courses(id) ON DELETE SET NULL,
  amount numeric NOT NULL,
  currency text NOT NULL DEFAULT 'KES',
  method text NOT NULL DEFAULT 'mpesa',
  reference text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','verified','failed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION is_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin');
$$;

CREATE OR REPLACE FUNCTION is_trainer() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM trainers WHERE user_id = auth.uid());
$$;

CREATE OR REPLACE FUNCTION is_trainer_for(p_course_id uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM trainers t
    JOIN courses c ON c.trainer_id = t.id
    WHERE t.user_id = auth.uid() AND c.id = p_course_id
  );
$$;

CREATE OR REPLACE FUNCTION is_enrolled(p_course_id uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM enrolments
    WHERE user_id = auth.uid() AND course_id = p_course_id AND status <> 'cancelled'
  );
$$;

REVOKE EXECUTE ON FUNCTION is_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION is_trainer() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION is_trainer_for(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION is_enrolled(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION is_trainer() TO authenticated;
GRANT EXECUTE ON FUNCTION is_trainer_for(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION is_enrolled(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION handle_new_user() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO profiles (id, full_name, role)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), 'student');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user();

CREATE OR REPLACE FUNCTION enforce_role_change() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.role <> OLD.role AND NOT is_admin() THEN
    RAISE EXCEPTION 'Only administrators can change roles';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_role_guard ON profiles;
CREATE TRIGGER profiles_role_guard
BEFORE UPDATE ON profiles
FOR EACH ROW EXECUTE FUNCTION enforce_role_change();

CREATE OR REPLACE FUNCTION get_quiz(p_assessment_id uuid)
RETURNS TABLE (id uuid, question text, options jsonb, question_position integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT q.id, q.question, q.options, q.position
  FROM quiz_questions q
  WHERE q.assessment_id = p_assessment_id
    AND is_enrolled((SELECT course_id FROM assessments WHERE id = p_assessment_id))
  ORDER BY q.position;
$$;

CREATE OR REPLACE FUNCTION submit_quiz(p_assessment_id uuid, p_answers jsonb)
RETURNS TABLE (score numeric, passed boolean)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_course_id uuid;
  v_total integer;
  v_correct integer := 0;
  v_score numeric;
  q record;
  v_pass integer;
BEGIN
  SELECT course_id, pass_score INTO v_course_id, v_pass
  FROM assessments WHERE id = p_assessment_id AND type = 'quiz';
  IF v_course_id IS NULL THEN
    RAISE EXCEPTION 'Assessment not found';
  END IF;
  IF NOT is_enrolled(v_course_id) THEN
    RAISE EXCEPTION 'You are not enrolled in this course';
  END IF;

  SELECT count(*) INTO v_total FROM quiz_questions WHERE assessment_id = p_assessment_id;
  FOR q IN SELECT * FROM quiz_questions WHERE assessment_id = p_assessment_id LOOP
    IF (p_answers ->> q.id::text)::int = q.correct_index THEN
      v_correct := v_correct + 1;
    END IF;
  END LOOP;

  v_score := CASE WHEN v_total > 0 THEN round(v_correct * 100.0 / v_total) ELSE 0 END;

  INSERT INTO submissions (assessment_id, user_id, answers, score, status, graded_at)
  VALUES (p_assessment_id, auth.uid(), p_answers, v_score, 'graded', now());

  PERFORM maybe_issue_certificate(v_course_id);

  RETURN QUERY SELECT v_score, (v_score >= v_pass);
END;
$$;

REVOKE EXECUTE ON FUNCTION submit_quiz(uuid, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION submit_quiz(uuid, jsonb) TO authenticated;

CREATE OR REPLACE FUNCTION maybe_issue_certificate(p_course_id uuid)
RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_lessons integer;
  v_done integer;
  v_quizzes integer;
  v_passed integer;
  v_cert text;
BEGIN
  IF NOT is_enrolled(p_course_id) THEN
    RETURN NULL;
  END IF;

  SELECT count(*) INTO v_lessons
  FROM lessons l JOIN modules m ON m.id = l.module_id
  WHERE m.course_id = p_course_id;

  SELECT count(*) INTO v_done
  FROM lesson_progress lp
  JOIN lessons l ON l.id = lp.lesson_id
  JOIN modules m ON m.id = l.module_id
  WHERE m.course_id = p_course_id AND lp.user_id = auth.uid();

  SELECT count(*) INTO v_quizzes
  FROM assessments WHERE course_id = p_course_id AND type = 'quiz';

  SELECT count(*) INTO v_passed
  FROM submissions s
  JOIN assessments a ON a.id = s.assessment_id
  WHERE a.course_id = p_course_id AND a.type = 'quiz'
    AND s.user_id = auth.uid()
    AND s.score >= (SELECT pass_score FROM assessments WHERE id = s.assessment_id);

  IF v_quizzes > 0 AND v_passed < v_quizzes THEN
    RETURN NULL;
  END IF;
  IF v_done < v_lessons THEN
    RETURN NULL;
  END IF;

  INSERT INTO certificates (user_id, course_id, certificate_number)
  VALUES (auth.uid(), p_course_id, 'SB-' || upper(substr(encode(gen_random_uuid(), 'hex'), 1, 4)) || '-' || upper(substr(encode(gen_random_uuid(), 'hex'), 1, 4)) || '-' || upper(substr(encode(gen_random_uuid(), 'hex'), 1, 4)))
  ON CONFLICT (user_id, course_id) DO NOTHING
  RETURNING certificate_number INTO v_cert;

  IF v_cert IS NOT NULL THEN
    UPDATE enrolments SET status = 'completed', completed_at = now()
    WHERE user_id = auth.uid() AND course_id = p_course_id;
  END IF;

  RETURN v_cert;
END;
$$;

REVOKE EXECUTE ON FUNCTION maybe_issue_certificate(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION maybe_issue_certificate(uuid) TO authenticated;

CREATE OR REPLACE FUNCTION verify_certificate(p_number text)
RETURNS TABLE (full_name text, course_title text, issued_at timestamptz, valid boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.full_name, c.title, cert.issued_at, NOT cert.revoked
  FROM certificates cert
  JOIN profiles p ON p.id = cert.user_id
  JOIN courses c ON c.id = cert.course_id
  WHERE cert.certificate_number = upper(trim(p_number));
$$;

REVOKE EXECUTE ON FUNCTION verify_certificate(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION verify_certificate(text) TO anon, authenticated;

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrolments ENABLE ROW LEVEL SECURITY;
ALTER TABLE modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON profiles TO authenticated;
GRANT SELECT ON trainers TO authenticated;
GRANT SELECT, INSERT, UPDATE ON enrolments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON modules TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON lessons TO authenticated;
GRANT SELECT, INSERT, DELETE ON lesson_progress TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON assessments TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON quiz_questions TO authenticated;
GRANT SELECT, INSERT, UPDATE ON submissions TO authenticated;
GRANT SELECT ON certificates TO authenticated;
GRANT SELECT ON opportunities TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON transactions TO authenticated;

DROP POLICY IF EXISTS "read own or admin" ON profiles;
CREATE POLICY "read own or admin" ON profiles FOR SELECT TO authenticated
USING (id = auth.uid() OR is_admin());
DROP POLICY IF EXISTS "insert own" ON profiles;
CREATE POLICY "insert own" ON profiles FOR INSERT TO authenticated
WITH CHECK (id = auth.uid());
DROP POLICY IF EXISTS "update own or admin" ON profiles;
CREATE POLICY "update own or admin" ON profiles FOR UPDATE TO authenticated
USING (id = auth.uid() OR is_admin()) WITH CHECK (id = auth.uid() OR is_admin());

DROP POLICY IF EXISTS "enrolments read" ON enrolments;
CREATE POLICY "enrolments read" ON enrolments FOR SELECT TO authenticated
USING (user_id = auth.uid() OR is_admin() OR is_trainer_for(course_id));
DROP POLICY IF EXISTS "enrolments insert own" ON enrolments;
CREATE POLICY "enrolments insert own" ON enrolments FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());
DROP POLICY IF EXISTS "enrolments update own" ON enrolments;
CREATE POLICY "enrolments update own" ON enrolments FOR UPDATE TO authenticated
USING (user_id = auth.uid() OR is_admin()) WITH CHECK (user_id = auth.uid() OR is_admin());

DROP POLICY IF EXISTS "modules read" ON modules;
CREATE POLICY "modules read" ON modules FOR SELECT TO authenticated
USING (
  is_admin()
  OR is_trainer_for(course_id)
  OR EXISTS (SELECT 1 FROM courses c WHERE c.id = course_id AND c.is_published)
);
DROP POLICY IF EXISTS "modules write" ON modules;
CREATE POLICY "modules write" ON modules FOR INSERT TO authenticated
WITH CHECK (is_admin() OR is_trainer_for(course_id));
DROP POLICY IF EXISTS "modules update" ON modules;
CREATE POLICY "modules update" ON modules FOR UPDATE TO authenticated
USING (is_admin() OR is_trainer_for(course_id)) WITH CHECK (is_admin() OR is_trainer_for(course_id));
DROP POLICY IF EXISTS "modules delete" ON modules;
CREATE POLICY "modules delete" ON modules FOR DELETE TO authenticated
USING (is_admin() OR is_trainer_for(course_id));

DROP POLICY IF EXISTS "lessons read" ON lessons;
CREATE POLICY "lessons read" ON lessons FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM modules m JOIN courses c ON c.id = m.course_id
    WHERE m.id = module_id AND (c.is_published OR is_admin() OR is_trainer_for(c.id))
  )
);
DROP POLICY IF EXISTS "lessons write" ON lessons;
CREATE POLICY "lessons write" ON lessons FOR INSERT TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM modules m WHERE m.id = module_id AND (is_admin() OR is_trainer_for(m.course_id))
  )
);
DROP POLICY IF EXISTS "lessons update" ON lessons;
CREATE POLICY "lessons update" ON lessons FOR UPDATE TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM modules m WHERE m.id = module_id AND (is_admin() OR is_trainer_for(m.course_id))
  )
);
DROP POLICY IF EXISTS "lessons delete" ON lessons;
CREATE POLICY "lessons delete" ON lessons FOR DELETE TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM modules m WHERE m.id = module_id AND (is_admin() OR is_trainer_for(m.course_id))
  )
);

DROP POLICY IF EXISTS "progress read own" ON lesson_progress;
CREATE POLICY "progress read own" ON lesson_progress FOR SELECT TO authenticated
USING (user_id = auth.uid());
DROP POLICY IF EXISTS "progress insert own" ON lesson_progress;
CREATE POLICY "progress insert own" ON lesson_progress FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());
DROP POLICY IF EXISTS "progress delete own" ON lesson_progress;
CREATE POLICY "progress delete own" ON lesson_progress FOR DELETE TO authenticated
USING (user_id = auth.uid());

DROP POLICY IF EXISTS "assessments read" ON assessments;
CREATE POLICY "assessments read" ON assessments FOR SELECT TO authenticated
USING (is_admin() OR is_trainer_for(course_id) OR is_enrolled(course_id));
DROP POLICY IF EXISTS "assessments write" ON assessments;
CREATE POLICY "assessments write" ON assessments FOR INSERT TO authenticated
WITH CHECK (is_admin() OR is_trainer_for(course_id));
DROP POLICY IF EXISTS "assessments update" ON assessments;
CREATE POLICY "assessments update" ON assessments FOR UPDATE TO authenticated
USING (is_admin() OR is_trainer_for(course_id)) WITH CHECK (is_admin() OR is_trainer_for(course_id));
DROP POLICY IF EXISTS "assessments delete" ON assessments;
CREATE POLICY "assessments delete" ON assessments FOR DELETE TO authenticated
USING (is_admin() OR is_trainer_for(course_id));

DROP POLICY IF EXISTS "questions trainer admin" ON quiz_questions;
CREATE POLICY "questions trainer admin" ON quiz_questions FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM assessments a WHERE a.id = assessment_id AND (is_admin() OR is_trainer_for(a.course_id))
  )
);
DROP POLICY IF EXISTS "questions insert" ON quiz_questions;
CREATE POLICY "questions insert" ON quiz_questions FOR INSERT TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM assessments a WHERE a.id = assessment_id AND (is_admin() OR is_trainer_for(a.course_id))
  )
);
DROP POLICY IF EXISTS "questions update" ON quiz_questions;
CREATE POLICY "questions update" ON quiz_questions FOR UPDATE TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM assessments a WHERE a.id = assessment_id AND (is_admin() OR is_trainer_for(a.course_id))
  )
);
DROP POLICY IF EXISTS "questions delete" ON quiz_questions;
CREATE POLICY "questions delete" ON quiz_questions FOR DELETE TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM assessments a WHERE a.id = assessment_id AND (is_admin() OR is_trainer_for(a.course_id))
  )
);

DROP POLICY IF EXISTS "submissions read" ON submissions;
CREATE POLICY "submissions read" ON submissions FOR SELECT TO authenticated
USING (
  user_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM assessments a WHERE a.id = assessment_id AND (is_admin() OR is_trainer_for(a.course_id))
  )
);
DROP POLICY IF EXISTS "submissions insert own" ON submissions;
CREATE POLICY "submissions insert own" ON submissions FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());
DROP POLICY IF EXISTS "submissions grade" ON submissions;
CREATE POLICY "submissions grade" ON submissions FOR UPDATE TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM assessments a WHERE a.id = assessment_id AND (is_admin() OR is_trainer_for(a.course_id))
  )
) WITH CHECK (
  EXISTS (
    SELECT 1 FROM assessments a WHERE a.id = assessment_id AND (is_admin() OR is_trainer_for(a.course_id))
  )
);

DROP POLICY IF EXISTS "certificates read" ON certificates;
CREATE POLICY "certificates read" ON certificates FOR SELECT TO authenticated
USING (user_id = auth.uid() OR is_admin());
DROP POLICY IF EXISTS "certificates admin update" ON certificates;
CREATE POLICY "certificates admin update" ON certificates FOR UPDATE TO authenticated
USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "opportunities public read" ON opportunities;
CREATE POLICY "opportunities public read" ON opportunities FOR SELECT TO anon, authenticated
USING (is_published = true OR is_admin());
DROP POLICY IF EXISTS "opportunities admin insert" ON opportunities;
CREATE POLICY "opportunities admin insert" ON opportunities FOR INSERT TO authenticated
WITH CHECK (is_admin());
DROP POLICY IF EXISTS "opportunities admin update" ON opportunities;
CREATE POLICY "opportunities admin update" ON opportunities FOR UPDATE TO authenticated
USING (is_admin()) WITH CHECK (is_admin());
DROP POLICY IF EXISTS "opportunities admin delete" ON opportunities;
CREATE POLICY "opportunities admin delete" ON opportunities FOR DELETE TO authenticated
USING (is_admin());

DROP POLICY IF EXISTS "transactions read" ON transactions;
CREATE POLICY "transactions read" ON transactions FOR SELECT TO authenticated
USING (user_id = auth.uid() OR is_admin());
DROP POLICY IF EXISTS "transactions insert own" ON transactions;
CREATE POLICY "transactions insert own" ON transactions FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());
DROP POLICY IF EXISTS "transactions admin update" ON transactions;
CREATE POLICY "transactions admin update" ON transactions FOR UPDATE TO authenticated
USING (is_admin()) WITH CHECK (is_admin());
