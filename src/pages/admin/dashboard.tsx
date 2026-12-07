import { useEffect, useState } from "react";
import {
  BadgeCheck, BookOpen, ClipboardList, CreditCard, GraduationCap,
  LayoutDashboard, Megaphone, Settings, Users, Briefcase,
} from "lucide-react";
import { PortalLayout, type PortalLink } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { supabase } from "@/lib/supabase";

export const ADMIN_LINKS: PortalLink[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Students", href: "/admin/students", icon: GraduationCap },
  { label: "Trainers", href: "/admin/trainers", icon: Users },
  { label: "Courses", href: "/admin/courses", icon: BookOpen },
  { label: "Enrolments", href: "/admin/enrolments", icon: Users },
  { label: "Assessments", href: "/admin/assessments", icon: ClipboardList },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Certificates", href: "/admin/certificates", icon: BadgeCheck },
  { label: "Opportunities", href: "/admin/opportunities", icon: Briefcase },
  { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminDashboardPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [stats, setStats] = useState<{
    students: number; trainers: number; courses: number; enrolments: number;
    completed: number; revenue: number; pending: number; opportunities: number;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = "Admin Dashboard - SkillBridge";
    (async () => {
      try {
        const [profiles, trainers, courses, enrolments, tx, opps] = await Promise.all([
          supabase.from("profiles").select("role"),
          supabase.from("trainers").select("id"),
          supabase.from("courses").select("id, price_kes"),
          supabase.from("enrolments").select("id, status"),
          supabase.from("transactions").select("amount, status"),
          supabase.from("opportunities").select("id"),
        ]);
        const p = profiles.data ?? [];
        const e = enrolments.data ?? [];
        const t = tx.data ?? [];
        setStats({
          students: p.filter((x) => x.role === "student").length,
          trainers: trainers.data?.length ?? 0,
          courses: courses.data?.length ?? 0,
          enrolments: e.length,
          completed: e.filter((x) => x.status === "completed").length,
          revenue: t.filter((x) => x.status === "verified").reduce((s, x) => s + Number(x.amount), 0),
          pending: t.filter((x) => x.status === "pending").length,
          opportunities: opps.data?.length ?? 0,
        });
      } catch {
        setError(true);
      }
    })();
  }, []);

  const cards = stats ? [
    { label: "Registered students", value: stats.students },
    { label: "Trainers", value: stats.trainers },
    { label: "Courses", value: stats.courses },
    { label: "Enrolments", value: stats.enrolments },
    { label: "Completed courses", value: stats.completed },
    { label: "Verified revenue (KES)", value: stats.revenue.toLocaleString() },
    { label: "Payments pending", value: stats.pending },
    { label: "Opportunities listed", value: stats.opportunities },
  ] : [];

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Platform Overview</h1>
          <p className="mt-1.5 text-muted-foreground">Key figures across the whole platform.</p>

          {error && <p className="mt-8 text-sm text-destructive">We could not load the dashboard. Please refresh.</p>}
          {!stats && !error && <p className="mt-8 text-sm text-muted-foreground">Loading figures...</p>}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <div key={c.label} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <p className="text-2xl font-extrabold text-navy-950">{c.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
