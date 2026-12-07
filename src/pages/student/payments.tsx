import { useEffect, useState } from "react";
import { LayoutDashboard, Wallet } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { STUDENT_LINKS } from "@/pages/student/dashboard";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";

interface TxRow {
  id: string; amount: number; currency: string; method: string; reference: string;
  status: "pending" | "verified" | "failed"; created_at: string;
  courses: { title: string } | null;
}

export function PaymentsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<TxRow[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = "Payments and Receipts - SkillBridge";
    (async () => {
      const { data, error: err } = await supabase
        .from("transactions")
        .select("id, amount, currency, method, reference, status, created_at, courses(title)")
        .order("created_at", { ascending: false });
      if (err) { setError(true); setRows([]); return; }
      setRows((data ?? []).map((d: any) => ({ ...d, courses: d.courses ? { title: d.courses.title } : null })));
    })();
  }, []);

  const statusBadge = (s: string) =>
    s === "verified" ? <Badge className="bg-teal-600 hover:bg-teal-600">Verified</Badge>
    : s === "failed" ? <Badge variant="destructive">Failed</Badge>
    : <Badge variant="secondary">Pending</Badge>;

  return (
    <PortalGuard navigate={navigate} allowed={["student", "trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={STUDENT_LINKS} title="Student Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Payments and Receipts</h1>
          <p className="mt-1.5 text-muted-foreground">Your payment history and transaction references.</p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading payments...</p>}
          {error && <p className="mt-8 text-sm text-destructive">We could not load payments. Please refresh.</p>}
          {rows !== null && !error && rows.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <p className="font-medium">No payments yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">Enrol in a paid course and your receipts will appear here.</p>
            </div>
          )}

          {rows !== null && rows.length > 0 && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Date</th>
                    <th className="px-5 py-3 font-semibold">Course</th>
                    <th className="px-5 py-3 font-semibold">Reference</th>
                    <th className="px-5 py-3 font-semibold text-right">Amount</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((t) => (
                    <tr key={t.id} className="border-b border-border/60 last:border-0">
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {new Date(t.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-5 py-3.5 font-medium">{t.courses?.title ?? "Platform"}</td>
                      <td className="px-5 py-3.5 font-mono text-xs">{t.reference}</td>
                      <td className="px-5 py-3.5 text-right font-semibold">
                        {t.currency} {Number(t.amount).toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5">{statusBadge(t.status)}</td>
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

export const _icons = { LayoutDashboard, Wallet };
