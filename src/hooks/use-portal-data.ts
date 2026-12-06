import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Course } from "@/lib/courses";

export interface Enrolment {
  id: string;
  status: "active" | "completed" | "cancelled";
  enrolled_at: string;
  completed_at: string | null;
  courses: Course;
}

export function useEnrolments() {
  const [enrolments, setEnrolments] = useState<Enrolment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    const { data, error: err } = await supabase
      .from("enrolments")
      .select("id, status, enrolled_at, completed_at, courses(id, title, slug, description, outcomes, requirements, category_id, trainer_id, thumbnail_url, duration_hours, level, price_kes, language, is_featured, is_published, rating, students_count)")
      .order("enrolled_at", { ascending: false });
    if (err) {
      setError(err.message);
    } else {
      setEnrolments((data ?? []).map((e: any) => ({ ...e, courses: e.courses as Course })));
      setError(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { enrolments, loading, error, refresh };
}

export async function enrolInCourse(courseId: string): Promise<{ error: string | null }> {
  const { error } = await supabase.from("enrolments").insert({ course_id: courseId, status: "active" });
  if (error) {
    if (error.code === "23505") return { error: null };
    return { error: "We could not complete the enrolment. Please try again." };
  }
  return { error: null };
}
