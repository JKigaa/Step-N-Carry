import { useEffect, useState } from "react";
import { BadgeCheck, CircleCheck, CircleX, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Verified { full_name: string; course_title: string; issued_at: string; valid: boolean }

export function VerifyCertificatePage({ navigate, params }: { navigate: (to: string) => void; params: URLSearchParams }) {
  const [number, setNumber] = useState(params.get("number") ?? "");
  const [result, setResult] = useState<Verified | null>(null);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function check(num: string) {
    if (!num.trim()) return;
    setBusy(true); setError(null);
    const { data, error: err } = await supabase.rpc("verify_certificate", { p_number: num.trim() });
    setBusy(false);
    if (err) { setError("Verification failed. Please try again."); setResult(null); setChecked(true); return; }
    const row = Array.isArray(data) ? data[0] : data;
    setResult(row ?? null);
    setChecked(true);
  }

  useEffect(() => {
    document.title = "Verify a Certificate - SkillBridge";
    window.scrollTo(0, 0);
    const initial = params.get("number");
    if (initial) check(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <section className="bg-navy-950 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <BadgeCheck className="mx-auto h-12 w-12 text-gold-400" />
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-5xl">Verify a Certificate</h1>
          <p className="mt-4 text-base leading-relaxed text-navy-100 sm:text-lg">
            Every SkillBridge certificate carries a unique number. Employers can confirm
            any credential here in seconds.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-14 sm:py-16">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <label htmlFor="certnum" className="text-sm font-semibold">Certificate number</label>
          <p className="mt-1 text-xs text-muted-foreground">It looks like SB-XXXX-XXXX-XXXX on the certificate.</p>
          <div className="mt-3 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="certnum" value={number} onChange={(e) => setNumber(e.target.value.toUpperCase())}
                onKeyDown={(e) => { if (e.key === "Enter") check(number); }}
                placeholder="SB-1A2B-3C4D-5E6F" className="pl-9 font-mono uppercase"
              />
            </div>
            <Button onClick={() => check(number)} disabled={busy || !number.trim()}>
              {busy ? "Checking..." : "Verify"}
            </Button>
          </div>
          {error && <p className="mt-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}
        </div>

        {checked && !error && (
          result ? (
            <div className={cn(
              "mt-8 rounded-2xl border p-6 sm:p-8",
              result.valid ? "border-teal-600/40 bg-teal-50" : "border-destructive/40 bg-destructive/5",
            )}>
              <div className="flex items-center gap-3">
                {result.valid
                  ? <CircleCheck className="h-8 w-8 text-teal-600" />
                  : <CircleX className="h-8 w-8 text-destructive" />}
                <div>
                  <p className="text-lg font-bold">
                    {result.valid ? "This certificate is valid" : "This certificate has been revoked"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Issued {new Date(result.issued_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4 rounded-xl bg-background px-4 py-3">
                  <dt className="font-medium text-muted-foreground">Holder</dt>
                  <dd className="font-semibold">{result.full_name}</dd>
                </div>
                <div className="flex justify-between gap-4 rounded-xl bg-background px-4 py-3">
                  <dt className="font-medium text-muted-foreground">Course</dt>
                  <dd className="font-semibold">{result.course_title}</dd>
                </div>
                <div className="flex justify-between gap-4 rounded-xl bg-background px-4 py-3">
                  <dt className="font-medium text-muted-foreground">Number</dt>
                  <dd className="font-mono font-semibold">{number.toUpperCase()}</dd>
                </div>
              </dl>
              {!result.valid && (
                <p className="mt-5 text-xs leading-relaxed text-destructive">
                  This certificate is no longer recognised as a SkillBridge credential. Contact us if you believe this is an error.
                </p>
              )}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <CircleX className="mx-auto h-8 w-8 text-destructive" />
              <p className="mt-3 font-semibold">No certificate found for that number.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Check the number and try again. If it still fails, the credential may not be genuine.
              </p>
            </div>
          )
        )}

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Earned a certificate recently?{" "}
          <button onClick={() => navigate("/dashboard/certificates")} className="font-medium text-teal-700 hover:underline">
            View yours
          </button>
        </p>
      </section>
    </div>
  );
}
