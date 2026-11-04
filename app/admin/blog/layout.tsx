import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Blog Admin",
  robots: { index: false, follow: false },
};

export default function AdminBlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <div className="border-b border-hairline bg-panel/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[0.65rem] tracking-[0.22em] text-gold uppercase">
              Private I Plumbing
            </p>
            <h1 className="font-display text-2xl font-extrabold tracking-wide text-paper uppercase">
              Blog Scheduler
            </h1>
          </div>
          <a
            href="/blog"
            className="text-sm text-muted transition-colors hover:text-gold"
          >
            View live blog
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">{children}</div>
    </div>
  );
}
