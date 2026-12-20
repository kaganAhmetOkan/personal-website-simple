# Personal website

Next.js App Router site with next-intl (`en` / `tr`) for UI chrome and Contentful for list content (experience, projects, education, contacts).

## Getting started

```bash
bun install
cp .env.example .env.local
# fill in Contentful values (see below)
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy [`.env.example`](.env.example) to `.env.local` (and into your host’s env for production).

| Variable                          | Purpose                           |
| --------------------------------- | --------------------------------- |
| `CONTENTFUL_SPACE_ID`             | Space ID                          |
| `CONTENTFUL_ACCESS_TOKEN`         | Content Delivery API (published)  |
| `CONTENTFUL_PREVIEW_ACCESS_TOKEN` | Content Preview API (drafts)      |
| `CONTENTFUL_ENVIRONMENT_ALIAS`    | Usually `master`                  |
| `CONTENTFUL_PREVIEW_SECRET`       | Protects `/api/draft`             |
| `CONTENTFUL_REVALIDATE_SECRET`    | Protects the revalidation webhook |

Generate secrets locally, for example:

```bash
openssl rand -hex 32
```

Prefer a **hex** value for `CONTENTFUL_PREVIEW_SECRET` so it is safe in query strings without encoding.

## Contentful content types

Entries are ordered by `fields.order`. Text fields used in the UI should be localized for `en` and `tr` (locale codes must match the app).

- `experience`, `project`, `education`: `label`, `title`, `subtitle?`, `href?`, `order`
- `contact`: `label`, `title`, `href`, `order`

## Deployment checklist

After each new production (or preview) URL:

1. Set all env vars on the host (same names as `.env.example`).
2. Configure **Content preview** in Contentful (below).
3. Configure the **revalidation webhook** (below).
4. Update both URLs if the domain changes.

### Content preview (Draft Mode)

Unpublished edits are fetched from the Preview API only when Next.js Draft Mode is on.

1. In Contentful: **Settings → Content preview**.
2. Preview URL:

   ```text
   https://YOUR_DOMAIN/api/draft?secret=CONTENTFUL_PREVIEW_SECRET&locale=en
   ```

   - Replace `YOUR_DOMAIN` with the deployed origin (no trailing slash).
   - Use the same secret as `CONTENTFUL_PREVIEW_SECRET` in the host env.
   - `locale` may be `en` or `tr`; invalid values fall back to `en`.

3. Open preview from Contentful → the app enables Draft Mode and redirects to `/{locale}`.
4. Exit preview: visit `https://YOUR_DOMAIN/api/disable-draft`.

Local check:

```text
http://localhost:3000/api/draft?secret=CONTENTFUL_PREVIEW_SECRET&locale=en
http://localhost:3000/api/disable-draft
```

### On-demand revalidation

Published content is cached with Cache Components (`cacheLife("max")` + tags). Publishing in Contentful should hit the revalidate route so the site refreshes without a full rebuild.

1. In Contentful: **Settings → Webhooks → Add webhook**.
2. URL: `https://YOUR_DOMAIN/api/contentful/revalidate`
3. HTTP header:
   - Name: `x-vercel-reval-key`
   - Value: same as `CONTENTFUL_REVALIDATE_SECRET`
4. Triggers: Entry **Publish** and **Unpublish** (at least).
5. Save, then publish a test entry and confirm the site updates.

The handler revalidates the entry `sys.id` tag and `contentful:{contentTypeId}` (for example `contentful:experience`).
