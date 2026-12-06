import { BRAND } from "@/lib/brand";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Information we collect",
    body: [
      "When you register an account we collect your name, email address and, where applicable, payment-related records such as transaction references. When you learn on the platform we record your enrolments, lesson progress, assessment submissions and certificates.",
      "We do not collect more information than the platform needs to run, and we never sell personal data to third parties.",
    ],
  },
  {
    title: "2. How we use your information",
    body: [
      "Your information is used to operate your account, deliver courses you enrol in, verify payments, issue and verify certificates, send service notifications such as enrolment confirmations and, with your consent, optional newsletters.",
      "We also use aggregated, anonymous data to improve course quality and platform performance.",
    ],
  },
  {
    title: "3. Certificates and public information",
    body: [
      "Certificates display your full name, course, completion date and a unique certificate number. A public verification page allows anyone holding the certificate link or number to confirm its authenticity. No other personal information is exposed through verification.",
    ],
  },
  {
    title: "4. Payments",
    body: [
      "Payments are processed by our payment providers. We never store full card numbers or M-Pesa credentials on our servers. Payment credentials are transmitted directly to the provider over secure connections.",
    ],
  },
  {
    title: "5. Data security",
    body: [
      "We apply industry-standard safeguards including encrypted connections, access controls and least-privilege permissions on our infrastructure. Access to personal data is limited to authorised personnel with a legitimate need.",
    ],
  },
  {
    title: "6. Your rights",
    body: [
      "You may request a copy of the personal data we hold about you, request corrections, or request deletion of your account, subject to our obligation to retain transaction records where law requires it.",
      "To exercise any of these rights, contact us using the details on our contact page.",
    ],
  },
  {
    title: "7. Changes to this policy",
    body: [
      "We may update this policy as the platform evolves. Material changes will be announced on the platform and, where appropriate, by email. The version below indicates the last update.",
    ],
  },
];

export function PrivacyPage({ navigate }: { navigate: (to: string) => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">Legal</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: December 2026. Applies to {BRAND.name} ({BRAND.location.replace(". Serving learners worldwide.", "")}) and all associated services.</p>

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
        Questions about your data? Contact us.
      </button>
    </div>
  );
}
