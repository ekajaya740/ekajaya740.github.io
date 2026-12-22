# Content — blog, work, copy, voice

Blog posts and work case studies are MDX/MD files under `src/content/`, loaded by Content
Collections v2 (`src/content.config.ts`, `glob` loader).

## Voice

Every string a user reads is curated with the installed `humanizer` skill. Load
`skill://humanizer` before writing or revising copy, apply its checks, then read the rendered
result. This is a manual review rule; `bun run build` cannot check voice.

Covers:

- UI text: headings, labels, buttons, placeholders, empty states, errors, and toasts.
- Metadata: page titles, descriptions, OG copy, and alt text.
- Content: blog posts, case studies, CV text, and contact or availability copy.

The skill edits prose only. Leave code, commands, paths, URLs, data values, and direct
quotations alone. Re-run the check after any copy change, not only on the first draft. A short
label may need no edit; the requirement is that it was checked.

Before restructuring a page, name the narrative pattern it is using with the project-local
`storytelling` skill: protagonist-arc, choreography, situation → complication → resolution, or
what-is / what-could-be. Reference pages (the CV, the work and blog indexes, 404) have none;
do not force an arc onto them. A pattern only holds if its beats are true: a "what the gates
caught" list must contain gate failures, not process lapses.

The home repo's `AGENTS.md` owns the global rule; this file owns the project scope.

## Profile content

`src/data/cv.ts` is the single source for the profile: name, title, location, contacts,
summary, hero intro, availability, experience, projects, skills, education, languages,
certifications, awards, and professional development.

Projects split at one seam. The CV page renders `cv.projects` with its resume bullets.
The homepage card for a project comes from its case study in `src/content/work/`, ordered by
`order`; `cv.projects[].work` names that slug. A project without a case study stays in the
`Earlier —` line on the homepage.

The landing sections, `/cv/`, `PersonSchema`, page metadata, and the
generated `/llms.txt` import that object. Editing `cv.ts` updates every surface; adding a
parallel array in a component recreates the drift this replaces. Landing-only fields (`nameLines`,
`locationShort`, `heroIntro`, `aboutDelivery`, `availability`, `availabilityShort`, `heroFocus`,
`featuredSkills`) live there too, so the homepage copy is not a second source. A project's homepage
card reads the case study frontmatter instead of `cv.projects`.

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

## Work frontmatter contract

Case studies live in `src/content/work/`. Required: `title`, `summary`, `role`, and `timeframe`
(quote a bare year, or YAML reads it as a number). Optional: `stack` (`[]`), `metric`
(`{ value, label }`), `order` (`0`), and `draft` (`false`).

`src/lib/work.ts` owns `getWork()`: drafts filtered, entries sorted by `order`. The work index,
detail pages, sitemap, and the homepage project cards all read it. A card's copy is the case
study's frontmatter; do not retype it in a component.

## Case-study shape

A case study usually carries one diagram, one number, and one live link. `metric` is optional.
A number ships only with a source and a date, labelled as what it measures: recorded usage stays
recorded usage, not an outcome. The diagram is inline SVG so it inherits the theme. Never publish
client code, credentials, or a count you cannot point at.

## Rules

- **The blog index and sitemap read from `getPosts()`.** The index lists non-draft posts;
  `sitemap.xml.ts` includes `/`, `/blog/`, and every non-draft post. Both stay on that helper so
  drafts never leak.
- **Filenames become URL slugs.** kebab-case: `hello-world.mdx` → `/blog/hello-world/`.
  Renaming a published file breaks the URL; there are no redirects.
- **The schema is the contract.** Adding a frontmatter key means editing
  `src/content.config.ts` first, then the post. A key only in the post is silently dropped.
- **Do not edit a published post's `pubDate`** to make it look newer; use `updatedDate`.
