# How blog posting works

This project has **two separate systems**. Only posts that are `published` in Blob, or entries in `content/blog.ts`, appear on the live site (`/blog` and `/{slug}`).

```mermaid
flowchart TD
  subgraph adminPath [Admin path]
    Login["/admin/blog/login"] --> Editor["Fill PostEditor"]
    Editor --> Draft["Save as Draft"]
    Editor --> Schedule["Schedule Blog"]
    Editor --> PublishNow["Publish now"]
    Draft --> Blob["Vercel Blob private-i-plumbing-blob"]
    Schedule --> Blob
    PublishNow --> Blob
    Blob -->|"status=published"| Live["Live /blog and /slug"]
    Schedule -->|"after scheduledAt"| Cron["Daily Cron or dashboard visit"]
    Cron -->|"flip to published"| Live
  end

  subgraph staticPath [Static path]
    EditFile["Edit content/blog.ts"] --> Deploy["Git push / Vercel deploy"]
    Deploy --> Live
  end
```

---

## Path A — Admin scheduler (Blob)

**URL:** `https://www.privateiplumbing.com/admin/blog/login`

Automated scheduling without a database. Content and schedules live in **Vercel Blob**. **Vercel Cron** runs **once per day** on Hobby. No GitHub commit is required to publish when Blob is healthy.

### Architecture

- **Legacy / static posts:** `content/blog.ts`
- **Managed posts:** JSON in Vercel Blob (`blog/index.json`, `blog/posts/{id}.json`)
- **Images:** private Blob paths under `blog/images/` (served via `/api/blog/media`)
- **Dashboard:** `/admin/blog` (password gated)
- **Cron:** `GET /api/cron/publish-blog` once daily — `0 0 * * *` (00:00 UTC / 05:00 Pakistan)

### Daily workflow

1. Open `/admin/blog/login` and sign in with `BLOG_ADMIN_PASSWORD`
2. **New post** → paste Markdown (use `##` section headings)
3. Set slug, meta, category, featured image
4. Pick publication **date**, **time**, and timezone (`Asia/Karachi` / Pakistan default)
5. Click one of:
   - **Save as Draft** → `status: draft` (not public)
   - **Schedule Blog** → `status: scheduled` + `scheduledAt` UTC (not public yet)
   - **Publish now** → `status: published` (live immediately)

Draft and scheduled posts are **never** shown on the public site. Public helpers in `lib/blog/queries.ts` only return `status === "published"`.

### When a scheduled post goes live

| Method | Behavior |
|---|---|
| **Schedule Blog** | Saves as `scheduled`. If date/time is already past, publishes immediately. |
| **Daily Cron** | Hobby: once per day (`0 0 * * *` UTC). Publishes every post whose `scheduledAt` has passed. |
| **Dashboard / site visits** | Opening `/admin/blog` (and public blog pages) also publishes overdue scheduled posts. |
| **Publish now** | Goes live immediately; does not wait for Cron. |

Example: a post set for today at 10:30 AM publishes after that time via Cron, dashboard open, or site visit — not before.

### One-time setup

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

### Markdown format

```markdown
Optional intro paragraph before the first heading.

## First section heading
Paragraph text. Use **bold** and [links](/services/water-heaters).

## Second section
• Bullet one
• Bullet two
```

### Manual cron test

```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://your-domain/api/cron/publish-blog
```

### Security notes

- Admin UI and APIs require a signed session cookie
- Cron requires `CRON_SECRET`
- `/admin` is `noindex` and disallowed in `robots.txt`
- Unpublished Blob posts are never returned by public query helpers

---

## Path B — Static post in code (no Blob)

This is how the older posts (Oct 22–31) already live. Use this when Blob is unavailable.

1. Add a full `BlogPost` object to the `blogPosts` array in `content/blog.ts` (same shape as existing entries: `slug`, `title`, `excerpt`, `date`, `author`, `category`, `image`, `imageAlt`, `lede`, `sections`, optional `inlineImages` / `closing` / meta fields).
2. Put images under `public/images/blog/` and reference them as `/images/blog/...`.
3. Commit and deploy to Vercel.
4. Post appears at `/blog` and `/{slug}` after deploy.

No admin UI, no schedule. Every change requires a deploy.

---

## Current production status (Hobby Blob lock)

**Decision while Blob is locked: use Path B (static `content/blog.ts` + deploy).**

Store `private-i-plumbing-blob` hit Hobby **Simple Operations 10k / 10k**. Access resumes on **2026-12-20** (or sooner if the account upgrades to Pro).

While locked:

- `/admin/blog` shows `403 Forbidden` / Blob errors
- Path A cannot create, schedule, or publish
- Managed posts remain in Blob but are unreadable
- Path B still works if you have the post text outside Blob

To restore Path A: **Upgrade to Pro**, or **wait until 2026-12-20**, then open `/admin/blog` (overdue scheduled posts auto-publish) or click **Publish now**.
