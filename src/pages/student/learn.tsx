import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, FileText, PlayCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { fetchCourseBySlug, type Course } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface ModuleRow { id: string; title: string; summary: string | null; position: number }
interface LessonRow {
  id: string; module_id: string; title: string; lesson_type: "video" | "text";
  video_url: string | null; content: string | null; position: number; duration_minutes: number;
}

export function LearnPage({
  navigate,
  slug,
  assessmentId,
}: {
  navigate: (to: string) => void;
  slug: string;
  assessmentId?: string;
}) {
  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<ModuleRow[]>([]);
  const [lessons, setLessons] = useState<LessonRow[]>([]);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<"loading" | "error" | "denied" | "ready">("loading");
  const [currentId, setCurrentId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const c = await fetchCourseBySlug(slug);
        if (cancelled) return;
        if (!c) { setStatus("error"); return; }
        setCourse(c);

        const { data: enrol } = await supabase
          .from("enrolments").select("id").eq("course_id", c.id).neq("status", "cancelled").maybeSingle();
        if (cancelled) return;
        if (!enrol) { setStatus("denied"); return; }

        const [modsRes, progRes] = await Promise.all([
          supabase.from("modules").select("id, title, summary, position").eq("course_id", c.id).order("position"),
          supabase.from("lesson_progress").select("lesson_id"),
        ]);
        if (cancelled) return;
        const mods = (modsRes.data ?? []) as ModuleRow[];
        setModules(mods);
        setDone(new Set((progRes.data ?? []).map((p: any) => p.lesson_id)));

        const lessonRows: LessonRow[] = [];
        for (const m of mods) {
          const { data: ls } = await supabase
            .from("lessons").select("id, module_id, title, lesson_type, video_url, content, position, duration_minutes")
            .eq("module_id", m.id).order("position");
          lessonRows.push(...((ls ?? []) as LessonRow[]));
        }
        if (cancelled) return;
        setLessons(lessonRows);
        if (lessonRows.length > 0) setCurrentId(lessonRows[0].id);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => { cancelled = true; };
  }, [slug]);

  const current = lessons.find((l) => l.id === currentId) ?? null;
  const completedCount = lessons.filter((l) => done.has(l.id)).length;
  const pct = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;

  const flatIndex = current ? lessons.findIndex((l) => l.id === current.id) : -1;
  const prev = flatIndex > 0 ? lessons[flatIndex - 1] : null;
  const next = flatIndex >= 0 && flatIndex < lessons.length - 1 ? lessons[flatIndex + 1] : null;

  async function markComplete(lessonId: string) {
    if (done.has(lessonId)) {
      // move next
      if (next) setCurrentId(next.id);
      return;
    }
    const { error } = await supabase.from("lesson_progress").insert({ lesson_id: lessonId });
    if (error && error.code !== "23505") return;
    const newDone = new Set(done);
    newDone.add(lessonId);
    setDone(newDone);
    // check certificate eligibility after final lesson
    if (newDone.size === lessons.length && course) {
      await supabase.rpc("maybe_issue_certificate", { p_course_id: course.id });
    }
    if (next) setCurrentId(next.id);
  }

  if (status === "loading") return <p className="py-24 text-center text-muted-foreground">Loading your course...</p>;
  if (status === "error") {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Course not available</h1>
        <Button className="mt-6" onClick={() => navigate("/dashboard/courses")}>Back to my courses</Button>
      </div>
    );
  }
  if (status === "denied") {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Enrol to start learning</h1>
        <p className="mt-2 text-sm text-muted-foreground">This learning area is for enrolled students.</p>
        <Button className="mt-6" onClick={() => navigate(`/courses/${slug}`)}>View course and enrol</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-6 sm:p-8">
      <button onClick={() => navigate("/dashboard/courses")} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to my courses
      </button>
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl">{course?.title}</h1>
      <div className="mt-4 flex items-center gap-3">
        <Progress value={pct} className="h-2 flex-1" />
        <span className="text-sm font-medium text-muted-foreground">{pct}% complete</span>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Module list */}
        <aside className="space-y-6">
          {modules.map((m, mi) => {
            const mLessons = lessons.filter((l) => l.module_id === m.id);
            return (
              <div key={m.id}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Module {mi + 1}</p>
                <p className="mt-1 text-sm font-semibold">{m.title}</p>
                <ul className="mt-2 space-y-1">
                  {mLessons.map((l) => (
                    <li key={l.id}>
                      <button
                        onClick={() => setCurrentId(l.id)}
                        className={"flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm " + (l.id === currentId ? "bg-teal-50 font-medium text-teal-800" : "text-foreground/80 hover:bg-muted")}
                      >
                        {done.has(l.id)
                          ? <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                          : l.lesson_type === "video"
                            ? <PlayCircle className="h-4 w-4 shrink-0 text-muted-foreground" />
                            : <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />}
                        <span className="line-clamp-1">{l.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </aside>

        {/* Lesson viewer */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          {!current && <p className="text-muted-foreground">No lessons published yet.</p>}
          {current && (
            <>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                {current.lesson_type === "video" ? "Video lesson" : "Reading"} · {current.duration_minutes} min
              </p>
              <h2 className="mt-2 text-xl font-bold">{current.title}</h2>
              {current.lesson_type === "video" && current.video_url && (
                <video controls className="mt-5 w-full rounded-xl bg-black" src={current.video_url} />
              )}
              {current.content && (
                <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-foreground/90">{current.content}</div>
              )}
              <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                <Button variant="outline" disabled={!prev} onClick={() => prev && setCurrentId(prev.id)}>
                  <ChevronLeft className="mr-1 h-4 w-4" /> Previous
                </Button>
                <Button onClick={() => markComplete(current.id)} className={done.has(current.id) ? "" : ""}>
                  {done.has(current.id) ? "Completed" : "Mark complete and continue"}
                </Button>
                <Button variant="outline" disabled={!next} onClick={() => next && setCurrentId(next.id)}>
                  Next <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
