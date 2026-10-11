import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';

const VISITOR_KEY = 'snc_visitor_id';
const LOGGED_KEY = 'snc_visit_logged_on';
const BOT_PATTERN = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

function getVisitorId(): string {
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

/**
 * Records one anonymous visit per browser per day for the storefront.
 * Skips admins, admin pages and obvious bots so the numbers reflect real shoppers.
 * The server also de-duplicates, so this is just to avoid needless calls.
 */
export function useVisitTracker(opts: { authLoading: boolean; isAdmin: boolean; isAdminRoute: boolean }) {
  const { authLoading, isAdmin, isAdminRoute } = opts;

  useEffect(() => {
    if (authLoading || isAdmin || isAdminRoute) return;
    if (BOT_PATTERN.test(navigator.userAgent)) return;

    try {
      const today = new Date().toDateString();
      if (localStorage.getItem(LOGGED_KEY) === today) return;

      supabase.rpc('record_site_visit', { p_visitor_id: getVisitorId() }).then(({ error }) => {
        if (!error) localStorage.setItem(LOGGED_KEY, today);
      });
    } catch {
      // Storage blocked (private mode etc.) -- tracking is best-effort, never break the site.
    }
  }, [authLoading, isAdmin, isAdminRoute]);
}
