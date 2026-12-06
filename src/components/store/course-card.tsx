import { Clock, Globe, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDuration, formatKes } from "@/lib/brand";
import type { Course } from "@/lib/courses";

export function CourseCard({
  course,
  navigate,
}: {
  course: Course;
  navigate: (to: string) => void;
}) {
  const trainerName = course.trainers?.full_name ?? "SkillBridge Trainer";
  const categoryName = course.course_categories?.name ?? "";

  return (
    <button
      onClick={() => navigate(`/courses/${course.slug}`)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        {course.thumbnail_url ? (
          <img
            src={course.thumbnail_url}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-muted-foreground">No image</div>
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          {course.is_featured && (
            <Badge className="border-0 bg-gold-400 text-navy-950 hover:bg-gold-400">Featured</Badge>
          )}
          {course.price_kes === 0 && <Badge className="border-0 bg-teal-600 text-white hover:bg-teal-600">Free</Badge>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {categoryName && (
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{categoryName}</p>
        )}
        <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug text-foreground group-hover:text-teal-700">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{course.description}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {formatDuration(course.duration_hours)}</span>
          <span className="flex items-center gap-1"><Globe className="h-3.5 w-3.5" /> {course.language}</span>
          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" /> {course.rating}</span>
          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {course.students_count.toLocaleString()}</span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
          <span className="text-xs text-muted-foreground">By {trainerName}</span>
          <span className="font-bold text-navy-950">{formatKes(course.price_kes)}</span>
        </div>
      </div>
    </button>
  );
}
