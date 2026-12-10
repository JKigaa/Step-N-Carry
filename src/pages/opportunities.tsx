import { useEffect, useState } from "react";
import { Briefcase, Building2, CalendarDays, ExternalLink, Globe, MapPin, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { SectionHeading } from "@/components/store/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface Row {
  id: string; title: string; organisation: string; opportunity_type: string;
  country: string; city: string | null; arrangement: string; description: string;
  compensation: string | null; currency: string | null; deadline: string | null; apply_url: string | null;
}

const TYPES = ["all", "job", "internship", "attachment", "graduate", "freelance"];

export function OpportunitiesPage({ navigate, params }: { navigate: (to: string) => void; params: URLSearchParams }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [type, setType] = useState(params.get("type") ?? "all");

  useEffect(() => {
    document.title = "Opportunities - SkillBridge";
    window.scrollTo(0, 0);
    (async () => {
      const { data, error: err } = await supabase
        .from("opportunities")
        .select("id, title, organisation, opportunity_type, country, city, arrangement, description, compensation, currency, deadline, apply_url")
        .eq("is_published", true)
        .order("created_at", { ascending: false });
      if (err) { setError(err.message); setRows([]); return; }
      setRows(data ?? []);
    })();
  }, []);

  const filtered = (rows ?? []).filter((r) => {
    const matchesType = type === "all" || r.opportunity_type === type;
    const hay = (r.title + " " + r.organisation + " " + r.country + " " + (r.city ?? "")).toLowerCase();
    return matchesType && hay.includes(q.toLowerCase());
  });

  return (
    <div>
      <section className="bg-navy-950 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4">
          <Badge className="mb-4 bg-gold-400 text-navy-950 hover:bg-gold-400">Opportunities Board</Badge>
          <h1 className="text-3xl font-bold text-white sm:text-5xl">Skills deserve a stage</h1>
          <p className="mt-4 text-base leading-relaxed text-navy-100 sm:text-lg">
            Jobs, internships, attachments, graduate programmes and freelance work.
            Learn here, then land the role.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title, organisation, country..." className="pl-9" />
          </div>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="w-full sm:w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              {TYPES.map((t) => (
                <SelectItem key={t} value={t}>{t === "all" ? "All types" : t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {rows === null && <p className="py-12 text-center text-sm text-muted-foreground">Loading opportunities...</p>}
        {error && <p className="py-12 text-center text-sm text-destructive">Something went wrong: {error}</p>}

        {rows !== null && !error && (
          <>
            <p className="mb-6 text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "opportunity" : "opportunities"}</p>
            <div className="grid gap-4">
              {filtered.map((r) => (
                <article key={r.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="capitalize">{r.opportunity_type}</Badge>
                    <Badge variant="outline" className="capitalize"><Globe className="mr-1 h-3 w-3" /> {r.arrangement}</Badge>
                    {r.deadline && (
                      <Badge variant="outline" className="text-destructive">
                        <CalendarDays className="mr-1 h-3 w-3" /> Closes {new Date(r.deadline).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </Badge>
                    )}
                  </div>
                  <h2 className="mt-3 text-xl font-bold">{r.title}</h2>
                  <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4" /> {r.organisation}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {r.city ? r.city + ", " : ""}{r.country}</span>
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    {r.compensation
                      ? <p className="text-sm font-semibold text-teal-700">{r.compensation}{r.currency ? " " + r.currency : ""}</p>
                      : <span />}
                    {r.apply_url && (
                      <a href={r.apply_url} target="_blank" rel="noreferrer">
                        <Button variant="outline">Apply <ExternalLink className="ml-1.5 h-4 w-4" /></Button>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
                <Briefcase className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-4 font-medium">No opportunities match your search.</p>
                <p className="mt-1 text-sm text-muted-foreground">Try a different keyword or type.</p>
                <Button className="mt-6" onClick={() => { setQ(""); setType("all"); }}>Clear filters</Button>
              </div>
            )}
          </>
        )}

        <div className="mt-14 rounded-2xl bg-navy-950 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-white">Ready to become the candidate?</h2>
          <p className="mx-auto mt-3 max-w-xl text-navy-100">
            Build in-demand skills with SkillBridge and show up to every application with proof.
          </p>
          <Button size="lg" className="mt-6" onClick={() => navigate("/courses")}>Browse courses</Button>
        </div>
      </section>
    </div>
  );
}
