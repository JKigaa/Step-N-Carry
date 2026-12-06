import { useState } from "react";
import { Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/layout/logo";
import { supabase } from "@/lib/supabase";

export function SignInPage({ navigate }: { navigate: (to: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (err) {
      setError(
        err.message.includes("Invalid login")
          ? "Incorrect email or password. Please try again."
          : "We could not sign you in. " + err.message
      );
      return;
    }
    navigate("/dashboard");
  }

  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy-950 p-10 lg:flex">
        <Logo variant="light" />
        <div>
          <h2 className="max-w-md text-3xl font-bold text-white">
            Welcome back. Your next skill is waiting.
          </h2>
          <p className="mt-4 max-w-md text-navy-100/70">
            Pick up where you left off, continue your courses and explore new
            opportunities matched to your skills.
          </p>
        </div>
        <p className="text-xs text-navy-100/50">Connecting Skills to Opportunities.</p>
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden"><Logo /></div>
          <h1 className="mt-6 text-2xl font-bold lg:mt-0">Log in to your account</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Access your courses, certificates and opportunities.
          </p>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" required value={email}
                  onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="pl-9" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button type="button" onClick={() => navigate("/forgot-password")}
                  className="text-xs font-medium text-teal-700 hover:underline">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type={show ? "text" : "password"} required value={password}
                  onChange={(e) => setPassword(e.target.value)} placeholder="Your password" className="pl-9 pr-10" />
                <button type="button" onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={show ? "Hide password" : "Show password"}>
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={busy}>
              <LogIn className="mr-2 h-4 w-4" /> {busy ? "Signing in..." : "Log in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to SkillBridge?{" "}
            <button onClick={() => navigate("/signup")} className="font-medium text-teal-700 hover:underline">
              Create your free account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
