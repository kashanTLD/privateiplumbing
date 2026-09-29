export function DossierCorners({ className = "inset-3 text-gold" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <svg
        className="h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
      >
        <path d="M0 10V0H10" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        <path d="M90 0H100V10" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        <path d="M0 90V100H10" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        <path d="M90 100H100V90" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
