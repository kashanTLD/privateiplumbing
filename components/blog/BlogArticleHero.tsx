import { BlogImage } from "@/components/blog/BlogImage";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { Container } from "@/components/layout/Container";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import type { BlogPost } from "@/lib/types";

export function BlogArticleHero({ post }: { post: BlogPost }) {
  return (
    <header className="relative isolate min-h-[70svh] overflow-hidden bg-ink sm:min-h-[78svh]">
      <BlogImage
        src={post.image}
        alt={post.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-ink via-ink/75 to-ink/35"
      />
      <span aria-hidden className="absolute inset-0 bg-ink/25" />
      <DossierCorners className="inset-4 text-gold/70 sm:inset-6" />

      <Container className="relative flex min-h-[70svh] flex-col justify-end pb-12 pt-28 sm:min-h-[78svh] sm:pb-16 sm:pt-36">
        <ServiceBreadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/blog", label: "Blog" },
            { label: post.category },
          ]}
        />

        <p className="mt-8 font-mono text-[0.68rem] tracking-[0.22em] text-gold uppercase">
          Field note · {post.category}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl lg:text-6xl xl:text-7xl">
          {post.title}
        </h1>
        <p className="mt-6 font-mono text-[0.68rem] tracking-[0.14em] text-muted uppercase">
          By {post.author} · {post.date}
        </p>
      </Container>
    </header>
  );
}
