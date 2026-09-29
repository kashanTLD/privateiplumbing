export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 36" aria-hidden className={className} fill="none">
      <path d="M6 4H22" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 4V32" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 32H22" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
