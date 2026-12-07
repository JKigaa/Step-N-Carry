import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { ADMIN_LINKS } from "@/pages/admin/dashboard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchTable, updateRow, insertRow } from "@/lib/admin-api";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatKes } from "@/lib/brand";

interface Row {
  id: string; title: string; level: string; price_kes: number; is_published: boolean;
  course_categories: { name: string } | null;
  trainers: { full_name: string } | null;
}
interface Cat { id: string; name: string }
interface Tr { id: string; full_name: string }

export function AdminCoursesPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [cats, setCats] = useState<Cat[]>([]);
  const [trainers, setTrainers] = useState<Tr[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", category: "", trainer: "", price: "0", level: "Beginner" });
  const [edit, setEdit] = useState<Row | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      setRows(await fetchTable<Row>("courses", "id, title, level, price_kes, is_published, course_categories(name), trainers(full_name)", "title"));
      setCats(await fetchTable<Cat>("course_categories", "id, name", "name"));
      setTrainers(await fetchTable<Tr>("trainers", "id, full_name", "full_name"));
      setError(null);
    } catch (e: any) { setError(e.message); setRows([]); }
  }
  useEffect(() => { document.title = "Course Management - SkillBridge"; load(); }, []);

  async function create() {
    setSaving(true);
    try {
      await insertRow("courses", {
        title: form.title,
        slug: form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36),
        description: "Course description pending. Edit this course to add the full description.",
        category_id: form.category || null,
        trainer_id: form.trainer || null,
        level: form.level,
        price_kes: Number(form.price) || 0,
        is_published: false,
      });
      setOpen(false);
      setForm({ title: "", category: "", trainer: "", price: "0", level: "Beginner" });
      await load();
    } catch (e: any) { setError(e.message); }
    setSaving(false);
  }

  async function togglePublish(r: Row) {
    try { await updateRow("courses", r.id, { is_published: !r.is_published }); await load(); }
    catch (e: any) { setError(e.message); }
  }

  async function assignTrainer(r: Row, trainerId: string) {
    try { await updateRow("courses", r.id, { trainer_id: trainerId || null }); await load(); }
    catch (e: any) { setError(e.message); }
  }

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">Courses</h1>
              <p className="mt-1.5 text-muted-foreground">Create, publish and assign courses.</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="mr-1.5 h-4 w-4" /> New course</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Create course</DialogTitle></DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ctitle">Course title</Label>
                    <Input id="ctitle" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="e.g. Advanced Excel for Business" />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                      <SelectTrigger><SelectValue placeholder="Choose category" /></SelectTrigger>
                      <SelectContent>
                        {cats.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Trainer</Label>
                    <Select value={form.trainer} onValueChange={(v) => setForm((f) => ({ ...f, trainer: v }))}>
                      <SelectTrigger><SelectValue placeholder="Assign trainer" /></SelectTrigger>
                      <SelectContent>
                        {trainers.map((t) => <SelectItem key={t.id} value={t.id}>{t.full_name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cprice">Price (KSh)</Label>
                      <Input id="cprice" type="number" min="0" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
                    </div>
                    <div className="space-y-2">
                      <Label>Level</Label>
                      <Select value={form.level} onValueChange={(v) => setForm((f) => ({ ...f, level: v }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">Intermediate</SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full" onClick={create} disabled={saving || !form.title.trim()}>
                    {saving ? "Creating..." : "Create course (as draft)"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading courses...</p>}
          {error && <p className="mt-8 text-sm text-destructive">Something went wrong: {error}</p>}

          {rows !== null && !error && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Course</th>
                    <th className="px-5 py-3 font-semibold">Trainer</th>
                    <th className="px-5 py-3 font-semibold">Price</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-border/60 last:border-0">
                      <td className="px-5 py-3.5">
                        <p className="font-medium">{r.title}</p>
                        <p className="text-xs text-muted-foreground">{r.course_categories?.name ?? ""} · {r.level}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <Select value={r.trainers?.full_name ? "set" : ""} onValueChange={(v) => assignTrainer(r, v)}>
                          <SelectTrigger className="h-8 w-[150px]"><SelectValue placeholder={r.trainers?.full_name ?? "Assign"} /></SelectTrigger>
                          <SelectContent>
                            {trainers.map((t) => <SelectItem key={t.id} value={t.id}>{t.full_name}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-5 py-3.5 font-medium">{formatKes(r.price_kes)}</td>
                      <td className="px-5 py-3.5">
                        {r.is_published ? <Badge className="bg-teal-600 hover:bg-teal-600">Published</Badge> : <Badge variant="secondary">Draft</Badge>}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button size="sm" variant="outline" onClick={() => togglePublish(r)}>
                          {r.is_published ? "Unpublish" : "Publish"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
