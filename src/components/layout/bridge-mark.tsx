export function Bridge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 17c3.5-6 7-6 9-3s5.5 3 9-3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="3" cy="17" r="1.8" fill="currentColor" />
      <circle cx="21" cy="17" r="1.8" fill="currentColor" opacity="0.55" />
      <path d="M12 14V4m0 0 3 3m-3-3L9 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
