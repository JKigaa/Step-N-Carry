import { useEffect, useState } from "react";
import { Award, LayoutDashboard } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { STUDENT_LINKS } from "@/pages/student/dashboard";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

interface CertRow {
  certificate_number: string;
  issued_at: string;
  revoked: boolean;
  courses: { title: string } | null;
}

export function CertificatesPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<CertRow[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = "My Certificates - SkillBridge";
    (async () => {
      const { data, error: err } = await supabase
        .from("certificates")
        .select("certificate_number, issued_at, revoked, courses(title)")
        .order("issued_at", { ascending: false });
      if (err) { setError(true); setRows([]); return; }
      setRows((data ?? []).map((d: any) => ({
        certificate_number: d.certificate_number, issued_at: d.issued_at, revoked: d.revoked,
        courses: d.courses ? { title: d.courses.title } : null,
      })));
    })();
  }, []);

  return (
    <PortalGuard navigate={navigate} allowed={["student", "trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={STUDENT_LINKS} title="Student Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">My Certificates</h1>
          <p className="mt-1.5 text-muted-foreground">
            Verifiable certificates for completed courses. Employers can confirm any certificate using its number.
          </p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading certificates...</p>}
          {error && <p className="mt-8 text-sm text-destructive">We could not load certificates. Please refresh.</p>}
          {rows !== null && !error && rows.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <p className="font-medium">No certificates yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Complete all lessons and pass every quiz in a course to earn your first certificate.
              </p>
            </div>
          )}

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {rows?.filter((r) => !r.revoked).map((r) => (
              <div key={r.certificate_number} className="overflow-hidden rounded-2xl border-2 border-gold-300 bg-gradient-to-br from-white to-gold-50 shadow-sm">
                <div className="border-b border-gold-200 bg-navy-950 px-6 py-3">
                  <p className="flex items-center gap-2 text-sm font-bold text-white">
                    <Award className="h-4 w-4 text-gold-400" /> SkillBridge Certificate
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">This certifies that</p>
                  <p className="mt-1 text-lg font-bold text-navy-950">You have completed</p>
                  <p className="mt-1 font-semibold text-teal-800">{r.courses?.title ?? "Course"}</p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Issued {new Date(r.issued_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-navy-900">{r.certificate_number}</p>
                  <div className="mt-5 flex gap-3">
                    <Button size="sm" variant="outline" onClick={() => window.print()}>Download / Print</Button>
                    <Button size="sm" variant="ghost" onClick={() => navigate(`/verify?number=${r.certificate_number}`)}>
                      Public verification link
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}

export const _icons = { Award, LayoutDashboard };
