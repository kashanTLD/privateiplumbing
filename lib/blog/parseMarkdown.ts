import type { BlogPostSection } from "@/lib/types";

export type ParsedMarkdown = {
  lede?: string;
  sections: BlogPostSection[];
  closing?: string;
};

const HEADING_RE = /^(#{2,3})\s*(.+)$/;

/**
 * Convert pasted Markdown into the site's BlogPostSection shape.
 * - Text block before the first ## heading becomes lede
 * - ## / ### headings start sections (space after # optional)
 * - Embedded "## Heading" mid-paragraph is split into a new section
 * - Paragraphs and • / - / * list lines become paragraphs
 */
export function parseMarkdownToSections(markdown: string): ParsedMarkdown {
  const normalized = markdown
    .replace(/\r\n/g, "\n")
    // Turn inline "## Heading" into real line breaks so paste-from-Word still works.
    .replace(/([^\n])\s+(#{2,3})\s+/g, "$1\n\n$2 ")
    .trim();
  if (!normalized) {
    return { sections: [] };
  }

  const lines = normalized.split("\n");
  const sections: BlogPostSection[] = [];
  let ledeParagraphs: string[] = [];
  let currentHeading: string | null = null;
  let currentParagraphs: string[] = [];
  let buffer = "";

  const flushBuffer = () => {
    const text = buffer.trim();
    buffer = "";
    if (!text) return;
    if (currentHeading === null) {
      ledeParagraphs.push(text);
    } else {
      currentParagraphs.push(text);
    }
  };

  const flushSection = () => {
    flushBuffer();
    if (currentHeading === null) return;
    sections.push({
      heading: currentHeading,
      paragraphs: currentParagraphs.length ? [...currentParagraphs] : undefined,
    });
    currentHeading = null;
    currentParagraphs = [];
  };

  for (const rawLine of lines) {
    const headingMatch = HEADING_RE.exec(rawLine.trim());
    if (headingMatch) {
      flushSection();
      currentHeading = headingMatch[2].trim();
      continue;
    }

    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushBuffer();
      continue;
    }

    const listMatch = /^[-*•]\s+(.+)$/.exec(trimmed);
    if (listMatch) {
      flushBuffer();
      const item = `• ${listMatch[1].trim()}`;
      if (currentHeading === null) {
        ledeParagraphs.push(item);
      } else {
        currentParagraphs.push(item);
      }
      continue;
    }

    buffer = buffer ? `${buffer} ${trimmed}` : trimmed;
  }

  flushSection();

  // If the author pasted only body text with no headings, keep one readable section.
  if (sections.length === 0 && ledeParagraphs.length > 0) {
    const [first, ...rest] = ledeParagraphs;
    return {
      lede: undefined,
      sections: [
        {
          heading: "Overview",
          paragraphs: [first, ...rest],
        },
      ],
    };
  }

  let closing: string | undefined;
  if (sections.length > 0) {
    const last = sections[sections.length - 1];
    if (
      /^closing$/i.test(last.heading) ||
      /^conclusion$/i.test(last.heading) ||
      /^don'?t wait/i.test(last.heading)
    ) {
      closing = (last.paragraphs ?? []).join(" ").trim() || last.heading;
      sections.pop();
    }
  }

  const lede =
    ledeParagraphs.length > 0 ? ledeParagraphs.join("\n\n") : undefined;

  return { lede, sections, closing };
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
