import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/store/section-heading";
import { Button } from "@/components/ui/button";

const TESTIMONIALS = [
  {
    quote: "I finished the data analysis course on a Friday and used a dashboard I built for my manager the next Monday. The certificate gave my CV instant credibility.",
    name: "Grace Wanjiru", role: "Data Analyst, Nairobi", country: "Kenya",
  },
  {
    quote: "The trainers are practitioners, not theorists. Everything I learned in the marketing course, I applied to my small business the same week.",
    name: "Kofi Mensah", role: "Small Business Owner, Accra", country: "Ghana",
  },
  {
    quote: "As a remote freelancer, the professional communication course paid for itself with my very first client. Clear, practical and honest teaching.",
    name: "Zainab Yusuf", role: "Freelance Designer, Lagos", country: "Nigeria",
  },
  {
    quote: "I had applied for jobs for eight months with no luck. After the remote work course and its CV clinic, I had two interviews in three weeks and an offer from a company in Europe.",
    name: "Tendai Moyo", role: "Remote Project Coordinator, Harare", country: "Zimbabwe",
  },
  {
    quote: "Our whole team took the bookkeeping course. The reporting from our field offices has never been cleaner, and our accountant is finally happy.",
    name: "Esther Kilonzo", role: "Operations Director, NGO, Nakuru", country: "Kenya",
  },
  {
    quote: "The Python course assumed zero knowledge and still got me building useful automation at work within two months. The pace was perfect.",
    name: "Chidi Okeke", role: "Junior Developer, Enugu", country: "Nigeria",
  },
  {
    quote: "What I value most is honesty. The course pages told me exactly what I would be able to do, and they delivered exactly that.",
    name: "Amina Hassan", role: "Marketing Lead, Dar es Salaam", country: "Tanzania",
  },
  {
    quote: "I enrolled from London expecting a regional platform. I got international-standard content with insights I could never get from a generic global course.",
    name: "James Carter", role: "Programme Manager, London", country: "United Kingdom",
  },
  {
    quote: "The AI for professionals course demystified everything. I now lead our department's automation working group.",
    name: "Naledi Khumalo", role: "Operations Manager, Johannesburg", country: "South Africa",
  },
];

export function TestimonialsPage({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Testimonials"
        title="What learners around the world say"
        text="From Nairobi to London, our learners are turning SkillBridge skills into real career movement. Here are some of their stories."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <Quote className="h-6 w-6 text-gold-400" />
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                ))}
              </div>
            </div>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">{t.quote}</blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="text-sm font-semibold">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
              <p className="mt-1 text-xs font-medium text-teal-700">{t.country}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-14 rounded-3xl bg-navy-950 px-6 py-12 text-center">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Your story could be next</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-navy-100/75">
          Join thousands of learners building practical skills and real careers with SkillBridge.
        </p>
        <Button variant="gold" size="lg" className="mt-6" onClick={() => navigate("/signup")}>Get Started</Button>
      </div>
    </div>
  );
}
