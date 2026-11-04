import Link from "next/link";
import { BlogImage } from "@/components/blog/BlogImage";
import type { BlogPost } from "@/lib/types";
import { getBlogHref } from "@/content/blog";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-ink";

export function BlogCard({
  post,
  priority = false,
}: {
  post: BlogPost;
  priority?: boolean;
}) {
  const href = getBlogHref(post.slug);

  return (
    <article
      data-blog-card
      className="h-full bg-white shadow-[0_10px_28px_rgb(0_0_0/0.12)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgb(0_0_0/0.16)]"
    >
      <Link
        href={href}
        className={`group flex h-full flex-col overflow-hidden ${focus}`}
      >
        <span className="relative block aspect-16/10 overflow-hidden">
          <BlogImage
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
          />
        </span>

        <span className="flex flex-1 flex-col px-6 py-7 sm:px-7 sm:py-8">
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-gold-ink uppercase">
            {post.category}
          </span>
          <span className="mt-3 font-sans text-xl leading-snug font-bold tracking-[-0.01em] text-dossier-ink transition-colors group-hover:text-gold-ink sm:text-[1.35rem]">
            {post.title}
          </span>
          <span className="mt-3 text-sm text-dossier-ink/55">{post.date}</span>
          <span className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-dossier-ink/85">
            {post.excerpt}
          </span>
          <span className="mt-6 border-t border-dossier-ink/10 pt-5 text-sm font-semibold tracking-wide text-dossier-ink underline-offset-4 transition-colors group-hover:text-gold-ink group-hover:underline">
            Read more
          </span>
        </span>
      </Link>
    </article>
  );
}
