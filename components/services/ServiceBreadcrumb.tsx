import Link from "next/link";

export function ServiceBreadcrumb({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="font-mono text-[0.68rem] tracking-[0.2em] text-muted uppercase"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={`${item.label}-${index}`}>
            {index > 0 ? <span className="mx-2 text-muted/50">/</span> : null}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-gold transition-colors hover:text-gold-highlight"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-paper" : "text-gold"}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
