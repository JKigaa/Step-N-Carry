import { useEffect, useState } from "react";
import { Megaphone, Settings } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { PortalGuard } from "@/components/store/portal-guard";
import { ADMIN_LINKS } from "@/pages/admin/dashboard";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { BRAND } from "@/lib/brand";

interface Announcement { id: string; title: string; body: string; created_at: string }

export function AdminSettingsPage({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.title = "Platform Settings - SkillBridge";
    (async () => {
      const { data } = await supabase.from("announcements").select("id, title, body, created_at").order("created_at", { ascending: false });
      setAnnouncements(data ?? []);
    })();
  }, []);

  async function post() {
    if (!title.trim() || !body.trim()) return;
    setSaving(true);
    const { error: err } = await supabase.from("announcements").insert({ title, body });
    setSaving(false);
    if (err) { setError(err.message); return; }
    setTitle(""); setBody("");
    const { data } = await supabase.from("announcements").select("id, title, body, created_at").order("created_at", { ascending: false });
    setAnnouncements(data ?? []);
  }

  return (
    <PortalGuard navigate={navigate} allowed={["admin"]}>
      <PortalLayout navigate={navigate} path={path} links={ADMIN_LINKS} title="Administration">
        <div className="mx-auto max-w-6xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Announcements and Settings</h1>
          <p className="mt-1.5 text-muted-foreground">Platform-wide communication and configuration.</p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-bold"><Megaphone className="h-5 w-5 text-teal-600" /> Post an announcement</h2>
              <div className="mt-5 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="atitle">Title</Label>
                  <Input id="atitle" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. New courses this month" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="abody">Message</Label>
                  <textarea
                    id="abody" rows={4} value={body} onChange={(e) => setBody(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm"
                    placeholder="What should everyone know?"
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button onClick={post} disabled={saving || !title.trim() || !body.trim()}>
                  {saving ? "Posting..." : "Post announcement"}
                </Button>
              </div>

              <div className="mt-8 space-y-3">
                {announcements.map((a) => (
                  <div key={a.id} className="rounded-xl bg-muted/50 p-4">
                    <p className="text-sm font-semibold">{a.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{a.body}</p>
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      {new Date(a.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-bold"><Settings className="h-5 w-5 text-teal-600" /> Platform configuration</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                  <dt className="font-medium">Contact email</dt>
                  <dd className="text-muted-foreground">{BRAND.email}</dd>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                  <dt className="font-medium">Base currency</dt>
                  <dd className="text-muted-foreground">Kenyan Shilling (KSh)</dd>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                  <dt className="font-medium">Payments</dt>
                  <dd><Badge variant="secondary">M-Pesa pending setup</Badge></dd>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                  <dt className="font-medium">Email delivery</dt>
                  <dd><Badge variant="secondary">Pending setup</Badge></dd>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                  <dt className="font-medium">Roles</dt>
                  <dd className="text-muted-foreground">Student, Trainer, Admin</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                Payment provider (M-Pesa and card) and transactional email need their provider
                credentials configured securely before going live. No provider credentials are
                stored in the app itself.
              </p>
            </section>
          </div>
        </div>
      </PortalLayout>
    </PortalGuard>
  );
}
