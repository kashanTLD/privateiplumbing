import type { BlogPostSection } from "@/lib/types";

export type ParsedMarkdown = {
  lede?: string;
  sections: BlogPostSection[];
  closing?: string;
};

const HEADING_RE = /^(#{2,3})\s*(.+)$/;

/** Split "Heading? Body continues..." / "Heading. Body..." into heading + body. */
function splitHeadingAndBody(raw: string): { heading: string; body?: string } {
  const text = raw.trim();
  // Prefer sentence end that looks like end of a title (question/period) then capital letter.
  const split = text.match(/^(.+?[.?])\s+([A-ZÀ-ÖØ-Þ].+)$/);
  if (split) {
    return { heading: split[1].trim(), body: split[2].trim() };
  }
  return { heading: text };
}

function normalizeMarkdown(markdown: string): string {
  return (
    markdown
      .replace(/\r\n/g, "\n")
      // "##Heading" → "## Heading"
      .replace(/^(#{2,3})([^\s#])/gm, "$1 $2")
      // "...text ##Heading" → newline before heading (with or without space after #)
      .replace(/([^\n])\s+(#{2,3})\s*/g, "$1\n\n$2 ")
      .trim()
  );
}

/**
 * Convert pasted Markdown into the site's BlogPostSection shape.
 */
export function parseMarkdownToSections(markdown: string): ParsedMarkdown {
  const normalized = normalizeMarkdown(markdown);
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
      ledeParagraphs.push(stripMarkdownHeadingPrefix(text));
    } else {
      currentParagraphs.push(stripMarkdownHeadingPrefix(text));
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
      const { heading, body } = splitHeadingAndBody(headingMatch[2]);
      currentHeading = heading;
      if (body) {
        currentParagraphs.push(body);
      }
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

  if (sections.length === 0 && ledeParagraphs.length > 0) {
    const [first, ...rest] = ledeParagraphs;
    return {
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

export function stripMarkdownHeadingPrefix(text: string): string {
  return text.replace(/^#{1,6}\s*/, "").trim();
}

export function normalizeHeadingKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/^#+\s*/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Drop a body section that repeats the page title (hero already shows it).
 * Its paragraphs become the lede when no separate lede exists.
 */
export function dedupeTitleSection(
  title: string,
  parsed: ParsedMarkdown,
): ParsedMarkdown {
  if (parsed.sections.length === 0) return parsed;

  const titleKey = normalizeHeadingKey(title);
  const [first, ...rest] = parsed.sections;
  const firstKey = normalizeHeadingKey(first.heading);

  if (!titleKey || firstKey !== titleKey) {
    return {
      ...parsed,
      lede: parsed.lede
        ? stripTitlePrefixFromLede(parsed.lede, title)
        : parsed.lede,
    };
  }

  const fromSection = (first.paragraphs ?? []).join("\n\n").trim();
  const lede = parsed.lede
    ? stripTitlePrefixFromLede(parsed.lede, title)
    : fromSection || undefined;

  return {
    lede: lede || undefined,
    sections: rest,
    closing: parsed.closing,
  };
}

function stripTitlePrefixFromLede(lede: string, title: string): string {
  let text = stripMarkdownHeadingPrefix(lede);
  const titleKey = normalizeHeadingKey(title);
  // Remove a leading copy of the title (with optional ##).
  const prefix = text.match(/^(#{1,6}\s*)?(.+?)([.?!])(\s+|$)/);
  if (prefix && normalizeHeadingKey(prefix[2] + prefix[3]) === titleKey) {
    text = text.slice(prefix[0].length).trim();
  } else if (normalizeHeadingKey(text).startsWith(titleKey)) {
    // Fallback: strip raw title string from the start.
    const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text
      .replace(new RegExp(`^(#{1,6}\\s*)?${escaped}\\s*`, "i"), "")
      .trim();
  }
  return text;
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
