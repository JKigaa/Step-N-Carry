import { useEffect } from "react";
import { BookOpen, GraduationCap, LayoutDashboard, Trophy, Wallet } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { useAuth } from "@/hooks/use-auth";
import { useEnrolments } from "@/hooks/use-portal-data";

const LINKS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Courses", href: "/dashboard/courses", icon: BookOpen },
  { label: "Browse Courses", href: "/courses", icon: BookOpen },
  { label: "Assessments", href: "/dashboard/assessments", icon: GraduationCap },
  { label: "Results", href: "/dashboard/results", icon: Trophy },
  { label: "Certificates", href: "/dashboard/certificates", icon: Trophy },
  { label: "Payments", href: "/dashboard/payments", icon: Wallet },
];

export function StudentDashboardPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const { profile } = useAuth();
  const { enrolments, loading } = useEnrolments();

  useEffect(() => { document.title = "Dashboard - SkillBridge"; }, []);

  const active = enrolments.filter((e) => e.status === "active");
  const completed = enrolments.filter((e) => e.status === "completed");

  return (
    <PortalGuard navigate={navigate} allowed={["student", "trainer", "admin"]}>
      <PortalLayout navigate={navigate} path={path} links={LINKS} title="Student Portal">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Welcome back{profile?.full_name ? ", " + profile.full_name.split(" ")[0] : ""}.
          </h1>
          <p className="mt-1.5 text-muted-foreground">Here is where your learning stands today.</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Active courses", value: loading ? "..." : active.length, href: "/dashboard/courses" },
              { label: "Completed courses", value: loading ? "..." : completed.length, href: "/dashboard/certificates" },
              { label: "Certificates earned", value: loading ? "..." : completed.length, href: "/dashboard/certificates" },
            ].map((s) => (
              <button
                key={s.label}
                onClick={() => navigate(s.href)}
                className="rounded-2xl border border-border bg-card p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-3xl font-extrabold text-navy-950">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </button>
            ))}
          </div>

          <h2 className="mt-10 text-lg font-bold">Continue learning</h2>
          {loading && <p className="mt-4 text-sm text-muted-foreground">Loading your courses...</p>}
          {!loading && active.length === 0 && (
            <div className="mt-4 rounded-2xl border border-dashed border-border bg-card p-8 text-center">
              <p className="font-medium">You have not enrolled in any courses yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">Browse the catalogue and start with a free course.</p>
              <button onClick={() => navigate("/courses")} className="mt-4 text-sm font-medium text-teal-700 hover:underline">
                Browse courses
              </button>
            </div>
          )}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {active.slice(0, 4).map((e) => (
              <button
                key={e.id}
                onClick={() => navigate(`/learn/${e.courses.slug}`)}
                className="flex gap-4 rounded-2xl border border-border bg-card p-4 text-left shadow-sm transition-all hover:shadow-md"
              >
                {e.courses.thumbnail_url && (
                  <img src={e.courses.thumbnail_url} alt="" className="h-20 w-28 shrink-0 rounded-xl object-cover" />
                )}
                <div className="min-w-0">
                  <p className="line-clamp-2 font-semibold">{e.courses.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{e.courses.level} · {e.courses.language}</p>
                  <p className="mt-2 text-sm font-medium text-teal-700">Resume learning</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}

export { LINKS as STUDENT_LINKS };
