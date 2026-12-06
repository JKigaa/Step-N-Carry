import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { BRAND } from "@/lib/brand";

export function Footer({ navigate }: { navigate: (to: string) => void }) {
  const cols: { title: string; links: { label: string; href: string }[] }[] = [
    {
      title: "Platform",
      links: [
        { label: "Browse Courses", href: "/courses" },
        { label: "Pricing and Enrolment", href: "/pricing" },
        { label: "Testimonials", href: "/testimonials" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Contact Us", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms and Conditions", href: "/terms" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Log in", href: "/signin" },
        { label: "Create Account", href: "/signup" },
      ],
    },
  ];

  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-100/70">
              A global skills-development and online learning platform with African roots
              and international standards. Learn practical skills, earn recognised
              certificates and connect to real opportunities.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-navy-100/70">
              <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-teal-400" /> {BRAND.email}</li>
              <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-teal-400" /> {BRAND.phone}</li>
              <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-teal-400" /> {BRAND.location}</li>
            </ul>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => navigate(l.href)}
                      className="text-sm text-navy-100/70 transition-colors hover:text-teal-300"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-navy-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} SkillBridge. All rights reserved.</p>
          <p>{BRAND.tagline}.</p>
        </div>
      </div>
    </footer>
  );
}
