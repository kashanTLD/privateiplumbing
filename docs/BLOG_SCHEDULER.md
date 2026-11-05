# Blog Scheduler Setup (Vercel Hobby)

Automated blog scheduling without a database. Content and schedules live in **Vercel Blob**. **Vercel Cron** runs **once per day** (Hobby plan limit). No GitHub commit or production redeploy is required to publish.

## Architecture

- **Legacy posts:** still in `content/blog.ts` (unchanged)
- **Managed posts:** JSON in Vercel Blob (`blog/index.json`, `blog/posts/{id}.json`)
- **Images:** public Blob URLs under `blog/images/`
- **Dashboard:** `/admin/blog` (password gated)
- **Cron:** `GET /api/cron/publish-blog` once daily — `0 8 * * *` (08:00 UTC)

## Publishing rules

| Method | Behavior |
|---|---|
| **Schedule Blog** | Auto-publish on the **calendar date** in the post timezone. Clock time is ignored by Cron. |
| **Daily Cron** | Publishes every `scheduled` post whose date is today or earlier (catch-up for missed days). Future dates stay scheduled. |
| **Publish now** | Goes live immediately; does not wait for Cron. |

Example: posts set for Nov 10 at 9:00, 14:00, and 19:00 all publish on the Nov 10 daily Cron run.

## One-time setup

1. In the [Vercel dashboard](https://vercel.com), open the project → **Storage** → create or link a **Blob** store. This sets `BLOB_READ_WRITE_TOKEN`.
2. Add these environment variables (Production + Preview as needed):

| Variable | Purpose |
|---|---|
| `BLOB_READ_WRITE_TOKEN` | Blob read/write (often auto-injected) |
| `BLOG_ADMIN_PASSWORD` | Dashboard login password |
| `BLOG_SESSION_SECRET` | Long random string for signed cookies |
| `CRON_SECRET` | Long random string; Cron sends `Authorization: Bearer <value>` |

3. Copy the same values into local `.env.local` for development (see `.env.example`).
4. Deploy once so Cron and admin routes exist. Hobby allows **one** Cron expression per day — do **not** use `*/5 * * * *`.

## Daily workflow

1. Open `https://your-domain/admin/blog/login`
2. Sign in with `BLOG_ADMIN_PASSWORD`
3. **New post** → paste Markdown (use `##` section headings)
4. Set slug, meta, category, featured image
5. Pick publication **date** (and optional time for your records) + timezone (`America/New_York` / Eastern default)
6. Click **Schedule Blog** (or **Save as Draft** / **Publish now**)
7. On that calendar date, the daily Cron flips status to `published` and revalidates `/blog`, `/{slug}`, and the sitemap

Draft and scheduled posts are never shown on the public site.

## Markdown format

```markdown
Optional intro paragraph before the first heading.

## First section heading
Paragraph text. Use **bold** and [links](/services/water-heaters).

## Second section
• Bullet one
• Bullet two
```

## Manual cron test

```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://your-domain/api/cron/publish-blog
```

## Security notes

- Admin UI and APIs require a signed session cookie
- Cron requires `CRON_SECRET`
- `/admin` is `noindex` and disallowed in `robots.txt`
- Unpublished Blob posts are never returned by public query helpers
