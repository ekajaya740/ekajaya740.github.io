# Blog content — frontmatter, slugs, voice

Posts are MDX/MD files in `apps/portfolio/src/content/blog/`, loaded by Content Collections v2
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

`draft: true` does **not** unpublish a post. Only `src/pages/rss.xml.ts` filters drafts; the post
route `blog/[...id].astro` builds every entry in the collection, so a draft still gets a live
URL. To keep a draft off the site, delete it or add the filter yourself — and if you add it,
it belongs in `getStaticPaths`, not in the RSS feed alone.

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
