import { useEffect, useState } from "react";
import { ArrowLeft, BookOpen, FileText, ListPlus, PlayCircle, Plus, Trash2 } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { TRAINER_LINKS } from "@/pages/trainer/dashboard";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatDuration } from "@/lib/brand";

interface ModuleRow { id: string; title: string; position: number }
interface LessonRow {
  id: string; module_id: string; title: string; lesson_type: "video" | "text";
  video_url: string | null; content: string | null; position: number; duration_minutes: number;
}
interface AssessmentRow { id: string; title: string; type: string; pass_score: number }

export function TrainerCourseContentPage({
  navigate, path, courseId,
}: { navigate: (to: string) => void; path: string; courseId: string }) {
  const [courseTitle, setCourseTitle] = useState("");
  const [modules, setModules] = useState<ModuleRow[]>([]);
  const [lessons, setLessons] = useState<LessonRow[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [moduleTitle, setModuleTitle] = useState("");
  const [lessonOpen, setLessonOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [lForm, setLForm] = useState({ module_id: "", title: "", type: "video", video_url: "", content: "", duration_minutes: "10" });
  const [qForm, setQForm] = useState({ title: "", type: "quiz", pass_score: "70" });

  async function load() {
    const [cRes, mRes, lRes, aRes] = await Promise.all([
      supabase.from("courses").select("title").eq("id", courseId).single(),
      supabase.from("modules").select("id, title, position").eq("course_id", courseId).order("position"),
      supabase.from("lessons").select("id, module_id, title, lesson_type, video_url, content, position, duration_minutes").order("position"),
      supabase.from("assessments").select("id, title, type, pass_score").eq("course_id", courseId).order("title"),
    ]);
    if (cRes.error || mRes.error || lRes.error || aRes.error) { setError("Could not load the course. Check your connection."); return; }
    setCourseTitle(cRes.data.title);
    setModules(mRes.data);
    const moduleIds = new Set((mRes.data as { id: string }[]).map((m) => m.id));
    setLessons((lRes.data as LessonRow[]).filter((l) => moduleIds.has(l.module_id)));
    setAssessments(aRes.data);
  }
  useEffect(() => { document.title = "Course Content - SkillBridge"; load(); }, [courseId]);

  async function addModule() {
    if (!moduleTitle.trim()) return;
    setSaving(true);
    const { error: err } = await supabase.from("modules").insert({
      course_id: courseId, title: moduleTitle.trim(), position: modules.length + 1,
    });
    setSaving(false);
    if (err) { setError(err.message); return; }
    setModuleTitle(""); await load();
  }

  async function addLesson() {
    if (!lForm.module_id || !lForm.title.trim()) return;
    setSaving(true);
    const count = lessons.filter((l) => l.module_id === lForm.module_id).length;
    const { error: err } = await supabase.from("lessons").insert({
      module_id: lForm.module_id,
      title: lForm.title.trim(),
      lesson_type: lForm.type,
      video_url: lForm.type === "video" ? lForm.video_url.trim() || null : null,
      content: lForm.type === "text" ? lForm.content.trim() || null : null,
      position: count + 1,
      duration_minutes: Number(lForm.duration_minutes) || 10,
    });
    setSaving(false);
    if (err) { setError(err.message); return; }
    setLessonOpen(false);
    setLForm({ module_id: "", title: "", type: "video", video_url: "", content: "", duration_minutes: "10" });
    await load();
  }

  async function addAssessment() {
    if (!qForm.title.trim()) return;
    setSaving(true);
    const { error: err } = await supabase.from("assessments").insert({
      course_id: courseId, title: qForm.title.trim(), type: qForm.type,
      pass_score: Number(qForm.pass_score) || 70,
    });
    setSaving(false);
    if (err) { setError(err.message); return; }
    setQuizOpen(false);
    setQForm({ title: "", type: "quiz", pass_score: "70" });
    await load();
  }

  async function removeLesson(l: LessonRow) {
    if (!window.confirm("Delete this lesson?")) return;
    await supabase.from("lessons").delete().eq("id", l.id);
    await load();
  }

  return (
    <PortalGuard navigate={navigate} allowed={["trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={TRAINER_LINKS} accent="gold" title="Trainer Studio">
        <div className="mx-auto max-w-5xl p-6 sm:p-8">
          <button onClick={() => navigate("/trainer/courses")} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> My courses
          </button>
          <h1 className="mt-3 flex items-center gap-2 text-2xl font-bold sm:text-3xl">
            <BookOpen className="h-6 w-6 text-gold-500" /> {courseTitle || "Course content"}
          </h1>
          {error && <p className="mt-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}

          <div className="mt-8 space-y-6">
            {modules.map((m) => (
              <section key={m.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-bold">{m.position}. {m.title}</h2>
                  <Button size="sm" variant="outline"
                    onClick={() => { setLForm((f) => ({ ...f, module_id: m.id })); setLessonOpen(true); }}>
                    <Plus className="mr-1 h-3.5 w-3.5" /> Lesson
                  </Button>
                </div>
                <div className="mt-4 space-y-2">
                  {lessons.filter((l) => l.module_id === m.id).map((l) => (
                    <div key={l.id} className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {l.lesson_type === "video"
                          ? <PlayCircle className="h-4.5 w-4.5 shrink-0 text-gold-500" />
                          : <FileText className="h-4.5 w-4.5 shrink-0 text-teal-600" />}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{l.title}</p>
                          <p className="text-xs text-muted-foreground">{formatDuration(l.duration_minutes)}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => removeLesson(l)} aria-label="Delete lesson">
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  ))}
                  {lessons.filter((l) => l.module_id === m.id).length === 0 && (
                    <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
                      No lessons in this module yet.
                    </p>
                  )}
                </div>
              </section>
            ))}

            <div className="flex flex-wrap gap-3">
              <div className="flex flex-1 gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm">
                <Input value={moduleTitle} onChange={(e) => setModuleTitle(e.target.value)} placeholder="New module title" className="flex-1" />
                <Button onClick={addModule} disabled={saving || !moduleTitle.trim()}><ListPlus className="mr-1 h-4 w-4" /> Add</Button>
              </div>
              <Dialog open={quizOpen} onOpenChange={setQuizOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="rounded-2xl px-6"><Plus className="mr-1.5 h-4 w-4" /> Add assessment</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>New assessment</DialogTitle></DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="qtitle">Title</Label>
                      <Input id="qtitle" value={qForm.title} onChange={(e) => setQForm((f) => ({ ...f, title: e.target.value }))} placeholder="e.g. Module 1 quiz" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Type</Label>
                        <Select value={qForm.type} onValueChange={(v) => setQForm((f) => ({ ...f, type: v }))}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="quiz">Quiz</SelectItem>
                            <SelectItem value="assignment">Assignment</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="qscore">Pass score (%)</Label>
                        <Input id="qscore" type="number" min="0" max="100" value={qForm.pass_score}
                          onChange={(e) => setQForm((f) => ({ ...f, pass_score: e.target.value }))} />
                      </div>
                    </div>
                    <Button className="w-full" onClick={addAssessment} disabled={saving || !qForm.title.trim()}>
                      {saving ? "Adding..." : "Create assessment"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <section className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h2 className="font-bold">Quizzes and assignments</h2>
            <div className="mt-4 space-y-2">
              {assessments.map((a) => (
                <div key={a.id} className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3">
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-xs capitalize text-muted-foreground">{a.type} · pass {a.pass_score}%</p>
                </div>
              ))}
              {assessments.length === 0 && <p className="text-sm text-muted-foreground">No assessments yet.</p>}
            </div>
          </section>

          <Dialog open={lessonOpen} onOpenChange={setLessonOpen}>
            <DialogContent>
              <DialogHeader><DialogTitle>New lesson</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Module</Label>
                  <Select value={lForm.module_id} onValueChange={(v) => setLForm((f) => ({ ...f, module_id: v }))}>
                    <SelectTrigger><SelectValue placeholder="Choose a module" /></SelectTrigger>
                    <SelectContent>
                      {modules.map((m) => <SelectItem key={m.id} value={m.id}>{m.position}. {m.title}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ltitle">Lesson title</Label>
                  <Input id="ltitle" value={lForm.title} onChange={(e) => setLForm((f) => ({ ...f, title: e.target.value }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Type</Label>
                    <Select value={lForm.type} onValueChange={(v) => setLForm((f) => ({ ...f, type: v }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="text">Reading</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ldur">Duration (min)</Label>
                    <Input id="ldur" type="number" min="1" value={lForm.duration_minutes}
                      onChange={(e) => setLForm((f) => ({ ...f, duration_minutes: e.target.value }))} />
                  </div>
                </div>
                {lForm.type === "video" && (
                  <div className="space-y-2">
                    <Label htmlFor="lurl">Video link</Label>
                    <Input id="lurl" value={lForm.video_url} onChange={(e) => setLForm((f) => ({ ...f, video_url: e.target.value }))} placeholder="https://..." />
                  </div>
                )}
                {lForm.type === "text" && (
                  <div className="space-y-2">
                    <Label htmlFor="lbody">Reading content</Label>
                    <Textarea id="lbody" rows={5} value={lForm.content} onChange={(e) => setLForm((f) => ({ ...f, content: e.target.value }))} />
                  </div>
                )}
                <Button className="w-full" onClick={addLesson} disabled={saving || !lForm.module_id || !lForm.title.trim()}>
                  {saving ? "Adding..." : "Add lesson"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
