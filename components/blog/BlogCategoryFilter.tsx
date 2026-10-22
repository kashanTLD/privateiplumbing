"use client";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function BlogCategoryFilter({
  categories,
  active,
  onChange,
  align = "left",
}: {
  categories: readonly string[];
  active: string | null;
  onChange: (category: string | null) => void;
  align?: "left" | "center";
}) {
  const chips = [
    { label: "All", value: null as string | null },
    ...categories.map((c) => ({ label: c, value: c })),
  ];

  return (
    <div
      className={`flex flex-wrap gap-2 sm:gap-3 ${
        align === "center" ? "justify-center" : ""
      }`}
      role="group"
      aria-label="Filter posts by category"
    >
      {chips.map((chip) => {
        const isActive = active === chip.value;
        return (
          <button
            key={chip.label}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(chip.value)}
            className={`font-mono text-[0.68rem] tracking-[0.18em] uppercase transition-colors duration-300 ${focus} ${
              isActive
                ? "border border-gold bg-gold/15 px-3.5 py-2 text-gold"
                : "border border-gold/35 px-3.5 py-2 text-muted hover:border-gold/70 hover:text-paper"
            }`}
          >
            {chip.label}
          </button>
        );
      })}
    </div>
  );
}
