import { useState } from "react";
import { CheckCircle2, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/store/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatKes } from "@/lib/brand";
import { fetchCourses, type Course } from "@/lib/courses";
import { useEffect } from "react";

export function PricingPage({ navigate }: { navigate: (to: string) => void }) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    document.title = "Pricing and Enrolment - SkillBridge";
    let cancelled = false;
    (async () => {
      try {
        const c = await fetchCourses();
        if (cancelled) return;
        setCourses(c);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const paid = courses.filter((c) => c.price_kes > 0);
  const paidPrices = paid.map((c) => c.price_kes).sort((a, b) => a - b);
  const free = courses.filter((c) => c.price_kes === 0);
  const min = paidPrices[0] ?? 0;
  const max = paidPrices[paidPrices.length - 1] ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Pricing and enrolment"
        title="Simple, honest pricing"
        text="Start with free courses, then invest in the paid paths that match your goals. Prices are listed in Kenyan Shillings (KSh) and can be converted to your local currency independently."
      />

      <Tabs defaultValue="paths" className="mt-10">
        <TabsList className="mx-auto flex">
          <TabsTrigger value="paths">Enrolment paths</TabsTrigger>
          <TabsTrigger value="courses">All course prices</TabsTrigger>
        </TabsList>

        <TabsContent value="paths" className="mt-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h3 className="text-lg font-bold">Free Learner</h3>
              <p className="mt-2 text-3xl font-extrabold">KSh 0</p>
              <p className="mt-1 text-sm text-muted-foreground">Forever free</p>
              <ul className="mt-6 space-y-3 text-sm">
                {["Full access to all free courses", "Digital certificate on completion", "Student dashboard and progress tracking", "Career resource library"].map((f) => (
                  <li key={f} className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" /> {f}</li>
                ))}
              </ul>
              <Button variant="outline" className="mt-8 w-full" onClick={() => navigate("/signup")}>Create free account</Button>
            </div>

            <div className="relative rounded-2xl border-2 border-teal-600 bg-card p-8 shadow-md">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white">
                Most popular
              </span>
              <h3 className="text-lg font-bold">Single Course</h3>
              <p className="mt-2 text-3xl font-extrabold">
                {min > 0 ? formatKes(min) : "From KSh 4,500"}
                {max > min && <span className="text-base font-medium text-muted-foreground"> to {formatKes(max)}</span>}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">One-time payment per course</p>
              <ul className="mt-6 space-y-3 text-sm">
                {["Lifetime access to the course", "Verifiable digital certificate", "Trainer feedback on assignments", "Downloadable study notes", "30-day satisfaction guarantee"].map((f) => (
                  <li key={f} className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" /> {f}</li>
                ))}
              </ul>
              <Button className="mt-8 w-full" onClick={() => navigate("/courses")}>Choose a course</Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h3 className="text-lg font-bold">Organisations</h3>
              <p className="mt-2 text-3xl font-extrabold">Custom</p>
              <p className="mt-1 text-sm text-muted-foreground">Teams, NGOs and companies</p>
              <ul className="mt-6 space-y-3 text-sm">
                {["Bulk enrolment with reporting", "Custom course curation", "Dedicated account support", "Invoicing and purchase orders"].map((f) => (
                  <li key={f} className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" /> {f}</li>
                ))}
              </ul>
              <Button variant="outline" className="mt-8 w-full" onClick={() => navigate("/contact")}>Talk to us</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="courses" className="mt-8">
          {status === "loading" && <p className="py-12 text-center text-muted-foreground">Loading prices...</p>}
          {status === "error" && <p className="py-12 text-center text-destructive">We could not load course prices. Please refresh the page.</p>}
          {status === "ready" && (
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Course</th>
                    <th className="px-5 py-3 font-semibold">Level</th>
                    <th className="px-5 py-3 font-semibold text-right">Price (KSh)</th>
                  </tr>
                </thead>
                <tbody>
                  {[...free, ...paid].map((c) => (
                    <tr key={c.id} className="border-b border-border/60 last:border-0 hover:bg-muted/30">
                      <td className="px-5 py-3.5">
                        <button onClick={() => navigate(`/courses/${c.slug}`)} className="font-medium hover:text-teal-700">
                          {c.title}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground">{c.level}</td>
                      <td className="px-5 py-3.5 text-right font-semibold">{formatKes(c.price_kes)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <HelpCircle className="h-4 w-4" />
            All prices are in Kenyan Shillings. International learners can convert to their local currency at current rates. Automatic multi-currency support is planned.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
