import { Eye, Globe2, HeartHandshake, Target, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/store/section-heading";

const VALUES = [
  { icon: HeartHandshake, title: "Practical first", text: "We teach what can be applied immediately. Theory matters only where it powers practice." },
  { icon: Globe2, title: "Global standards", text: "African roots, international quality. Our learners compete and collaborate globally." },
  { icon: Users, title: "Trainers who practise", text: "Every trainer actively works in the field they teach. No borrowed slides." },
  { icon: Target, title: "Outcomes, not enrolment", text: "Success is measured in jobs, clients and promotions, not certificates printed." },
  { icon: Sparkles, title: "Honest technology", text: "We adopt tools, including AI, where they genuinely help learners succeed." },
  { icon: Eye, title: "Transparency", text: "Clear pricing, clear requirements, clear outcomes. Always." },
];

export function AboutPage({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div>
      <section className="bg-navy-950 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-400">About SkillBridge</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            We exist to turn skills into livelihoods
          </h1>
          <p className="mt-4 max-w-2xl text-navy-100/80">
            SkillBridge is a global skills-development and online learning platform with deep
            African roots and a truly international outlook. We connect learners, trainers,
            professionals and organisations through practical education and real opportunity.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <Target className="h-8 w-8 text-teal-600" />
            <h2 className="mt-4 text-2xl font-bold">Our mission</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              To equip every learner, wherever they live, with practical, employable skills and a
              direct bridge to the opportunities those skills deserve. We measure ourselves not by
              lessons delivered but by livelihoods changed.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <Eye className="h-8 w-8 text-teal-600" />
            <h2 className="mt-4 text-2xl font-bold">Our vision</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A world where talent is matched to opportunity without barriers of geography or
              background. A world where a learner in Nairobi, Lagos, Accra or London can access
              the same quality of training and the same global market for their skills.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Core values"
            title="What we hold ourselves to"
            align="left"
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-navy-950 p-8 text-white sm:p-10">
            <h2 className="text-2xl font-bold">Our approach to practical learning</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-navy-100/85">
              <li>1. Courses are built backwards from the work: what will the learner be asked to do, and what must they practise to do it well.</li>
              <li>2. Every course ends in an artefact: a project, a campaign, an analysis or a system the learner can show.</li>
              <li>3. Assessments are reviewed by practising professionals, with feedback that makes the next attempt better.</li>
              <li>4. Certificates carry unique identifiers so the achievement is verifiable anywhere.</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-teal-600 to-teal-800 p-8 text-white sm:p-10">
            <h2 className="text-2xl font-bold">African roots, global outlook</h2>
            <p className="mt-5 text-sm leading-relaxed text-teal-50/90">
              SkillBridge was born in Africa, and we say that with pride. Our first trainers came
              from Nairobi, Lagos and Accra. Our ambition was never limited by that. We hold our
              content to international standards and serve learners across every continent, while
              staying intentional about the markets global platforms often overlook.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-teal-50/90">
              Whether you are preparing for your first job, changing career, or building a business,
              SkillBridge is built to travel as far as your ambition does.
            </p>
            <Button variant="gold" className="mt-8" onClick={() => navigate("/courses")}>
              Explore our courses
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
