"use client";

type BlogCardPreviewProps = {
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  date: string;
};

/** Live preview matching the public blog listing card (one-line excerpt). */
export function BlogCardPreview({
  title,
  excerpt,
  category,
  image,
  imageAlt,
  date,
}: BlogCardPreviewProps) {
  return (
    <div className="bg-gold p-5 sm:p-6">
      <p className="mb-4 font-mono text-[0.65rem] tracking-[0.2em] text-ink/70 uppercase">
        Blog card preview
      </p>
      <article className="mx-auto max-w-sm bg-white shadow-[0_10px_28px_rgb(0_0_0/0.12)]">
        <div className="relative block aspect-16/10 overflow-hidden bg-dossier-ink/10">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={imageAlt || title || "Featured image"}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-dossier-ink/45">
              Featured image preview
            </div>
          )}
        </div>

        <div className="flex flex-col px-6 py-7 sm:px-7 sm:py-8">
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-gold-ink uppercase">
            {category || "Category"}
          </span>
          <span className="mt-3 font-sans text-xl leading-snug font-bold tracking-[-0.01em] text-dossier-ink sm:text-[1.35rem]">
            {title || "Blog title"}
          </span>
          <span className="mt-3 text-sm text-dossier-ink/55">
            {date || "Publication date"}
          </span>
          <span className="mt-4 truncate text-[0.95rem] leading-relaxed text-dossier-ink/85">
            {excerpt || "Short description (one line on the blog card)"}
          </span>
          <span className="mt-6 border-t border-dossier-ink/10 pt-5 text-sm font-semibold tracking-wide text-dossier-ink">
            Read more
          </span>
        </div>
      </article>
    </div>
  );
}
