import { useEffect, useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { TRAINER_LINKS } from "@/pages/trainer/dashboard";
import { supabase } from "@/lib/supabase";

interface Row {
  id: string; status: string; enrolled_at: string;
  profiles: { full_name: string } | null;
  courses: { title: string } | null;
}

export function TrainerStudentsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = "My Students - SkillBridge";
    (async () => {
      const { data, error: err } = await supabase
        .from("enrolments")
        .select("id, status, enrolled_at, profiles(full_name), courses(title)")
        .order("enrolled_at", { ascending: false });
      if (err) { setError(true); setRows([]); return; }
      setRows((data ?? []).map((d: any) => ({
        id: d.id, status: d.status, enrolled_at: d.enrolled_at,
        profiles: d.profiles ? { full_name: d.profiles.full_name } : null,
        courses: d.courses ? { title: d.courses.title } : null,
      })));
    })();
  }, []);

  return (
    <PortalGuard navigate={navigate} allowed={["trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={TRAINER_LINKS} accent="gold" title="Trainer Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Students</h1>
          <p className="mt-1.5 text-muted-foreground">Enrolments across your assigned courses.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading students...</p>}
          {error && <p className="mt-8 text-sm text-destructive">We could not load enrolments. Please refresh.</p>}

          {rows !== null && !error && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Student</th>
                    <th className="px-5 py-3 font-semibold">Course</th>
                    <th className="px-5 py-3 font-semibold">Enrolled</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-border/60 last:border-0">
                      <td className="px-5 py-3.5 font-medium">{r.profiles?.full_name || "Student"}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{r.courses?.title ?? ""}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {new Date(r.enrolled_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-5 py-3.5 capitalize">{r.status}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr><td colSpan={4} className="px-5 py-10 text-center text-muted-foreground">No enrolments yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
