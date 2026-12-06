import { Bridge } from "@/components/layout/bridge-mark";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isLight = variant === "light";
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-600 text-white shadow-sm">
        <Bridge className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-bold tracking-tight ${isLight ? "text-white" : "text-navy-950"}`}>
          Skill<span className="text-teal-600">Bridge</span>
        </span>
        <span className={`block text-[10px] font-medium uppercase tracking-[0.14em] ${isLight ? "text-navy-100/80" : "text-muted-foreground"}`}>
          Skills to Opportunities
        </span>
      </span>
    </span>
  );
}
