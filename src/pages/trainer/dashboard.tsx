import { useEffect, useState } from "react";
import { BookOpen, ClipboardList, LayoutDashboard, Users } from "lucide-react";
import { PortalLayout, type PortalLink } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { supabase } from "@/lib/supabase";

export const TRAINER_LINKS: PortalLink[] = [
  { label: "Dashboard", href: "/trainer", icon: LayoutDashboard },
  { label: "My Courses", href: "/trainer/courses", icon: BookOpen },
  { label: "Students", href: "/trainer/students", icon: Users },
  { label: "Grading", href: "/trainer/grading", icon: ClipboardList },
];

interface TrainerCourseRow {
  id: string; title: string; level: string; is_published: boolean;
  course_categories: { name: string } | null;
  enrolments: { count: number }[];
}

export function TrainerDashboardPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [courses, setCourses] = useState<TrainerCourseRow[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = "Trainer Dashboard - SkillBridge";
    (async () => {
      const { data, error: err } = await supabase
        .from("courses")
        .select("id, title, level, is_published, course_categories(name), enrolments(count)")
        .order("title");
      if (err) { setError(true); setCourses([]); return; }
      setCourses((data ?? []) as unknown as TrainerCourseRow[] ?? []);
    })();
  }, []);

  const totalStudents = courses?.reduce((s, c) => s + (c.enrolments?.[0]?.count ?? 0), 0) ?? 0;

  return (
    <PortalGuard navigate={navigate} allowed={["trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={TRAINER_LINKS} accent="gold" title="Trainer Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Trainer Dashboard</h1>
          <p className="mt-1.5 text-muted-foreground">Your courses, students and grading queue at a glance.</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Assigned courses", value: courses?.length ?? 0 },
              { label: "Enrolled students", value: totalStudents },
              { label: "Published courses", value: courses?.filter((c) => c.is_published).length ?? 0 },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <p className="text-3xl font-extrabold text-navy-950">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-10 text-lg font-bold">Your courses</h2>
          {courses === null && <p className="mt-4 text-sm text-muted-foreground">Loading courses...</p>}
          {error && <p className="mt-4 text-sm text-destructive">We could not load your courses. Please refresh.</p>}
          {courses !== null && !error && (
            <div className="mt-4 space-y-3">
              {courses.map((c) => (
                <button
                  key={c.id}
                  onClick={() => navigate("/trainer/courses/" + c.id)}
                  className="flex w-full items-center justify-between rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition-all hover:shadow-md"
                >
                  <div>
                    <p className="font-semibold">{c.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {c.course_categories?.name ?? ""} · {c.level} · {c.enrolments?.[0]?.count ?? 0} enrolled
                    </p>
                  </div>
                  <span className={"text-xs font-semibold " + (c.is_published ? "text-teal-700" : "text-gold-700")}>
                    {c.is_published ? "Published" : "Draft"}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
