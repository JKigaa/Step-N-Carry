import { useEffect, useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { TRAINER_LINKS } from "@/pages/trainer/dashboard";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Row {
  id: string; score: number | null; status: string; submitted_at: string;
  answers: any;
  profiles: { full_name: string } | null;
  assessments: { title: string; type: string; pass_score: number; courses: { title: string } | null } | null;
}

export function TrainerGradingPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState(false);
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const { data, error: err } = await supabase
      .from("submissions")
      .select("id, score, status, submitted_at, answers, profiles(full_name), assessments(title, type, pass_score, courses(title))")
      .order("submitted_at", { ascending: false });
    if (err) { setError(true); setRows([]); return; }
    setRows((data ?? []).map((d: any) => ({
      id: d.id, score: d.score, status: d.status, submitted_at: d.submitted_at, answers: d.answers,
      profiles: d.profiles ? { full_name: d.profiles.full_name } : null,
      assessments: d.assessments ? {
        title: d.assessments.title, type: d.assessments.type, pass_score: d.assessments.pass_score,
        courses: d.assessments.courses ? { title: d.assessments.courses.title } : null,
      } : null,
    })));
  }

  useEffect(() => {
    document.title = "Grading - SkillBridge";
    load();
  }, []);

  async function grade(id: string) {
    setSaving(true);
    await supabase.from("submissions").update({
      score: Number(score), feedback: feedback || null, status: "graded", graded_at: new Date().toISOString(),
    }).eq("id", id);
    setSaving(false);
    await load();
  }

  return (
    <PortalGuard navigate={navigate} allowed={["trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={TRAINER_LINKS} accent="gold" title="Trainer Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Grading</h1>
          <p className="mt-1.5 text-muted-foreground">Review submissions, award scores and give feedback.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading submissions...</p>}
          {error && <p className="mt-8 text-sm text-destructive">We could not load submissions. Please refresh.</p>}
          {rows !== null && !error && rows.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <p className="font-medium">Nothing to grade yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">Submissions appear here when students complete assessments.</p>
            </div>
          )}

          <div className="mt-8 space-y-4">
            {rows?.map((r) => (
              <div key={r.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                      {r.assessments?.type === "quiz" ? "Quiz" : "Assignment"} · {r.assessments?.courses?.title ?? ""}
                    </p>
                    <p className="mt-1 font-semibold">{r.profiles?.full_name || "Student"} · {r.assessments?.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Submitted {new Date(r.submitted_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      {r.score !== null ? " · Scored " + r.score + "% (pass " + r.assessments?.pass_score + "%)" : ""}
                    </p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        onClick={() => { setScore(r.score !== null ? String(r.score) : ""); setFeedback(""); }}
                      >
                        {r.status === "graded" ? "Review" : "Grade"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Grade submission</DialogTitle></DialogHeader>
                      <div className="space-y-4">
                        <pre className="max-h-40 overflow-auto rounded-xl bg-muted/60 p-4 text-xs">
                          {JSON.stringify(r.answers, null, 2)}
                        </pre>
                        <div>
                          <p className="mb-1.5 text-sm font-medium">Score (%)</p>
                          <input
                            type="number" min="0" max="100" value={score}
                            onChange={(e) => setScore(e.target.value)}
                            className="w-full rounded-xl border border-input bg-background px-4 py-2.5"
                          />
                        </div>
                        <div>
                          <p className="mb-1.5 text-sm font-medium">Feedback</p>
                          <Textarea rows={4} value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="What was good, what to improve..." />
                        </div>
                        <Button className="w-full" disabled={saving || score === ""} onClick={() => grade(r.id)}>
                          {saving ? "Saving..." : "Save grade"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
