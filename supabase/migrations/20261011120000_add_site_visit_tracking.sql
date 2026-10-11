-- Visitor tracking: one row per unique visitor per day (Nairobi time).
-- Visitors are identified by a random id kept in their browser (no personal data).
-- The table is locked down by RLS with no policies; all access goes through the
-- two SECURITY DEFINER functions below.

CREATE TABLE IF NOT EXISTS public.site_visits (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  visitor_id  text NOT NULL CHECK (char_length(visitor_id) BETWEEN 8 AND 64),
  visit_date  date NOT NULL DEFAULT (now() AT TIME ZONE 'Africa/Nairobi')::date,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (visitor_id, visit_date)
);

CREATE INDEX IF NOT EXISTS site_visits_visit_date_idx ON public.site_visits (visit_date);

ALTER TABLE public.site_visits ENABLE ROW LEVEL SECURITY;

-- Called by the storefront (including signed-out visitors). Idempotent per day.
CREATE OR REPLACE FUNCTION public.record_site_visit(p_visitor_id text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_visitor_id IS NULL OR char_length(p_visitor_id) NOT BETWEEN 8 AND 64 THEN
    RETURN;
  END IF;

  INSERT INTO public.site_visits (visitor_id)
  VALUES (p_visitor_id)
  ON CONFLICT (visitor_id, visit_date) DO NOTHING;
END;
$$;

GRANT EXECUTE ON FUNCTION public.record_site_visit(text) TO anon, authenticated;

-- Unique visitors today / this month / this year. Admin-only.
CREATE OR REPLACE FUNCTION public.get_visitor_stats()
RETURNS TABLE (visitors_today bigint, visitors_month bigint, visitors_year bigint)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  today date := (now() AT TIME ZONE 'Africa/Nairobi')::date;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  RETURN QUERY
  SELECT
    COUNT(DISTINCT v.visitor_id) FILTER (WHERE v.visit_date = today),
    COUNT(DISTINCT v.visitor_id) FILTER (WHERE v.visit_date >= date_trunc('month', today)::date),
    COUNT(DISTINCT v.visitor_id)
  FROM public.site_visits v
  WHERE v.visit_date >= date_trunc('year', today)::date;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_visitor_stats() TO authenticated;
