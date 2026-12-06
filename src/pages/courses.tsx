import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CourseCard } from "@/components/store/course-card";
import { fetchCategories, fetchCourses, type Course, type CourseCategory } from "@/lib/courses";

export function CoursesPage({
  navigate,
  params,
}: {
  navigate: (to: string) => void;
  params: Record<string, string>;
}) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<CourseCategory[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.category ?? "all");
  const [level, setLevel] = useState("all");
  const [price, setPrice] = useState("all");
  const [duration, setDuration] = useState("all");
  const [language, setLanguage] = useState("all");

  useEffect(() => {
    document.title = "Courses - SkillBridge";
    let cancelled = false;
    (async () => {
      try {
        const [c, cats] = await Promise.all([fetchCourses(), fetchCategories()]);
        if (cancelled) return;
        setCourses(c);
        setCategories(cats);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (params.category) setCategory(params.category);
  }, [params.category]);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (search) {
        const q = search.toLowerCase();
        const haystack = (c.title + " " + c.description + " " + (c.trainers?.full_name ?? "")).toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (category !== "all" && c.course_categories?.slug !== category) return false;
      if (level !== "all" && c.level !== level) return false;
      if (price === "free" && c.price_kes !== 0) return false;
      if (price === "paid" && c.price_kes === 0) return false;
      if (duration === "short" && !(c.duration_hours <= 15)) return false;
      if (duration === "medium" && !(c.duration_hours > 15 && c.duration_hours <= 25)) return false;
      if (duration === "long" && !(c.duration_hours > 25)) return false;
      if (language !== "all" && c.language !== language) return false;
      return true;
    });
  }, [courses, search, category, level, price, duration, language]);

  const languages = useMemo(
    () => Array.from(new Set(courses.map((c) => c.language))).sort(),
    [courses]
  );

  const resetAll = () => {
    setSearch("");
    setCategory("all");
    setLevel("all");
    setPrice("all");
    setDuration("all");
    setLanguage("all");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">Course catalogue</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Professional courses, built for outcomes</h1>
        <p className="mt-3 text-muted-foreground">
          Search and filter our full library. Every course is practical, taught by a practising
          professional and aligned to skills the market is hiring for.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses, skills or trainers..."
              className="pl-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-auto">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.slug}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={level} onValueChange={setLevel}>
              <SelectTrigger><SelectValue placeholder="Level" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
            <Select value={price} onValueChange={setPrice}>
              <SelectTrigger><SelectValue placeholder="Price" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All prices</SelectItem>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
              </SelectContent>
            </Select>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger><SelectValue placeholder="Language" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All languages</SelectItem>
                {languages.map((l) => (
                  <SelectItem key={l} value={l}>{l}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <SlidersHorizontal className="h-4 w-4" />
            {filtered.length} of {courses.length} courses
          </span>
          <div className="flex items-center gap-2">
            <span>Duration:</span>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger className="h-8 w-[180px]"><SelectValue placeholder="Any length" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any length</SelectItem>
                <SelectItem value="short">Short (up to 15h)</SelectItem>
                <SelectItem value="medium">Medium (15 to 25h)</SelectItem>
                <SelectItem value="long">Long (25h and more)</SelectItem>
              </SelectContent>
            </Select>
            <button onClick={resetAll} className="font-medium text-teal-700 hover:underline">Reset filters</button>
          </div>
        </div>
      </div>

      {status === "loading" && <p className="mt-16 text-center text-muted-foreground">Loading courses...</p>}
      {status === "error" && (
        <p className="mt-16 text-center text-destructive">We could not load the catalogue. Please refresh the page.</p>
      )}
      {status === "ready" && filtered.length === 0 && (
        <div className="mt-16 text-center">
          <p className="font-medium">No courses match your filters.</p>
          <p className="mt-1 text-sm text-muted-foreground">Try removing a filter or searching for something broader.</p>
        </div>
      )}
      {status === "ready" && filtered.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} navigate={navigate} />
          ))}
        </div>
      )}
    </div>
  );
}
