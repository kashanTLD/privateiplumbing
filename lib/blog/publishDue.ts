import { after } from "next/server";
import { revalidateBlog } from "@/lib/blog/revalidate";
import { publishDueScheduledPosts } from "@/lib/blog/store";

/**
 * Publish overdue scheduled posts after the response is sent.
 * Covers Hobby's once-daily Cron gap so posts go live soon after their time
 * whenever the site or dashboard is hit.
 */
export function enqueuePublishDueJobs() {
  after(async () => {
    try {
      const result = await publishDueScheduledPosts();
      if (result.published.length > 0) {
        revalidateBlog(result.published);
      }
    } catch {
      // Best-effort — Cron remains the primary unattended path.
    }
  });
}
