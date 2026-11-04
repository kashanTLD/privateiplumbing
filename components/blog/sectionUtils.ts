import type { BlogPostSection } from "@/lib/types";

export type SectionKind =
  | "lead"
  | "evidence"
  | "checklist"
  | "panel"
  | "table"
  | "maintenance-intro"
  | "maintenance-step";

export function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isLabelParagraph(text: string) {
  return /^\*\*[^*]+\*\*$/.test(text.trim());
}

export function isBulletParagraph(text: string) {
  return text.trim().startsWith("• ");
}

const CAUSE_MARKERS = new Set([
  "**Common Cause**",
  "**Potential Causes**",
  "**Why It Matters?**",
  "**Why It Happens?**",
]);
const ACTION_MARKERS = new Set(["**Action Plan**", "**The Fix**"]);

export function hasCommonCause(section: BlogPostSection) {
  return (
    section.paragraphs?.some(
      (p) => CAUSE_MARKERS.has(p.trim()) || ACTION_MARKERS.has(p.trim()),
    ) ?? false
  );
}

export function hasBullets(section: BlogPostSection) {
  return section.paragraphs?.some(isBulletParagraph) ?? false;
}

function isShortMaintenanceStep(section: BlogPostSection) {
  const paragraphs = section.paragraphs ?? [];
  if (paragraphs.length === 0 || paragraphs.length > 2) return false;
  const totalChars = paragraphs.reduce((sum, p) => sum + p.length, 0);
  // Trio cards are for short tips only — long pasted blog sections must stay full-width.
  return totalChars <= 420;
}

export function classifySection(section: BlogPostSection): SectionKind {
  if (section.table) return "table";
  if (hasCommonCause(section)) return "evidence";
  if (hasBullets(section)) return "checklist";

  const h = section.heading.toLowerCase();
  if (h.includes("key signs")) return "lead";
  if (h.includes("protect your investment") || h.includes("annual maintenance")) {
    return "maintenance-intro";
  }
  if (
    (h.includes("flush the tank") ||
      h.includes("anode rod") ||
      h.includes("tpr valve")) &&
    isShortMaintenanceStep(section)
  ) {
    return "maintenance-step";
  }
  if (
    h.includes("over 10 years") ||
    h.includes("rusty") ||
    h.includes("discolored") ||
    h.includes("main tank") ||
    h.includes("frequent") ||
    h.includes("expensive repairs")
  ) {
    return "panel";
  }

  return "lead";
}

export function splitCommonCause(paragraphs: readonly string[]) {
  const body: string[] = [];
  const cause: string[] = [];
  const action: string[] = [];
  let mode: "body" | "cause" | "action" = "body";
  let causeLabel = "Common cause";
  let actionLabel = "Action plan";

  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim();
    if (CAUSE_MARKERS.has(trimmed)) {
      mode = "cause";
      causeLabel =
        trimmed === "**Potential Causes**"
          ? "Potential causes"
          : trimmed === "**Why It Matters?**"
            ? "Why it matters"
            : trimmed === "**Why It Happens?**"
              ? "Why it happens"
              : "Common cause";
      continue;
    }
    if (ACTION_MARKERS.has(trimmed)) {
      mode = "action";
      actionLabel = trimmed === "**The Fix**" ? "The fix" : "Action plan";
      continue;
    }
    if (mode === "body") body.push(paragraph);
    else if (mode === "cause") cause.push(paragraph);
    else action.push(paragraph);
  }

  return { body, cause, action, causeLabel, actionLabel };
}

export function splitChecklist(paragraphs: readonly string[]) {
  const intro: string[] = [];
  const bullets: string[] = [];
  let label: string | null = null;

  for (const p of paragraphs) {
    if (isLabelParagraph(p)) {
      label = p.replace(/\*\*/g, "");
      continue;
    }
    if (isBulletParagraph(p)) {
      bullets.push(p.replace(/^•\s*/, ""));
      continue;
    }
    intro.push(p);
  }

  return { intro, label, bullets };
}

/** How many prose paragraphs a section contributes (must match BlogArticlePage). */
export function countProseParagraphs(
  section: BlogPostSection,
  kind: SectionKind,
): number {
  const paragraphs = section.paragraphs ?? [];
  if (kind === "table") return paragraphs.length;
  if (kind === "evidence") {
    const { body, cause, action } = splitCommonCause(paragraphs);
    return body.length + cause.length + action.length;
  }
  if (kind === "checklist") {
    return splitChecklist(paragraphs).intro.length;
  }
  return paragraphs.length;
}
