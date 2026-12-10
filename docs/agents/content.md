# Blog content — frontmatter, slugs, voice

Posts are MDX/MD files in `src/content/blog/`, loaded by Content Collections v2
(`src/content.config.ts`, `glob` loader).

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

- **Filenames become URL slugs.** kebab-case: `hello-world.mdx` → `/blog/hello-world/`.
  Renaming a published file breaks the URL; there are no redirects.
- **The schema is the contract.** Adding a frontmatter key means editing
  `src/content.config.ts` first, then the post. A key only in the post is silently dropped.
- **Copy is edited with the `humanizer` skill.** Blog prose is user-facing writing, not filler
  around code.
- **Do not edit a published post's `pubDate`** to make it look newer; use `updatedDate`.

## Related skills

`humanizer`, `seo`, `ai-seo`, `seo-aeo-best-practices`, `find-keywords`.
