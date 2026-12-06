import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/layout/logo";
import { supabase } from "@/lib/supabase";

export function SignUpPage({ navigate }: { navigate: (to: string) => void }) {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("The two passwords do not match.");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.fullName, role: "student" } },
    });
    setBusy(false);
    if (err) {
      setError(
        err.message.includes("already registered")
          ? "An account with this email already exists. Try logging in instead."
          : "We could not create your account. " + err.message
      );
      return;
    }
    navigate("/dashboard");
  }

  const strength = form.password.length >= 12 ? "Strong" : form.password.length >= 8 ? "Good" : form.password.length > 0 ? "Too short" : "";

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy-950 p-10 lg:flex">
        <Logo variant="light" />
        <div>
          <h2 className="max-w-md text-3xl font-bold text-white">
            Start learning today. It costs nothing to begin.
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-navy-100/75">
            {["Free starter courses available immediately", "Verifiable certificates employers can check", "Jobs, internships and freelance work in one place"].map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" /> {b}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-navy-100/50">Connecting Skills to Opportunities.</p>
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden"><Logo /></div>
          <h1 className="mt-6 text-2xl font-bold lg:mt-0">Create your account</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">Join thousands of learners building practical skills.</p>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="fullName" required value={form.fullName} onChange={set("fullName")} placeholder="Your full name" className="pl-9" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" required value={form.email} onChange={set("email")} placeholder="you@example.com" className="pl-9" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type={show ? "text" : "password"} required value={form.password} onChange={set("password")} placeholder="At least 8 characters" className="pl-9 pr-10" />
                <button type="button" onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={show ? "Hide password" : "Show password"}>
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {strength && (
                <p className={"text-xs " + (strength === "Too short" ? "text-destructive" : "text-teal-700")}>Password strength: {strength}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm">Confirm password</Label>
              <Lock className="hidden" />
              <Input id="confirm" type={show ? "text" : "password"} required value={form.confirm} onChange={set("confirm")} placeholder="Repeat your password" />
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              By creating an account you agree to our{" "}
              <button type="button" onClick={() => navigate("/terms")} className="font-medium text-teal-700 hover:underline">Terms and Conditions</button>
              {" "}and{" "}
              <button type="button" onClick={() => navigate("/privacy")} className="font-medium text-teal-700 hover:underline">Privacy Policy</button>.
            </p>

            {error && (
              <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={busy}>
              <UserPlus className="mr-2 h-4 w-4" /> {busy ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button onClick={() => navigate("/signin")} className="font-medium text-teal-700 hover:underline">
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
