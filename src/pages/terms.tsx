import { BRAND } from "@/lib/brand";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Acceptance of terms",
    body: [
      "By creating an account, enrolling in a course or otherwise using SkillBridge, you agree to these Terms and Conditions. If you do not agree, please do not use the platform.",
    ],
  },
  {
    title: "2. Accounts and eligibility",
    body: [
      "You must provide accurate registration information and keep it current. You are responsible for the confidentiality of your password and for all activity under your account. Accounts may not be shared between individuals.",
      "SkillBridge accounts are for the named person. Organisational enrolments may be managed through designated administrators.",
    ],
  },
  {
    title: "3. Courses and content",
    body: [
      "All course content, including videos, documents, assessments and branding, is owned by SkillBridge or its trainers and is licensed to you for personal learning use only. Redistribution, resale or systematic downloading of course material is prohibited.",
      "Course availability may change; courses may be updated, replaced or retired. Enrolled learners retain access to completed and in-progress enrolments as described at enrolment.",
    ],
  },
  {
    title: "4. Payments, pricing and refunds",
    body: [
      "Prices are listed in Kenyan Shillings (KSh) and are payable through our supported payment channels before access is granted to paid courses. Where payment verification is pending, access may be temporarily withheld.",
      "A satisfaction guarantee applies to individual course purchases: contact us within 30 days of payment if a course does not deliver what its page promised and we will review your request for a refund.",
      "Organisational and bulk enrolments follow the invoicing terms of their agreement.",
    ],
  },
  {
    title: "5. Certificates",
    body: [
      "Certificates are issued only after all required assessments for a course are passed. SkillBridge may revoke a certificate where it was obtained through fraud, impersonation or a material breach of these terms.",
      "Certificates confirm completion of a SkillBridge course and carry a unique identification number verifiable through our public verification page.",
    ],
  },
  {
    title: "6. Acceptable use",
    body: [
      "You agree not to misuse the platform, including attempting unauthorised access, disrupting service, infringing others' rights, submitting plagiarised work or impersonating another person in assessments.",
      "We may suspend or terminate accounts that breach these terms, with notice where practicable.",
    ],
  },
  {
    title: "7. Opportunities listings",
    body: [
      "Opportunity listings (jobs, internships, freelance and similar) are provided for information. SkillBridge vets listings reasonably but is not a party to any employment or contract formed between you and a third-party organisation. Apply and negotiate with due care.",
    ],
  },
  {
    title: "8. Liability",
    body: [
      "The platform is provided with reasonable skill and care but without warranty of uninterrupted availability. To the extent permitted by law, SkillBridge is not liable for indirect or consequential losses arising from use of the platform.",
    ],
  },
  {
    title: "9. Governing law and contact",
    body: [
      "These terms are governed by the laws of Kenya, without prejudice to mandatory consumer protections in your country of residence. Questions about these terms can be sent to " + BRAND.email + ".",
    ],
  },
];

export function TermsPage({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">Legal</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Terms and Conditions</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: December 2026. These terms govern your use of {BRAND.name}.</p>

      <div className="mt-10 space-y-8">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="text-lg font-bold">{s.title}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>
            ))}
          </section>
        ))}
      </div>

      <button onClick={() => navigate("/contact")} className="mt-10 text-sm font-medium text-teal-700 hover:underline">
        Questions? Contact us.
      </button>
    </div>
  );
}
