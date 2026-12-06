import { useEffect, useState } from "react";
import {
  Award, BadgeCheck, BookOpen, Briefcase, CheckCircle2, ChevronRight,
  Globe2, GraduationCap, Laptop, LineChart, Mail, Sparkles, Users, Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeading } from "@/components/store/section-heading";
import { CourseCard } from "@/components/store/course-card";
import { fetchCategories, fetchCourses, type Course, type CourseCategory } from "@/lib/courses";
import { BRAND } from "@/lib/brand";

const PHOTOS = {
  hero: "https://images.pexels.com/photos/7689856/pexels-photo-7689856.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  trainer1: "https://images.pexels.com/photos/9064790/pexels-photo-9064790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  trainer2: "https://images.pexels.com/photos/36712861/pexels-photo-36712861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  trainer3: "https://images.pexels.com/photos/8423388/pexels-photo-8423388.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  trainer4: "https://images.pexels.com/photos/1367269/pexels-photo-1367269.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
};

const WHY = [
  {
    icon: Briefcase,
    title: "Skills that lead to work",
    text: "Every course is built around skills employers and clients actually ask for, so learning turns into earning.",
  },
  {
    icon: BadgeCheck,
    title: "Recognised certificates",
    text: "Earn professional digital certificates with unique ID numbers that employers can verify online in seconds.",
  },
  {
    icon: Globe2,
    title: "African roots, global reach",
    text: "Built with African ambition and international standards. Learn from anywhere and work with anyone.",
  },
  {
    icon: Laptop,
    title: "Learn at your pace",
    text: "Video lessons, downloadable notes and lifetime access. Study around your job, family and life.",
  },
  {
    icon: Users,
    title: "Qualified trainers",
    text: "Learn from vetted professionals who actively work in the fields they teach, not just talk about them.",
  },
  {
    icon: Wallet,
    title: "Fair, transparent pricing",
    text: "Free starter courses and affordable paid paths in Kenyan Shillings, with no hidden charges.",
  },
];

const STEPS = [
  { n: "01", title: "Create your free account", text: "Register in under a minute with just your name and email address." },
  { n: "02", title: "Choose your course", text: "Browse the catalogue by category, level, price and language, then enrol." },
  { n: "03", title: "Learn and practise", text: "Watch lessons, download notes, complete exercises and real assignments." },
  { n: "04", title: "Earn your certificate", text: "Pass the assessments and receive a verifiable digital certificate." },
  { n: "05", title: "Connect to opportunities", text: "Explore jobs, internships and freelance work matched to your new skills." },
];

const TESTIMONIALS = [
  {
    quote: "I finished the data analysis course on a Friday and used a dashboard I built for my manager the next Monday. The certificate gave my CV instant credibility.",
    name: "Grace Wanjiru",
    role: "Data Analyst, Nairobi",
    photo: PHOTOS.trainer3,
  },
  {
    quote: "The trainers are practitioners, not theorists. Everything I learned in the marketing course, I applied to my small business the same week.",
    name: "Kofi Mensah",
    role: "Small Business Owner, Accra",
    photo: PHOTOS.trainer4,
  },
  {
    quote: "As a remote freelancer, the professional communication course paid for itself with my very first client. Clear, practical and honest teaching.",
    name: "Zainab Yusuf",
    role: "Freelance Designer, Lagos",
    photo: PHOTOS.trainer1,
  },
];

