export function GoldRule({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "muted";
}) {
  const color = tone === "muted" ? "bg-gold-ink" : "bg-gold";
  return <span aria-hidden className={`block h-px w-full ${color} ${className}`} />;
}
