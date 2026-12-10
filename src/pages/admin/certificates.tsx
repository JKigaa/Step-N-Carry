import { useEffect, useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { ADMIN_LINKS } from "@/pages/admin/dashboard";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Row {
  id: string; certificate_number: string; issued_at: string; revoked: boolean;
  profiles: { full_name: string } | null;
  courses: { title: string } | null;
}

export function AdminCertificatesPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const { data, error: err } = await supabase
      .from("certificates")
      .select("id, certificate_number, issued_at, revoked, profiles(full_name), courses(title)")
      .order("issued_at", { ascending: false });
    if (err) { setError(err.message); setRows([]); return; }
    setRows((data ?? []).map((d: any) => ({
      id: d.id, certificate_number: d.certificate_number, issued_at: d.issued_at, revoked: d.revoked,
      profiles: d.profiles ? { full_name: d.profiles.full_name } : null,
      courses: d.courses ? { title: d.courses.title } : null,
    })));
    setError(null);
  }
  useEffect(() => { document.title = "Certificate Management - SkillBridge"; load(); }, []);

  async function toggleRevoke(r: Row) {
    await supabase.from("certificates").update({ revoked: !r.revoked }).eq("id", r.id);
    await load();
  }

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Certificates</h1>
          <p className="mt-1.5 text-muted-foreground">All issued certificates. Revocation is immediate and public verification will show it.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading certificates...</p>}
          {error && <p className="mt-8 text-sm text-destructive">Load failed: {error}</p>}

          {rows !== null && !error && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Number</th>
                    <th className="px-5 py-3 font-semibold">Student</th>
                    <th className="px-5 py-3 font-semibold">Course</th>
                    <th className="px-5 py-3 font-semibold">Issued</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-border/60 last:border-0">
                      <td className="px-5 py-3.5 font-mono text-xs">{r.certificate_number}</td>
                      <td className="px-5 py-3.5 font-medium">{r.profiles?.full_name || "Student"}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{r.courses?.title ?? ""}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {new Date(r.issued_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-5 py-3.5">
                        {r.revoked ? <Badge variant="destructive">Revoked</Badge> : <Badge className="bg-teal-600 hover:bg-teal-600">Valid</Badge>}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button size="sm" variant="outline" onClick={() => toggleRevoke(r)}>{r.revoked ? "Restore" : "Revoke"}</Button>
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">No certificates issued yet.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