export function HomePage({ navigate }: { navigate: (to: string) => void }) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<CourseCategory[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    document.title = "SkillBridge - Connecting Skills to Opportunities";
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

  const featured = courses.filter((c) => c.is_featured).slice(0, 6);
  const popular = [...courses].sort((a, b) => b.students_count - a.students_count).slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <img
          src={PHOTOS.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-sm font-medium text-teal-300">
              <Sparkles className="h-4 w-4" /> African roots, international standards
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Learn the skills. <span className="text-teal-400">Bridge to the opportunity.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100/85">
              SkillBridge connects learners, professionals and organisations worldwide with
              practical courses, qualified trainers and verifiable certificates, then links
              those skills to real jobs, internships and freelance work.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" onClick={() => navigate("/courses")}>
                Explore Courses
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/signup")}
                className="border-white/25 bg-white/5 text-white hover:bg-white/15 hover:text-white"
              >
                Get Started
              </Button>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              {[
                { k: "25,000+", v: "Learners" },
                { k: "120+", v: "Professional courses" },
                { k: "14", v: "Countries reached" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="sr-only">{s.v}</dt>
                  <dd className="text-2xl font-bold text-white">{s.k}</dd>
                  <dd className="text-xs uppercase tracking-wider text-navy-100/60">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Course categories"
          title="Find the skills the market is asking for"
          text="Ten growing fields, one platform. Every category is curated with courses that build toward real, employable capability."
        />
        {status === "loading" && <p className="mt-10 text-center text-muted-foreground">Loading categories...</p>}
        {status === "error" && (
          <p className="mt-10 text-center text-destructive">We could not load categories. Please refresh the page.</p>
        )}
        {status === "ready" && (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate(`/courses?category=${cat.slug}`)}
                className="group rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <BookOpen className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold leading-snug">{cat.name}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{cat.description}</p>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Featured courses */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured courses"
            title="Courses our learners rate highest"
            text="Hand-picked by our team for practical value, teaching quality and career outcomes."
          />
          {status === "loading" && <p className="mt-10 text-center text-muted-foreground">Loading courses...</p>}
          {status === "error" && (
            <p className="mt-10 text-center text-destructive">We could not load courses. Please refresh the page.</p>
          )}
          {status === "ready" && (
            <>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((course) => (
                  <CourseCard key={course.id} course={course} navigate={navigate} />
                ))}
              </div>
              <div className="mt-10 text-center">
                <Button size="lg" variant="outline" onClick={() => navigate("/courses")}>
                  Browse all courses <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Why SkillBridge */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Why SkillBridge"
          title="More than a course library"
          text="We built SkillBridge around one question: what does a learner actually need to move from where they are to paid, meaningful work?"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-950 text-gold-400">
                <w.icon className="h-5.5 w-5.5" />
              </span>
              <h3 className="mt-4 font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-950 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-400">How it works</p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">From first lesson to first offer</h2>
            <p className="mt-3 text-navy-100/70">Five clear steps take you from signing up to connecting your new skills with real opportunities.</p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s) => (
              <li key={s.n} className="relative">
                <span className="text-4xl font-extrabold text-teal-400/40">{s.n}</span>
                <h3 className="mt-2 font-semibold text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm text-navy-100/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Popular courses */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Most popular"
          title="What learners are enrolling in now"
          text="The courses with the strongest enrolment this season, across every category."
        />
        {status === "ready" && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((course) => (
              <CourseCard key={course.id} course={course} navigate={navigate} />
            ))}
          </div>
        )}
      </section>

      {/* Opportunities band */}
      <section className="bg-gold-50 border-y border-gold-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-800">
              <Briefcase className="h-3.5 w-3.5" /> Skills to Opportunities
            </span>
            <h2 className="mt-3 text-3xl font-bold">Learning is only half the journey</h2>
            <p className="mt-3 text-muted-foreground">
              Our opportunities section connects qualified learners with jobs, internships,
              graduate programmes, attachments and freelance work, in Kenya and around the world.
            </p>
          </div>
          <Button size="lg" className="shrink-0" onClick={() => navigate("/signup")}>
            Join SkillBridge <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Trainers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Our trainers"
          title="Learn from people who do the work"
          text="Every SkillBridge trainer is a practising professional, vetted for both expertise and teaching ability."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Amara Okonkwo", role: "Senior Software Engineer", country: "Nigeria", photo: PHOTOS.trainer1 },
            { name: "David Kimani", role: "Data Analytics Consultant", country: "Kenya", photo: PHOTOS.trainer2 },
            { name: "Sarah Achieng", role: "Digital Marketing Strategist", country: "Kenya", photo: PHOTOS.trainer3 },
            { name: "Michael Owusu", role: "Business and Finance Trainer", country: "Ghana", photo: PHOTOS.trainer4 },
          ].map((t) => (
            <div key={t.name} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img src={t.photo} alt={t.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{t.name}</h3>
                <p className="text-sm text-muted-foreground">{t.role}</p>
                <p className="mt-1 text-xs font-medium text-teal-700">{t.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by learners across borders"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-2xl border border-border bg-background p-6 shadow-sm">
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground/90">
                  <span className="text-gold-400">“</span>{t.quote}<span className="text-gold-400">”</span>
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                  <img src={t.photo} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-teal-600 to-navy-900 px-6 py-12 sm:px-12 lg:px-16">
          <div className="mx-auto max-w-xl text-center">
            <Mail className="mx-auto h-8 w-8 text-gold-400" />
            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Stay ahead of the curve</h2>
            <p className="mt-2 text-sm text-navy-100/80">
              New courses, career resources and opportunities, straight to your inbox. No spam, unsubscribe anytime.
            </p>
            <form
              className="mt-6 flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                window.alert("Thank you. Our newsletter is coming soon and you are on the list.");
              }}
            >
              <Input
                type="email"
                required
                placeholder="you@example.com"
                className="flex-1 border-white/20 bg-white/10 text-white placeholder:text-navy-100/60 focus-visible:ring-gold-400"
              />
              <Button type="submit" variant="gold">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
