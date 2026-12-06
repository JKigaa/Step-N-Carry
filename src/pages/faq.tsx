import { SectionHeading } from "@/components/store/section-heading";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const FAQS: { q: string; a: string }[] = [
  { q: "What is SkillBridge?", a: "SkillBridge is a global online learning and professional development platform with African roots and international standards. We offer practical courses, verifiable certificates and a direct bridge to jobs, internships and freelance opportunities." },
  { q: "Who can learn on SkillBridge?", a: "Anyone. Students, job seekers, professionals changing careers, business owners and remote workers use SkillBridge. Courses run from complete beginner to advanced level, and our learners span multiple countries and continents." },
  { q: "How much do courses cost?", a: "Many courses are completely free. Paid courses are one-time payments listed in Kenyan Shillings (KSh), typically between KSh 4,500 and KSh 12,500. There are no subscriptions or hidden fees." },
  { q: "What currency are prices in?", a: "Prices are shown in Kenyan Shillings (KSh). International learners can convert to their own currency using their bank or card rates at checkout. We plan to add automatic multi-currency display in future." },
  { q: "How do I pay for a course?", a: "We support M-Pesa and international debit and credit cards. After payment is verified, your enrolment is activated automatically and a receipt is saved to your account." },
  { q: "Are the certificates recognised?", a: "Every SkillBridge certificate carries a unique identification number and a public verification page that employers can check in seconds. Certificates confirm completion of our assessed, trainer-reviewed courses." },
  { q: "How long do I have access to a course?", a: "Forever. Once enrolled, you keep lifetime access to the course materials, including any future updates the trainer publishes." },
  { q: "Can I learn at my own pace?", a: "Yes. Courses are self-paced with video lessons, downloadable notes and exercises you complete on your own schedule, around work and family." },
  { q: "What happens if I fail an assessment?", a: "You can retake assessments. Trainers review written assignments and provide feedback so your next submission is stronger. There is no penalty for trying again." },
  { q: "Do you help with jobs after I finish?", a: "Yes. Our opportunities section lists jobs, internships, attachments, graduate programmes and freelance work from organisations in Kenya and around the world, open to all SkillBridge learners." },
  { q: "Can my organisation enrol a team?", a: "Absolutely. We offer bulk enrolment, custom course curation, consolidated reporting and invoicing for companies, NGOs and government teams. Contact us for a conversation." },
  { q: "Can I become a SkillBridge trainer?", a: "If you are a practising professional with a track record in your field, we would like to hear from you. Use the contact page and select trainer applications as your subject." },
];

export function FaqPage({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Frequently asked questions"
        title="Everything you need to know"
        text="Cannot find your answer? Contact us and a real person will reply within one business day."
      />
      <Accordion type="single" collapsible className="mt-10">
        {FAQS.map((f, i) => (
          <AccordionItem key={i} value={`q${i}`}>
            <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-12 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold">Still have questions?</h2>
        <p className="mt-2 text-sm text-muted-foreground">Our team is happy to help you choose the right course.</p>
        <Button className="mt-5" onClick={() => navigate("/contact")}>Contact us</Button>
      </div>
    </div>
  );
}
