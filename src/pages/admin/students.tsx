import { useEffect, useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { ADMIN_LINKS } from "@/pages/admin/dashboard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchTable, updateRow } from "@/lib/admin-api";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Row { id: string; full_name: string; role: string; country: string | null; created_at: string }

export function AdminStudentsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [edit, setEdit] = useState<Row | null>(null);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const data = await fetchTable<Row>("profiles", "id, full_name, role, country, created_at");
      setRows(data.filter((r) => r.role === "student"));
      setError(null);
    } catch (e: any) {
      setError(e.message); setRows([]);
    }
  }
  useEffect(() => { document.title = "Student Management - SkillBridge"; load(); }, []);

  async function save() {
    if (!edit) return;
    setSaving(true);
    try { await updateRow("profiles", edit.id, { full_name: name, country: country || null }); } catch (e: any) { setError(e.message); }
    setSaving(false);
    setEdit(null);
    await load();
  }

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Students</h1>
          <p className="mt-1.5 text-muted-foreground">Everyone registered on the platform with a student role.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading students...</p>}
          {error && <p className="mt-8 text-sm text-destructive">Load failed: {error}</p>}

          {rows !== null && !error && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Name</th>
                    <th className="px-5 py-3 font-semibold">Country</th>
                    <th className="px-5 py-3 font-semibold">Joined</th>
                    <th className="px-5 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-border/60 last:border-0">
                      <td className="px-5 py-3.5 font-medium">{r.full_name || "Unnamed"}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{r.country ?? "N/A"}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Dialog open={edit?.id === r.id} onOpenChange={(o) => { if (o) { setEdit(r); setName(r.full_name); setCountry(r.country ?? ""); } else setEdit(null); }}>
                          <DialogTrigger asChild><Button size="sm" variant="outline">Edit</Button></DialogTrigger>
                          <DialogContent>
                            <DialogHeader><DialogTitle>Edit student</DialogTitle></DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <p className="mb-1.5 text-sm font-medium">Full name</p>
                                <input className="w-full rounded-xl border border-input bg-background px-4 py-2.5" value={name} onChange={(e) => setName(e.target.value)} />
                              </div>
                              <div>
                                <p className="mb-1.5 text-sm font-medium">Country</p>
                                <input className="w-full rounded-xl border border-input bg-background px-4 py-2.5" value={country} onChange={(e) => setCountry(e.target.value)} />
                              </div>
                              <Button className="w-full" onClick={save} disabled={saving}>{saving ? "Saving..." : "Save changes"}</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && <tr><td colSpan={4} className="px-5 py-10 text-center text-muted-foreground">No students registered yet.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
