import { useState, type ReactNode } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

export interface PortalLink {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function PortalLayout({
  navigate,
  path,
  links,
  accent = "teal",
  title,
  children,
}: {
  navigate: (to: string) => void;
  path: string;
  links: PortalLink[];
  accent?: "teal" | "gold";
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { profile } = useAuth();

  const isActive = (href: string) =>
    href === "/dashboard" ? path === href : path === href || path.startsWith(href + "/");

  const nav = (
    <nav className="flex flex-col gap-1">
      {links.map((l) => (
        <button
          key={l.href}
          onClick={() => { navigate(l.href); setOpen(false); }}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
            isActive(l.href)
              ? accent === "gold"
                ? "bg-gold-400/15 text-gold-300"
                : "bg-teal-500/15 text-teal-300"
              : "text-navy-100/70 hover:bg-white/5 hover:text-white"
          )}
        >
          <l.icon className="h-4.5 w-4.5" /> {l.label}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 flex-col justify-between bg-navy-950 p-5 lg:flex">
        <div>
          <p className="px-2 text-xs font-semibold uppercase tracking-wider text-navy-100/50">{title}</p>
          <div className="mt-4">{nav}</div>
        </div>
        <div className="space-y-3 border-t border-white/10 pt-4">
          {profile && (
            <div className="px-2">
              <p className="truncate text-sm font-medium text-white">{profile.full_name || "Learner"}</p>
              <p className="text-xs capitalize text-navy-100/60">{profile.role} account</p>
            </div>
          )}
          <button
            onClick={async () => { await supabase.auth.signOut(); navigate("/"); }}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-navy-100/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            <LogOut className="h-4.5 w-4.5" /> Log out
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="sticky top-16 z-40 flex w-full items-center justify-between border-b border-border bg-navy-950 px-4 py-3 lg:hidden">
        <p className="text-sm font-semibold text-white">{title}</p>
        <button onClick={() => setOpen((v) => !v)} className="rounded-lg p-2 text-white" aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="fixed inset-x-0 top-[7.5rem] z-40 bg-navy-950 p-4 shadow-xl lg:hidden">
          {nav}
          <button
            onClick={async () => { await supabase.auth.signOut(); navigate("/"); }}
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-navy-100/70 hover:bg-white/5"
          >
            <LogOut className="h-4.5 w-4.5" /> Log out
          </button>
        </div>
      )}

      <main className="min-w-0 flex-1 bg-background">
        {children}
      </main>
    </div>
  );
}
