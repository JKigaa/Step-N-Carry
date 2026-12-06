import { useEffect, useState } from "react";
import {
  ArrowLeft, BarChart3, CheckCircle2, ChevronRight, Clock, Globe,
  GraduationCap, ListChecks, Star, Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CourseCard } from "@/components/store/course-card";
import { fetchCourseBySlug, fetchCourses, type Course } from "@/lib/courses";
import { formatDuration, formatKes } from "@/lib/brand";

export function CourseDetailPage({
  navigate,
  slug,
}: {
  navigate: (to: string) => void;
  slug: string;
}) {
  const [course, setCourse] = useState<Course | null>(null);
  const [related, setRelated] = useState<Course[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    (async () => {
      try {
        const c = await fetchCourseBySlug(slug);
        if (cancelled) return;
        setCourse(c);
        if (c) {
          const all = await fetchCourses();
          if (cancelled) return;
          setRelated(
            all
              .filter((o) => o.id !== c.id && o.course_categories?.slug === c.course_categories?.slug)
              .slice(0, 3)
          );
        }
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => {
    if (course) document.title = course.title + " - SkillBridge";
  }, [course]);

  if (status === "loading") {
    return <p className="mx-auto max-w-7xl px-4 py-24 text-center text-muted-foreground sm:px-6">Loading course...</p>;
  }
  if (status === "error") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <p className="text-destructive">We could not load this course. Please refresh the page.</p>
      </div>
    );
  }
  if (!course) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <p className="mt-2 text-muted-foreground">This course may have been unpublished or the link is incorrect.</p>
        <Button className="mt-6" onClick={() => navigate("/courses")}>Browse all courses</Button>
      </div>
    );
  }

  const trainer = course.trainers;
  const categoryName = course.course_categories?.name;

  return (
    <div>
      {/* Header band */}
      <section className="bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate("/courses")}
            className="flex items-center gap-1.5 text-sm text-navy-100/70 transition-colors hover:text-teal-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back to courses
          </button>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div>
              {categoryName && (
                <p className="text-sm font-semibold uppercase tracking-wider text-teal-400">{categoryName}</p>
              )}
              <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{course.title}</h1>
              <p className="mt-4 max-w-2xl leading-relaxed text-navy-100/80">{course.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-navy-100/70">
                <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-gold-400 text-gold-400" /> {course.rating} rating</span>
                <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {course.students_count.toLocaleString()} learners</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {formatDuration(course.duration_hours)}</span>
                <span className="flex items-center gap-1.5"><BarChart3 className="h-4 w-4" /> {course.level}</span>
                <span className="flex items-center gap-1.5"><Globe className="h-4 w-4" /> {course.language}</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              {course.thumbnail_url && (
                <img src={course.thumbnail_url} alt={course.title} className="aspect-video w-full object-cover" />
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        {/* Main column */}
        <div className="space-y-10">
          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold"><GraduationCap className="h-5 w-5 text-teal-600" /> What you will learn</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold"><ListChecks className="h-5 w-5 text-teal-600" /> Requirements</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {course.requirements.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">Curriculum and learning interface</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              This course is delivered through the SkillBridge learning portal with video lessons,
              downloadable notes and graded assessments. Modules and lessons for each course are
              published by the course trainer and will appear in your student dashboard once you enrol.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {["Video lessons", "PDF study notes", "Graded assessments"].map((f) => (
                <div key={f} className="rounded-xl border border-border bg-muted/50 p-4 text-center text-sm font-medium">
                  {f}
                </div>
              ))}
            </div>
          </section>

          {trainer && (
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold">Your trainer</h2>
              <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
                {trainer.avatar_url && (
                  <img src={trainer.avatar_url} alt={trainer.full_name} className="h-20 w-20 rounded-2xl object-cover" />
                )}
                <div>
                  <p className="font-semibold">{trainer.full_name}</p>
                  <p className="text-sm text-teal-700">{trainer.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{trainer.bio}</p>
                  {trainer.country && (
                    <Badge variant="outline" className="mt-3">{trainer.country}</Badge>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Enrolment card */}
        <aside>
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-md">
            <p className="text-3xl font-extrabold text-navy-950">{formatKes(course.price_kes)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {course.price_kes > 0 ? "One-time payment in Kenyan Shillings. Secure online payment and M-Pesa supported." : "No payment required. Enrol and start learning immediately."}
            </p>
            <Button className="mt-5 w-full" size="lg" onClick={() => navigate("/signup")}>
              {course.price_kes === 0 ? "Enrol for free" : "Enrol now"}
            </Button>
            <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
              {["Verifiable digital certificate on completion", "Lifetime access to course materials", "Trainer support and feedback"].map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <h2 className="text-2xl font-bold">Related courses</h2>
              <button
                onClick={() => navigate(`/courses?category=${course.course_categories?.slug ?? ""}`)}
                className="flex items-center text-sm font-medium text-teal-700 hover:underline"
              >
                View all <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => <CourseCard key={c.id} course={c} navigate={navigate} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
