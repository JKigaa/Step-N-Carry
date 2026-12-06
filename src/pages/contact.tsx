import { useState } from "react";
import { Clock, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeading } from "@/components/store/section-heading";
import { BRAND } from "@/lib/brand";

export function ContactPage({ navigate }: { navigate: (to: string) => void }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact us"
        title="We would love to hear from you"
        text="Questions about courses, enrolment, partnerships or organisational training? Send us a message and our team will respond within one business day."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[380px_1fr]">
        <div className="space-y-4">
          {[
            { icon: Mail, title: "Email us", value: BRAND.email, note: "For all enquiries, anytime." },
            { icon: Phone, title: "Call or WhatsApp", value: BRAND.phone, note: "Monday to Friday, 8am to 6pm EAT." },
            { icon: MapPin, title: "Visit or write", value: BRAND.location, note: "Fully online, serving every timezone." },
          ].map((c) => (
            <div key={c.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">{c.title}</p>
                <p className="mt-0.5 text-sm text-foreground/90">{c.value}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.note}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl bg-navy-950 p-5 text-sm text-navy-100/80">
            <p className="flex items-center gap-2 font-semibold text-white"><Clock className="h-4 w-4 text-teal-400" /> Response times</p>
            <p className="mt-2">General enquiries: within one business day.</p>
            <p className="mt-1">Enrolment and payment issues: within four working hours.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          {sent ? (
            <div className="grid h-full min-h-[400px] place-content-center gap-4 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-50 text-teal-600">
                <MessageSquare className="h-7 w-7" />
              </span>
              <h2 className="text-2xl font-bold">Message received</h2>
              <p className="mx-auto max-w-sm text-sm text-muted-foreground">
                Thank you for reaching out. Our team will reply to your email within one business day.
              </p>
              <Button variant="outline" className="mx-auto" onClick={() => navigate("/")}>Back to home</Button>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={async (e) => {
                e.preventDefault();
                setSending(true);
                await new Promise((r) => setTimeout(r, 700));
                setSending(false);
                setSent(true);
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input id="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" required placeholder="What is your message about?" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" required rows={6} placeholder="Tell us how we can help..." />
              </div>
              <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
                <Send className="mr-2 h-4 w-4" /> {sending ? "Sending..." : "Send message"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
