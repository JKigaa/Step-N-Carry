import { useEffect, useState } from "react";
import { LayoutDashboard, Trophy } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { STUDENT_LINKS } from "@/pages/student/dashboard";
import { supabase } from "@/lib/supabase";

interface ResultRow {
  id: string;
  score: number | null;
  status: string;
  submitted_at: string;
  feedback: string | null;
  assessment_title: string;
  pass_score: number;
  course_title: string;
}

export function ResultsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<ResultRow[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = "Results - SkillBridge";
    (async () => {
      const { data, error: err } = await supabase
        .from("submissions")
        .select("id, score, status, submitted_at, feedback, assessments(title, pass_score, courses(title))")
        .order("submitted_at", { ascending: false });
      if (err) { setError(true); setRows([]); return; }
      setRows(
        (data ?? []).map((d: any) => ({
          id: d.id, score: d.score, status: d.status, submitted_at: d.submitted_at, feedback: d.feedback,
          assessment_title: d.assessments?.title ?? "", pass_score: d.assessments?.pass_score ?? 60,
          course_title: d.assessments?.courses?.title ?? "",
        }))
      );
    })();
  }, []);

  return (
    <PortalGuard navigate={navigate} allowed={["student", "trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={STUDENT_LINKS} title="Student Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Results</h1>
          <p className="mt-1.5 text-muted-foreground">Your submission history, scores and trainer feedback.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading results...</p>}
          {error && <p className="mt-8 text-sm text-destructive">We could not load results. Please refresh.</p>}
          {rows !== null && !error && rows.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <p className="font-medium">No submissions yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">When you take a quiz or submit an assignment, results appear here.</p>
            </div>
          )}

          <div className="mt-8 space-y-4">
            {rows?.map((r) => {
              const passed = r.score !== null && r.score >= r.pass_score;
              return (
                <div key={r.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{r.course_title}</p>
                      <p className="mt-1 font-semibold">{r.assessment_title}</p>
                    </div>
                    <div className="text-right">
                      <p className={"text-2xl font-extrabold " + (passed ? "text-teal-700" : "text-destructive")}>
                        {r.score === null ? "Pending" : r.score + "%"}
                      </p>
                      <p className="text-xs text-muted-foreground">Pass mark {r.pass_score}%</p>
                    </div>
                  </div>
                  {r.feedback && (
                    <p className="mt-3 rounded-xl bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Trainer feedback:</span> {r.feedback}
                    </p>
                  )}
                  <p className="mt-3 text-xs text-muted-foreground">
                    Submitted {new Date(r.submitted_at).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}

export const _icons = { LayoutDashboard, Trophy };
