import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface VisitorCounts {
  today: number;
  month: number;
  year: number;
}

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

/** Compact "Visitors  Today | Month | Year" strip for the admin header. */
export function VisitorStatsBar({ className = '' }: { className?: string }) {
  const { counts, failed } = useVisitorCounts();
  const fmt = (n?: number) => (failed ? '–' : counts ? n!.toLocaleString() : '…');

  const items = [
    { label: 'Today', value: fmt(counts?.today) },
    { label: 'This month', value: fmt(counts?.month) },
    { label: 'This year', value: fmt(counts?.year) },
  ];

  return (
    <div
      className={`items-center gap-4 rounded-lg border border-border/60 bg-muted/40 px-3 py-1.5 ${className}`}
      title={failed ? 'Visitor stats unavailable — run the latest database migration' : 'Unique visitors to the store'}
    >
      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Eye className="h-4 w-4" /> Visitors
      </div>
      {items.map((i) => (
        <div key={i.label} className="text-center leading-tight">
          <p className="text-sm font-bold">{i.value}</p>
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{i.label}</p>
        </div>
      ))}
    </div>
  );
}
