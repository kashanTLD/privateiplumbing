"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogCategoryFilter } from "@/components/blog/BlogCategoryFilter";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { Container } from "@/components/layout/Container";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { blogFilterCategories, blogPage } from "@/content/blog";
import type { BlogPost } from "@/lib/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Dedicated hero asset — replace file to swap imagery without code changes. */
const BLOG_HERO_IMAGE = "/images/blog/blog-index-hero.jpg";

export function BlogIndex({ posts }: { posts: readonly BlogPost[] }) {
  const root = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!activeCategory) return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory, posts]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-blog-card]", { autoAlpha: 1, y: 0 });
            return;
          }

          gsap.utils
            .toArray<HTMLElement>("[data-blog-card]", root.current)
            .forEach((card) => {
              // immediateRender:false so cards stay visible if ScrollTrigger
              // never fires (common when the grid is already in view).
              gsap.fromTo(
                card,
                { autoAlpha: 0, y: 28 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.7,
                  ease: "power3.out",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: card,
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
    { scope: root, dependencies: [filtered] },
  );

  return (
    <article ref={root} className="pb-24 sm:pb-32">
      <section className="relative isolate overflow-hidden bg-ink">
        <Image
          src={BLOG_HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-ink/80 via-ink/70 to-ink"
        />
        <span aria-hidden className="absolute inset-0 bg-ink/40" />
        <DossierCorners className="inset-4 text-gold/55 sm:inset-6" />

        <Container className="relative flex min-h-[68svh] flex-col justify-center py-28 sm:min-h-[72svh] sm:py-36">
          <div className="w-full max-w-3xl text-left">
            <ServiceBreadcrumb
              items={[{ href: "/", label: "Home" }, { label: "Blog" }]}
            />
            <div className="mt-8 sm:mt-10">
              <Eyebrow>{blogPage.eyebrow}</Eyebrow>
            </div>
          </div>

          <div className="mt-6 flex w-full flex-col items-center text-center sm:mt-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-display text-5xl leading-[0.86] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-6xl lg:text-7xl">
                {blogPage.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                {blogPage.lede}
              </p>
            </div>

            <div className="mt-10 flex w-full justify-center sm:mt-12">
              <BlogCategoryFilter
                categories={blogFilterCategories}
                active={activeCategory}
                onChange={setActiveCategory}
                align="center"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-gold py-14 sm:py-16" aria-label="Blog posts">
        <Container>
          {filtered.length === 0 ? (
            <p className="text-center text-base text-ink/80">
              No posts in this category yet.
            </p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filtered.map((post, index) => (
                <li key={post.slug} className="min-w-0">
                  <BlogCard post={post} priority={index < 3} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </article>
  );
}
