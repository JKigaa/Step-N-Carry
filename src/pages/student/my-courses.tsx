import { useEffect } from "react";
import { BookOpen, LayoutDashboard } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { STUDENT_LINKS } from "@/pages/student/dashboard";
import { useEnrolments } from "@/hooks/use-portal-data";
import { Badge } from "@/components/ui/badge";
import { formatDuration, formatKes } from "@/lib/brand";

export function MyCoursesPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const { enrolments, loading, error } = useEnrolments();
  useEffect(() => { document.title = "My Courses - SkillBridge"; }, []);

  return (
    <PortalGuard navigate={navigate} allowed={["student", "trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={STUDENT_LINKS} title="Student Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">My Courses</h1>
          <p className="mt-1.5 text-muted-foreground">Every course you have enrolled in, past and present.</p>

          {loading && <p className="mt-8 text-sm text-muted-foreground">Loading courses...</p>}
          {error && <p className="mt-8 text-sm text-destructive">We could not load your courses. Please refresh.</p>}
          {!loading && !error && enrolments.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <p className="font-medium">No enrolments yet.</p>
              <button onClick={() => navigate("/courses")} className="mt-3 text-sm font-medium text-teal-700 hover:underline">
                Find your first course
              </button>
            </div>
          )}

          <div className="mt-8 space-y-4">
            {enrolments.map((e) => (
              <div key={e.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center">
                {e.courses.thumbnail_url && (
                  <img src={e.courses.thumbnail_url} alt="" className="h-24 w-full rounded-xl object-cover sm:w-40" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={e.status === "completed" ? "default" : "secondary"}>
                      {e.status === "completed" ? "Completed" : "In progress"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Enrolled {new Date(e.enrolled_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <p className="mt-2 font-semibold">{e.courses.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {e.courses.level} · {formatDuration(e.courses.duration_hours)} · {formatKes(e.courses.price_kes)}
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/learn/${e.courses.slug}`)}
                  className="shrink-0 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700"
                >
                  {e.status === "completed" ? "Review course" : "Continue"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}

export const _icons = { BookOpen, LayoutDashboard };
