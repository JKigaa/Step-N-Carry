import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { ADMIN_LINKS } from "@/pages/admin/dashboard";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Row {
  id: string; title: string; organisation: string; opportunity_type: string; country: string;
  city: string | null; arrangement: string; is_published: boolean; deadline: string | null;
}

const EMPTY = {
  title: "", organisation: "", type: "job", country: "", city: "", arrangement: "remote",
  description: "", compensation: "", currency: "KES", deadline: "", apply_url: "",
};

export function AdminOpportunitiesPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  async function load() {
    const { data, error: err } = await supabase
      .from("opportunities")
      .select("id, title, organisation, opportunity_type, country, city, arrangement, is_published, deadline")
      .order("created_at", { ascending: false });
    if (err) { setError(err.message); setRows([]); return; }
    setRows((data ?? []).map((d: any) => ({ id: d.id, title: d.title, organisation: d.organisation, opportunity_type: d.opportunity_type, country: d.country, city: d.city, arrangement: d.arrangement, is_published: d.is_published, deadline: d.deadline }))); setError(null);
  }
  useEffect(() => { document.title = "Opportunity Management - SkillBridge"; load(); }, []);

  async function create() {
    setSaving(true);
    try {
      await supabase.from("opportunities").insert({
        title: form.title,
        organisation: form.organisation,
        opportunity_type: form.type,
        country: form.country,
        city: form.city || null,
        arrangement: form.arrangement,
        description: form.description,
        compensation: form.compensation || null,
        currency: form.currency,
        deadline: form.deadline || null,
        apply_url: form.apply_url || null,
        is_published: true,
      });
      setOpen(false); setForm(EMPTY); await load();
    } catch (e: any) { setError(e.message); }
    setSaving(false);
  }

  async function togglePublish(r: Row) {
    await supabase.from("opportunities").update({ is_published: !r.is_published }).eq("id", r.id);
    await load();
  }
  async function remove(r: Row) {
    if (!window.confirm("Delete this opportunity listing permanently?")) return;
    await supabase.from("opportunities").delete().eq("id", r.id);
    await load();
  }

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">Opportunities</h1>
              <p className="mt-1.5 text-muted-foreground">Jobs, internships, attachments, graduate programmes and freelance listings.</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="mr-1.5 h-4 w-4" /> New listing</Button></DialogTrigger>
              <DialogContent className="max-h-[85vh] overflow-y-auto">
                <DialogHeader><DialogTitle>New opportunity</DialogTitle></DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otitle">Title</Label>
                    <Input id="otitle" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="oorg">Organisation</Label>
                      <Input id="oorg" value={form.organisation} onChange={(e) => setForm((f) => ({ ...f, organisation: e.target.value }))} />
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="job">Job</SelectItem>
                          <SelectItem value="internship">Internship</SelectItem>
                          <SelectItem value="attachment">Attachment</SelectItem>
                          <SelectItem value="graduate">Graduate</SelectItem>
                          <SelectItem value="freelance">Freelance</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ocountry">Country</Label>
                      <Input id="ocountry" value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ocity">City</Label>
                      <Input id="ocity" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} />
                    </div>
                    <div className="space-y-2">
                      <Label>Arrangement</Label>
                      <Select value={form.arrangement} onValueChange={(v) => setForm((f) => ({ ...f, arrangement: v }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="remote">Remote</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                          <SelectItem value="on-site">On-site</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="odesc">Description</Label>
                    <Textarea id="odesc" rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ocomp">Compensation</Label>
                      <Input id="ocomp" value={form.compensation} onChange={(e) => setForm((f) => ({ ...f, compensation: e.target.value }))} placeholder="e.g. 80,000 monthly" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ocur">Currency</Label>
                      <Input id="ocur" value={form.currency} onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="odl">Deadline</Label>
                      <Input id="odl" type="date" value={form.deadline} onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ourl">Application link</Label>
                    <Input id="ourl" value={form.apply_url} onChange={(e) => setForm((f) => ({ ...f, apply_url: e.target.value }))} placeholder="https://..." />
                  </div>
                  <Button className="w-full" onClick={create} disabled={saving || !form.title.trim() || !form.organisation.trim() || !form.country.trim() || !form.description.trim()}>
                    {saving ? "Publishing..." : "Publish listing"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading listings...</p>}
          {error && <p className="mt-8 text-sm text-destructive">Something went wrong: {error}</p>}

          {rows !== null && !error && (
            <div className="mt-8 space-y-3">
              {rows.map((r) => (
                <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="capitalize">{r.opportunity_type}</Badge>
                      <Badge variant="outline" className="capitalize">{r.arrangement}</Badge>
                      {!r.is_published && <Badge variant="destructive">Hidden</Badge>}
                    </div>
                    <p className="mt-2 font-semibold">{r.title}</p>
                    <p className="text-sm text-muted-foreground">{r.organisation} · {r.city ? r.city + ", " : ""}{r.country}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => togglePublish(r)}>{r.is_published ? "Hide" : "Show"}</Button>
                    <Button size="sm" variant="outline" onClick={() => remove(r)} aria-label="Delete listing">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {rows.length === 0 && (
                <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
                  <p className="font-medium">No listings yet.</p>
                  <p className="mt-1 text-sm text-muted-foreground">Create the first opportunity for your learners.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
