import { useEffect, useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { ADMIN_LINKS } from "@/pages/admin/dashboard";
import { supabase } from "@/lib/supabase";

interface Row { id: string; title: string; type: string; pass_score: number; courses: { title: string } | null }

export function AdminAssessmentsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Assessment Management - SkillBridge";
    (async () => {
      const { data, error: err } = await supabase
        .from("assessments")
        .select("id, title, type, pass_score, courses(title)")
        .order("title");
      if (err) { setError(err.message); setRows([]); return; }
      setRows((data ?? []).map((d: any) => ({
        id: d.id, title: d.title, type: d.type, pass_score: d.pass_score,
        courses: d.courses ? { title: d.courses.title } : null,
      })));
    })();
  }, []);

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Assessments</h1>
          <p className="mt-1.5 text-muted-foreground">Every quiz and assignment across the platform.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading assessments...</p>}
          {error && <p className="mt-8 text-sm text-destructive">Load failed: {error}</p>}

          {rows !== null && !error && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Assessment</th>
                    <th className="px-5 py-3 font-semibold">Course</th>
                    <th className="px-5 py-3 font-semibold">Type</th>
                    <th className="px-5 py-3 font-semibold">Pass mark</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-border/60 last:border-0">
                      <td className="px-5 py-3.5 font-medium">{r.title}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{r.courses?.title ?? ""}</td>
                      <td className="px-5 py-3.5 capitalize">{r.type}</td>
                      <td className="px-5 py-3.5">{r.pass_score}%</td>
                    </tr>
                  ))}
                  {rows.length === 0 && <tr><td colSpan={4} className="px-5 py-10 text-center text-muted-foreground">No assessments yet.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
