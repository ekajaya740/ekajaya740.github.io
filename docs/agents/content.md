# Content — blog, copy, voice

Posts are MDX/MD files in `src/content/blog/`, loaded by Content Collections v2
(`src/content.config.ts`, `glob` loader).

## Voice

Copywriting uses the installed `humanizer` skill. Load `skill://humanizer` before writing or
revising user-facing prose; the home repo's `AGENTS.md` owns the rule.

## Frontmatter contract

Required, or the build fails:

| Key | Type |
| --- | --- |
| `title` | string |
| `description` | string |
| `pubDate` | date (coerced) |

Optional, with defaults: `updatedDate`, `author` (default `I Putu Ekajaya Awidya Putra`),
`tags` (`[]`), `draft` (`false`), `coverImage`.

`draft: true` keeps a post out of production. `src/lib/posts.ts` owns the filter; every consumer
imports `getPosts()` from there. `rss.xml.ts` and `sitemap.xml.ts` always exclude drafts, and
`blog/[...id].astro` excludes them unless `import.meta.env.DEV` is true, so drafts stay reviewable
in dev but produce no page, sitemap entry, or OG card in a build.

## Rules

- **The blog index and sitemap read from `getPosts()`.** The index lists non-draft posts;
  `sitemap.xml.ts` includes `/`, `/blog/`, and every non-draft post. Both stay on that helper so
  drafts never leak.
- **Filenames become URL slugs.** kebab-case: `hello-world.mdx` → `/blog/hello-world/`.
  Renaming a published file breaks the URL; there are no redirects.
- **The schema is the contract.** Adding a frontmatter key means editing
  `src/content.config.ts` first, then the post. A key only in the post is silently dropped.
- **Do not edit a published post's `pubDate`** to make it look newer; use `updatedDate`.
