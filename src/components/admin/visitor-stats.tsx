import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface VisitorCounts {
  today: number;
  month: number;
  year: number;
}

const HIDDEN_KEY = 'snc_admin_visitor_stats_hidden';

function useVisitorCounts() {
  const [counts, setCounts] = useState<VisitorCounts | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    supabase.rpc('get_visitor_stats').then(({ data, error }) => {
      if (cancelled) return;
      const row = Array.isArray(data) ? data[0] : data;
      if (error || !row) { setFailed(true); return; }
      setCounts({
        today: Number(row.visitors_today ?? 0),
        month: Number(row.visitors_month ?? 0),
        year: Number(row.visitors_year ?? 0),
      });
    });
    return () => { cancelled = true; };
  }, []);

  return { counts, failed };
}

/** Remembers whether the admin hid the numbers, so it survives refreshes. */
function useHiddenPreference() {
  const [hidden, setHidden] = useState<boolean>(() => {
    try { return localStorage.getItem(HIDDEN_KEY) === '1'; } catch { return false; }
  });

  function toggle() {
    setHidden((prev) => {
      const next = !prev;
      try { localStorage.setItem(HIDDEN_KEY, next ? '1' : '0'); } catch { /* storage blocked: fine */ }
      return next;
    });
  }

  return { hidden, toggle };
}

/** Compact "Visitors  Today | Month | Year" strip for the admin header. Click the eye to hide/show. */
export function VisitorStatsBar({ className = '' }: { className?: string }) {
  const { counts, failed } = useVisitorCounts();
  const { hidden, toggle } = useHiddenPreference();
  const fmt = (n?: number) => (failed ? '–' : counts ? n!.toLocaleString() : '…');

  const items = [
    { label: 'Today', value: fmt(counts?.today) },
    { label: 'This month', value: fmt(counts?.month) },
    { label: 'This year', value: fmt(counts?.year) },
  ];

  const Icon = hidden ? EyeOff : Eye;

  return (
    <div
      className={`items-center gap-4 rounded-lg border border-border/60 bg-muted/40 px-3 py-1.5 ${className}`}
      title={failed ? 'Visitor stats unavailable — run the latest database migration' : 'Unique visitors to the store'}
    >
      <button
        type="button"
        onClick={toggle}
        aria-pressed={hidden}
        aria-label={hidden ? 'Show visitor numbers' : 'Hide visitor numbers'}
        title={hidden ? 'Show visitor numbers' : 'Hide visitor numbers'}
        className="flex items-center gap-1.5 rounded-md text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Icon className="h-4 w-4" /> Visitors
      </button>
      {!hidden &&
        items.map((i) => (
          <div key={i.label} className="text-center leading-tight">
            <p className="text-sm font-bold">{i.value}</p>
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{i.label}</p>
          </div>
        ))}
    </div>
  );
}
