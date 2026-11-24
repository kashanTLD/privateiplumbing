"use client";

import { useMemo, useRef, type ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogCard } from "@/components/blog/BlogCard";
import {
  BlogProse,
  BlogProseImageProvider,
} from "@/components/blog/BlogProseImageContext";
import { BlogToc } from "@/components/blog/BlogToc";
import {
  classifySection,
  countProseParagraphs,
  slugifyHeading,
  splitChecklist,
  splitCommonCause,
  type SectionKind,
} from "@/components/blog/sectionUtils";
import { CaseContactBanner } from "@/components/cases/CaseContactBanner";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { GoldRule } from "@/components/graphics/GoldRule";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { BlogPost, BlogPostSection } from "@/lib/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) {
      return (
        <strong key={`${keyPrefix}-b-${index}`} className="font-semibold text-paper">
          {bold[1]}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-t-${index}`}>{part}</span>;
  });
}

function renderRichText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!match) return <span key={index}>{renderInline(part, String(index))}</span>;

    const [, label, href] = match;
    return (
      <Link
        key={index}
        href={href}
        className={`font-semibold text-gold underline-offset-4 transition-colors hover:text-gold-highlight hover:underline ${focus}`}
      >
        {label}
      </Link>
    );
  });
}

type Classified = {
  section: BlogPostSection;
  kind: SectionKind;
  id: string;
};

function LeadBlock({
  section,
  id,
  proseStart,
}: {
  section: BlogPostSection;
  id: string;
  proseStart: number;
}) {
  return (
    <section id={id} className="scroll-mt-28" data-blog-block>
      <h2 className="font-display text-3xl leading-[0.95] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-4xl">
        {section.heading}
      </h2>
      <div className="mt-5 space-y-4 border-l border-gold/40 pl-5">
        {section.paragraphs?.map((paragraph, localIndex) => (
          <BlogProse
            key={`${id}-p-${localIndex}`}
            text={paragraph}
            index={proseStart + localIndex}
            className="text-base leading-relaxed text-muted"
            rich={renderRichText}
          />
        ))}
      </div>
    </section>
  );
}

function EvidenceCard({
  section,
  id,
  index,
  proseStart,
}: {
  section: BlogPostSection;
  id: string;
  index: number;
  proseStart: number;
}) {
  const { body, cause, action, causeLabel, actionLabel } = splitCommonCause(
    section.paragraphs ?? [],
  );
  const number = String(index + 1).padStart(2, "0");
  const actionStart = proseStart + body.length + cause.length;

  return (
    <section
      id={id}
      data-blog-block
      className="scroll-mt-28 relative bg-panel px-5 py-7 transition-colors duration-500 hover:bg-gold/5 sm:px-7 sm:py-8"
    >
      <DossierCorners className="inset-3 text-gold/50" />
      <div className="relative flex items-start gap-4">
        <span className="font-mono text-[0.72rem] tracking-[0.2em] text-gold uppercase">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl leading-[0.95] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-3xl">
            {section.heading}
          </h2>
          <div className="mt-4 space-y-3">
            {body.map((paragraph, localIndex) => (
              <BlogProse
                key={`${id}-body-${localIndex}`}
                text={paragraph}
                index={proseStart + localIndex}
                className="text-sm leading-relaxed text-muted sm:text-base"
                rich={renderRichText}
              />
            ))}
          </div>
          {cause.length > 0 ? (
            <aside className="mt-6 border border-gold/35 bg-ink/40 px-4 py-4 sm:px-5">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-gold uppercase">
                {causeLabel}
              </p>
              <div className="mt-3 space-y-3">
                {cause.map((paragraph, localIndex) => (
                  <BlogProse
                    key={`${id}-cause-${localIndex}`}
                    text={paragraph}
                    index={proseStart + body.length + localIndex}
                    className="text-sm leading-relaxed text-muted sm:text-[0.95rem]"
                    rich={renderRichText}
                  />
                ))}
              </div>
            </aside>
          ) : null}
          {action.length > 0 ? (
            <aside className="mt-4 border border-gold/25 bg-gold/5 px-4 py-4 sm:px-5">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-gold uppercase">
                {actionLabel}
              </p>
              <div className="mt-3 space-y-3">
                {action.map((paragraph, localIndex) => (
                  <BlogProse
                    key={`${id}-action-${localIndex}`}
                    text={paragraph}
                    index={actionStart + localIndex}
                    className="text-sm leading-relaxed text-muted sm:text-[0.95rem]"
                    rich={renderRichText}
                  />
                ))}
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ChecklistBand({
  section,
  id,
  proseStart,
}: {
  section: BlogPostSection;
  id: string;
  proseStart: number;
}) {
  const { intro, label, bullets } = splitChecklist(section.paragraphs ?? []);

  return (
    <section id={id} className="scroll-mt-28" data-blog-block>
      <div className="bg-gold px-5 py-10 sm:px-8 sm:py-12">
        <p className="font-mono text-[0.68rem] tracking-[0.2em] text-ink/70 uppercase">
          Replacement flags
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-[0.95] font-extrabold tracking-[-0.02em] text-ink uppercase sm:text-4xl">
          {section.heading}
        </h2>
        <div className="mt-5 max-w-3xl space-y-3">
          {intro.map((paragraph, localIndex) => (
            <BlogProse
              key={`${id}-intro-${localIndex}`}
              text={paragraph}
              index={proseStart + localIndex}
              className="text-sm leading-relaxed text-ink/80 sm:text-base"
              rich={renderRichText}
            />
          ))}
        </div>
        {label ? (
          <p className="mt-8 font-mono text-[0.68rem] tracking-[0.2em] text-ink uppercase">
            {label}
          </p>
        ) : null}
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {bullets.map((bullet, index) => (
            <li
              key={bullet}
              className="flex gap-3 bg-white/90 px-4 py-4 text-sm leading-snug text-dossier-ink shadow-[0_8px_20px_rgb(0_0_0/0.08)] sm:text-[0.95rem]"
            >
              <span className="font-mono text-[0.65rem] tracking-[0.16em] text-gold-ink uppercase">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PanelBlock({
  section,
  id,
  proseStart,
}: {
  section: BlogPostSection;
  id: string;
  proseStart: number;
}) {
  return (
    <section
      id={id}
      data-blog-block
      className="scroll-mt-28 border border-gold/20 bg-panel/60 px-5 py-6 transition-colors duration-500 hover:border-gold/40 hover:bg-gold/5 sm:px-6 sm:py-7"
    >
      <h2 className="font-display text-2xl leading-[0.95] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-3xl">
        {section.heading}
      </h2>
      <div className="mt-4 space-y-3">
        {section.paragraphs?.map((paragraph, localIndex) => (
          <BlogProse
            key={`${id}-p-${localIndex}`}
            text={paragraph}
            index={proseStart + localIndex}
            className="text-sm leading-relaxed text-muted sm:text-base"
            rich={renderRichText}
          />
        ))}
      </div>
    </section>
  );
}

function ComparisonTable({
  section,
  id,
  proseStart,
}: {
  section: BlogPostSection;
  id: string;
  proseStart: number;
}) {
  const table = section.table;
  if (!table) return null;

  return (
    <section id={id} className="scroll-mt-28" data-blog-block>
      <h2 className="font-display text-3xl leading-[0.95] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-4xl">
        {section.heading}
      </h2>
      {section.paragraphs && section.paragraphs.length > 0 ? (
        <div className="mt-5 max-w-3xl space-y-3">
          {section.paragraphs.map((paragraph, localIndex) => (
            <BlogProse
              key={`${id}-p-${localIndex}`}
              text={paragraph}
              index={proseStart + localIndex}
              className="text-base leading-relaxed text-muted"
              rich={renderRichText}
            />
          ))}
        </div>
      ) : null}
      <div className="relative mt-6 overflow-hidden bg-panel">
        <DossierCorners className="inset-3 text-gold/40" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-lg border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-gold/35 bg-ink/50">
                {table.headers.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-4 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-gold uppercase sm:px-5"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rowIndex) => (
                <tr
                  key={row.join("|")}
                  className={`border-b border-gold/15 last:border-b-0 ${
                    rowIndex % 2 === 1 ? "bg-ink/25" : ""
                  }`}
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={`px-4 py-4 leading-relaxed sm:px-5 ${
                        cellIndex === 0
                          ? "font-medium text-paper"
                          : "text-muted"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function MaintenanceIntro({
  section,
  id,
  proseStart,
}: {
  section: BlogPostSection;
  id: string;
  proseStart: number;
}) {
  return (
    <section id={id} className="scroll-mt-28" data-blog-block>
      <Eyebrow>Protect the file</Eyebrow>
      <h2 className="mt-3 font-display text-3xl leading-[0.95] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-4xl lg:text-5xl">
        {section.heading}
      </h2>
      <div className="mt-5 max-w-3xl space-y-4">
        {section.paragraphs?.map((paragraph, localIndex) => (
          <BlogProse
            key={`${id}-p-${localIndex}`}
            text={paragraph}
            index={proseStart + localIndex}
            className="text-base leading-relaxed text-muted"
            rich={renderRichText}
          />
        ))}
      </div>
    </section>
  );
}

function MaintenanceTrio({
  steps,
  proseStart,
}: {
  steps: Classified[];
  proseStart: number;
}) {
  const stepStarts: number[] = [];
  let cursor = proseStart;
  for (const step of steps) {
    stepStarts.push(cursor);
    cursor += step.section.paragraphs?.length ?? 0;
  }

  return (
    <div
      className={`grid gap-4 sm:gap-5 ${
        steps.length >= 3
          ? "sm:grid-cols-3"
          : steps.length === 2
            ? "sm:grid-cols-2"
            : "sm:grid-cols-1"
      }`}
      data-blog-block
    >
      {steps.map((item, index) => (
        <article
          key={item.id}
          id={item.id}
          className="scroll-mt-28 relative flex h-full min-w-0 flex-col border border-gold/25 bg-panel px-5 py-6 transition-colors duration-500 hover:border-gold/50 hover:bg-gold/5 sm:px-6"
        >
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            Step {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 font-display text-xl leading-[0.95] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-2xl">
            {item.section.heading}
          </h3>
          <div className="mt-4 flex-1 space-y-3">
            {item.section.paragraphs?.map((paragraph, localIndex) => (
              <BlogProse
                key={`${item.id}-p-${localIndex}`}
                text={paragraph}
                index={stepStarts[index] + localIndex}
                className="text-sm leading-relaxed text-muted"
                rich={renderRichText}
              />
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function ArticleLede({ lede, proseIndex }: { lede: string; proseIndex: number }) {
  return (
    <div className="max-w-3xl" data-blog-block>
      <BlogProse
        text={lede}
        index={proseIndex}
        className="text-lg leading-relaxed text-muted sm:text-xl"
      />
      <GoldRule className="mt-8 max-w-xs" />
    </div>
  );
}

function ClosingCallout({
  closing,
  proseIndex,
}: {
  closing: string;
  proseIndex: number;
}) {
  return (
    <div
      data-blog-block
      className="relative border border-gold/30 bg-panel px-5 py-8 sm:px-8 sm:py-10"
    >
      <DossierCorners className="inset-3 text-gold/50" />
      <p className="relative font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
        Close the case
      </p>
      <div className="relative mt-4">
        <BlogProse
          text={closing}
          index={proseIndex}
          className="text-base leading-relaxed text-paper sm:text-lg"
          rich={renderRichText}
        />
      </div>
      <div className="relative mt-8 flex flex-wrap gap-3">
        <Button href="/contact">Request Service</Button>
        <Button href="/services/water-heaters" variant="outline">
          Water Heater Services
        </Button>
      </div>
    </div>
  );
}

export function BlogArticlePage({
  post,
  related = [],
}: {
  post: BlogPost;
  related?: readonly BlogPost[];
}) {
  const root = useRef<HTMLElement>(null);

  const classified = useMemo<Classified[]>(
    () =>
      post.sections.map((section) => ({
        section,
        kind: classifySection(section),
        id: slugifyHeading(section.heading),
      })),
    [post.sections],
  );

  const tocItems = useMemo(() => {
    const items: { id: string; label: string }[] = [];
    for (const item of classified) {
      if (item.kind === "maintenance-step") continue;
      items.push({
        id: item.id,
        label:
          item.kind === "evidence"
            ? item.section.heading
            : item.section.heading.length > 42
              ? `${item.section.heading.slice(0, 40)}…`
              : item.section.heading,
      });
    }
    return items;
  }, [classified]);

  const evidenceIndexById = useMemo(() => {
    const map = new Map<string, number>();
    let n = 0;
    for (const item of classified) {
      if (item.kind === "evidence") {
        map.set(item.id, n);
        n += 1;
      }
    }
    return map;
  }, [classified]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-blog-block]", { autoAlpha: 1, y: 0 });
            return;
          }

          gsap.utils
            .toArray<HTMLElement>("[data-blog-block]", root.current)
            .forEach((block) => {
              gsap.fromTo(
                block,
                { autoAlpha: 0, y: 24 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.65,
                  ease: "power3.out",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: block,
                    start: "top 92%",
                    once: true,
                    toggleActions: "play none none none",
                  },
                },
              );
            });
          ScrollTrigger.refresh();
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  // Deterministic prose indices (no render-time ref counters — avoids Strict Mode hydration mismatches).
  let proseCursor = 0;
  const ledeIndex = post.lede ? proseCursor++ : -1;

  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < classified.length) {
    const item = classified[i];

    if (item.kind === "maintenance-step") {
      const steps: Classified[] = [];
      while (i < classified.length && classified[i].kind === "maintenance-step") {
        steps.push(classified[i]);
        i += 1;
      }
      const proseStart = proseCursor;
      for (const step of steps) {
        proseCursor += countProseParagraphs(step.section, step.kind);
      }
      blocks.push(
        <MaintenanceTrio
          key={steps.map((s) => s.id).join("-")}
          steps={steps}
          proseStart={proseStart}
        />,
      );
      continue;
    }

    const proseStart = proseCursor;
    proseCursor += countProseParagraphs(item.section, item.kind);

    if (item.kind === "evidence") {
      blocks.push(
        <EvidenceCard
          key={item.id}
          section={item.section}
          id={item.id}
          index={evidenceIndexById.get(item.id) ?? 0}
          proseStart={proseStart}
        />,
      );
    } else if (item.kind === "checklist") {
      blocks.push(
        <ChecklistBand
          key={item.id}
          section={item.section}
          id={item.id}
          proseStart={proseStart}
        />,
      );
    } else if (item.kind === "panel") {
      blocks.push(
        <PanelBlock
          key={item.id}
          section={item.section}
          id={item.id}
          proseStart={proseStart}
        />,
      );
    } else if (item.kind === "table") {
      blocks.push(
        <ComparisonTable
          key={item.id}
          section={item.section}
          id={item.id}
          proseStart={proseStart}
        />,
      );
    } else if (item.kind === "maintenance-intro") {
      blocks.push(
        <MaintenanceIntro
          key={item.id}
          section={item.section}
          id={item.id}
          proseStart={proseStart}
        />,
      );
    } else {
      blocks.push(
        <LeadBlock
          key={item.id}
          section={item.section}
          id={item.id}
          proseStart={proseStart}
        />,
      );
    }

    i += 1;
  }

  const closingIndex = post.closing ? proseCursor : -1;

  return (
    <article ref={root} className="pb-24 sm:pb-32">
      <BlogArticleHero post={post} />

      <BlogProseImageProvider images={post.inlineImages ?? []}>
        <Container className="mt-12 sm:mt-16">
          {post.lede ? (
            <ArticleLede lede={post.lede} proseIndex={ledeIndex} />
          ) : null}

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[15rem_minmax(0,1fr)]">
            <BlogToc items={tocItems} />

            <div className="min-w-0 space-y-10 sm:space-y-12">
              {blocks}
              {post.closing ? (
                <ClosingCallout
                  closing={post.closing}
                  proseIndex={closingIndex}
                />
              ) : null}
            </div>
          </div>
        </Container>
      </BlogProseImageProvider>

      <div className="mt-16 sm:mt-20">
        <CaseContactBanner />
      </div>

      {related.length > 0 ? (
        <section className="mt-16 sm:mt-20" aria-labelledby="related-posts">
          <Container>
            <Eyebrow>Related files</Eyebrow>
            <h2
              id="related-posts"
              className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl"
            >
              Keep reading
            </h2>
          </Container>
          <div className="mt-10 bg-gold py-14 sm:mt-12 sm:py-16">
            <Container>
              <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug} className="min-w-0">
                    <BlogCard post={item} />
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        </section>
      ) : null}

      <Container>
        <div className="mt-16 border-t border-gold/20 pt-8">
          <Link
            href="/blog"
            className={`font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase transition-colors hover:text-gold-highlight ${focus}`}
          >
            ← All blog posts
          </Link>
        </div>
      </Container>
    </article>
  );
}
