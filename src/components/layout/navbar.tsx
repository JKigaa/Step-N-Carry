import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Pricing", href: "/pricing" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ navigate, path }: { navigate: (to: string) => void; path: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const isActive = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all",
        scrolled ? "border-border bg-white/95 shadow-sm backdrop-blur" : "border-transparent bg-white"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate("/")} aria-label="SkillBridge home" className="shrink-0">
          <Logo />
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => navigate(l.href)}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(l.href)
                  ? "bg-teal-50 text-teal-700"
                  : "text-foreground/80 hover:bg-muted hover:text-foreground"
              )}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" onClick={() => navigate("/signin")}>Log in</Button>
          <Button onClick={() => navigate("/signup")}>Get Started</Button>
        </div>

        <button
          className="rounded-lg p-2 text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-4 pb-4 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => navigate(l.href)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-left text-sm font-medium",
                  isActive(l.href) ? "bg-teal-50 text-teal-700" : "text-foreground/80"
                )}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="mt-3 flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => navigate("/signin")}>Log in</Button>
            <Button className="flex-1" onClick={() => navigate("/signup")}>Get Started</Button>
          </div>
        </div>
      )}
    </header>
  );
}
