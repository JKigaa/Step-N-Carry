import { useState } from "react";
import { ArrowLeft, KeyRound, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";

export function ForgotPasswordPage({ navigate }: { navigate: (to: string) => void }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.resetPasswordForEmail(email);
    setBusy(false);
    if (err) {
      setError("We could not send the reset email. " + err.message);
      return;
    }
    setSent(true);
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      {sent ? (
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-50 text-teal-600">
            <MailCheck className="h-7 w-7" />
          </span>
          <h1 className="mt-5 text-2xl font-bold">Check your email</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            If an account exists for {email}, we have sent a password reset link. Follow the link in the email to choose a new password.
          </p>
          <Button variant="outline" className="mt-6" onClick={() => navigate("/signin")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to log in
          </Button>
        </div>
      ) : (
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-50 text-teal-700">
            <KeyRound className="h-6 w-6" />
          </span>
          <h1 className="mt-5 text-2xl font-bold">Reset your password</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter the email address on your account and we will send you a secure reset link.
          </p>
          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            {error && <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}
            <Button type="submit" size="lg" className="w-full" disabled={busy}>
              {busy ? "Sending..." : "Send reset link"}
            </Button>
          </form>
          <button onClick={() => navigate("/signin")} className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to log in
          </button>
        </div>
      )}
    </div>
  );
}
