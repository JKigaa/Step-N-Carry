import { useEffect, useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { ADMIN_LINKS } from "@/pages/admin/dashboard";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Row {
  id: string; amount: number; currency: string; method: string; reference: string;
  status: string; created_at: string;
  profiles: { full_name: string } | null;
  courses: { title: string } | null;
}

export function AdminPaymentsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const { data, error: err } = await supabase
      .from("transactions")
      .select("id, amount, currency, method, reference, status, created_at, profiles(full_name), courses(title)")
      .order("created_at", { ascending: false });
    if (err) { setError(err.message); setRows([]); return; }
    setRows((data ?? []).map((d: any) => ({
      id: d.id, amount: d.amount, currency: d.currency, method: d.method, reference: d.reference,
      status: d.status, created_at: d.created_at,
      profiles: d.profiles ? { full_name: d.profiles.full_name } : null,
      courses: d.courses ? { title: d.courses.title } : null,
    })));
    setError(null);
  }
  useEffect(() => { document.title = "Payment Management - SkillBridge"; load(); }, []);

  async function verify(r: Row) {
    await supabase.from("transactions").update({ status: "verified" }).eq("id", r.id);
    await load();
  }

  const total = (rows ?? []).filter((r) => r.status === "verified").reduce((s, r) => s + Number(r.amount), 0);

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Payments</h1>
          <p className="mt-1.5 text-muted-foreground">
            All transactions. Verified revenue: KSh {total.toLocaleString()}.
          </p>

          {rows === null && <p className="mt-8 text-sm text-muted-foreground">Loading payments...</p>}
          {error && <p className="mt-8 text-sm text-destructive">Load failed: {error}</p>}

          {rows !== null && !error && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Date</th>
                    <th className="px-5 py-3 font-semibold">Payer</th>
                    <th className="px-5 py-3 font-semibold">Course</th>
                    <th className="px-5 py-3 font-semibold">Reference</th>
                    <th className="px-5 py-3 font-semibold text-right">Amount</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-border/60 last:border-0">
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-5 py-3.5 font-medium">{r.profiles?.full_name || "User"}</td>
                      <td className="px-5 py-3.5 text-muted-foreground">{r.courses?.title ?? "Platform"}</td>
                      <td className="px-5 py-3.5 font-mono text-xs">{r.reference}</td>
                      <td className="px-5 py-3.5 text-right font-semibold">{r.currency} {Number(r.amount).toLocaleString()}</td>
                      <td className="px-5 py-3.5">
                        <Badge variant={r.status === "verified" ? "default" : r.status === "failed" ? "destructive" : "secondary"}>{r.status}</Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {r.status === "pending" && <Button size="sm" onClick={() => verify(r)}>Verify</Button>}
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && <tr><td colSpan={7} className="px-5 py-10 text-center text-muted-foreground">No transactions yet.</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
