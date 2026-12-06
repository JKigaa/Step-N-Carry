import { useEffect, useState } from "react";
import { GraduationCap, LayoutDashboard } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { STUDENT_LINKS } from "@/pages/student/dashboard";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

interface AssessmentRow {
  id: string;
  title: string;
  type: string;
  description: string | null;
  pass_score: number;
  course_title: string;
  course_slug: string;
}

export function AssessmentsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<AssessmentRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Assessments - SkillBridge";
    (async () => {
      const { data: enrolments } = await supabase.from("enrolments").select("course_id").neq("status", "cancelled");
      if (!enrolments || enrolments.length === 0) { setRows([]); return; }
      const courseIds = enrolments.map((e) => e.course_id);
      const { data, error: err } = await supabase
        .from("assessments")
        .select("id, title, type, description, pass_score, courses(title, slug)")
        .in("course_id", courseIds)
        .order("position");
      if (err) { setError(err.message); setRows([]); return; }
      setRows(
        (data ?? []).map((d: any) => ({
          id: d.id, title: d.title, type: d.type, description: d.description, pass_score: d.pass_score,
          course_title: d.courses?.title ?? "", course_slug: d.courses?.slug ?? "",
        }))
      );
    })();
  }, []);

  return (
    <PortalGuard navigate={navigate} allowed={["student", "trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={STUDENT_LINKS} title="Student Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Assessments</h1>
          <p className="mt-1.5 text-muted-foreground">Quizzes and assignments for the courses you are enrolled in.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading assessments...</p>}
          {error && <p className="mt-8 text-sm text-destructive">We could not load assessments. Please refresh.</p>}
          {rows !== null && !error && rows.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <p className="font-medium">No assessments yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">Assessments appear here when your trainers publish them.</p>
            </div>
          )}

          <div className="mt-8 space-y-4">
            {rows?.map((a) => (
              <div key={a.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                    {a.type === "quiz" ? "Quiz" : "Assignment"} · {a.course_title}
                  </p>
                  <p className="mt-1.5 font-semibold">{a.title}</p>
                  {a.description && <p className="mt-1 max-w-xl text-sm text-muted-foreground">{a.description}</p>}
                  <p className="mt-2 text-xs text-muted-foreground">Pass mark: {a.pass_score}%</p>
                </div>
                <Button className="mt-4 shrink-0 sm:mt-0" onClick={() => navigate(`/learn/${a.course_slug}?assessment=${a.id}`)}>
                  {a.type === "quiz" ? "Take quiz" : "Open assignment"}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}

export const _icons = { GraduationCap, LayoutDashboard };
