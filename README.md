# Work of Ekajaya

Personal portfolio for **I Putu Ekajaya Awidya Putra**, a full-stack engineer in Bali.

[Live site](https://workofekajaya.com) · [CV](https://workofekajaya.com/cv) · [Work](https://workofekajaya.com/work) · [Blog](https://workofekajaya.com/blog) · [llms.txt](https://workofekajaya.com/llms.txt)

[![Deploy to GitHub Pages](https://github.com/ekajaya740/ekajaya740.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/ekajaya740/ekajaya740.github.io/actions/workflows/deploy.yml)

![Home page](docs/assets/readme-home.webp)

## What it is

A static Astro site. The homepage covers profile, experience, projects, skills, and contact. The
CV page renders a formal sheet and prints to PDF. The blog lists posts and filters by tag. Work
case studies explain how a system was built, with one diagram, one number, and one live link.
The build also produces the sitemap, RSS feed, `llms.txt`, and Open Graph images.
Content pages also carry `Person` JSON-LD from `src/components/seo/PersonSchema.astro`; the 404
page omits it. The schema includes name, role, email, employer, education, skills, and profile
links.

Three React islands add behavior: the shader hero loads only in the browser, the home sections
hydrate when idle, and the blog tag filter hydrates when visible. Everything else is server-rendered
HTML. There are no analytics or tracking scripts.

Every page renders the shared Astro navbar. It stays hidden while the homepage hero is visible,
appears after the hero scrolls out, and shows immediately on the CV, blog, and 404 pages. Every
page except the lean 404 also renders the footer, which lists the full name, site links, and
GitHub, LinkedIn, Profill.link, and email. The CV link is in the navbar, not the footer.

## Pages and generated files

| Path | Source | What it is |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Hero, about, experience, projects, skills, contact |
| `/cv/` | `src/pages/cv.astro` | Screen CV with Print / Save as PDF |
| `/blog/` | `src/pages/blog/index.astro` | Post list with tag filter |
| `/blog/<slug>/` | `src/pages/blog/[...id].astro` | MDX or Markdown post |
| `/work/` | `src/pages/work/index.astro` | Case-study list |
| `/work/<slug>/` | `src/pages/work/[slug].astro` | MDX or Markdown case study |
| `/404.html` | `src/pages/404.astro` | Not-found page |
| `/llms.txt` | `src/pages/llms.txt.ts` | Generated from the CV profile |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Home, CV, work and blog indexes, and non-draft entries |
| `/rss.xml` | `src/pages/rss.xml.ts` | Non-draft posts |
| `/<route>.png` | `src/lib/og/renderer.tsx` | 1200×630 Open Graph card per page |

Drafts never appear in the build, sitemap, RSS feed, or OG cards.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Astro 7, static output |
| Islands | React 19, `@ui-sdk/react` 0.1.0-beta, Lucide |
| Styling | Tailwind CSS v4 via Vite; design tokens in `src/styles/global.css` |
| Content | MDX and Markdown through Astro Content Collections |
| Images | Takumi through `astro-takumi` and `@takumi-rs/core` |
| Hero shader | `@paper-design/shaders-react` |
| Runtime | Bun for scripts; Node 22.23.4 or newer for Astro |
| Deploy | GitHub Pages through GitHub Actions |

## Quick start

Requirements: Bun and Node 22.23.4 or newer. The build script calls `bun` directly.

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # dist/
bun run preview  # serve the built site
```

No environment variables are required to build or preview the site.

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the Astro dev server. |
| `bun run build` | Build the site and OG cards. |
| `bun run preview` | Serve the contents of `dist/`. |
| `bun run clean` | Remove `dist/` and `.astro/`. |
| `bun run astro` | Run the Astro CLI directly. |

## Project layout

```text
src/
  components/
    sections/            React home sections: About, Experience, Projects, Skills, Contact
    react/               HomeSections island, HeroSection, BlogFilter, TracingBeam, shaders
    seo/                 Head, JsonLd, PersonSchema
    Navbar.astro         Shared navbar; hidden while the homepage hero is visible
  content/blog/          MDX and Markdown posts
  content/work/          MDX and Markdown case studies
  data/cv.ts             Profile source for landing, CV, schema, metadata, llms.txt
  hooks/                 useMediaQuery, useContainerSize
  layouts/BaseLayout.astro  Navbar, scroll progress, footer, shared metadata
  lib/
    og/renderer.tsx      Open Graph image renderer
    posts.ts             Post loading and draft filtering
    work.ts              Case-study loading and draft filtering
    utils.ts             cn() = clsx + tailwind-merge
  pages/                 Home, CV, work, blog, sitemap, RSS, llms.txt, 404
  styles/
    global.css           Tailwind v4 theme tokens
    cv.css               Site CV shell, formal sheet, and A4 print rules
public/                  Icons, logo, robots.txt, site.webmanifest
docs/
  assets/                README screenshots
  agents/                Content, frontend, domain, issue, and GSC notes
.github/workflows/       GitHub Pages deployment
```

`src/data/cv.ts` is the single profile source. The landing sections, `/cv/`, Person schema, page
metadata, and `/llms.txt` import it. Edit the profile once there; do not add parallel experience,
project, or skills arrays in components.

## Writing a post

Add an `.md` or `.mdx` file under `src/content/blog/`. The filename becomes the URL slug.

Required frontmatter: `title`, `description`, and `pubDate`. Optional keys: `updatedDate`,
`author`, `tags`, `draft`, and `coverImage`. The schema lives in `src/content.config.ts`.

Set `draft: true` to keep a post out of production while it remains visible in dev. The shared
filter is `getPosts()` in `src/lib/posts.ts`; the blog index, sitemap, and RSS feed all use it.

## Writing a case study

Add an `.md` or `.mdx` file under `src/content/work/`. The filename becomes the URL slug.

Required frontmatter: `title`, `summary`, `role`, and `timeframe`. Optional keys: `stack`,
`metric` (`{ value, label }`), `order`, and `draft`. A case study usually carries one diagram, one
number, and one live link; `metric` is optional, and every number must have a stated source. The
schema lives in `src/content.config.ts`.

`getWork()` in `src/lib/work.ts` filters drafts and sorts by `order`. The work index, detail
pages, sitemap, and the homepage Projects cards all use it. A project that has no case study
stays in the `Earlier —` line on the homepage; `cv.projects[].work` names the slug for the CV
side.

## Updating the CV

Edit `src/data/cv.ts`. The landing page and `/cv/` read the same object; a dev server updates
both.

Print / Save as PDF is the only CV artifact: the browser print produces selectable A4 text. The
print stylesheet hides the site shell, actions, and footer.

## Deployment

`.github/workflows/deploy.yml` builds and deploys the site to GitHub Pages on every push to
`main`, or from a manual workflow run. `withastro/action@v4` runs the build and
`actions/deploy-pages@v4` publishes `dist/`.

The site build has no secrets or environment variables. Work on a branch and merge to `main`
deliberately; `main` is production.

## Checks

`bun run build` is the only automated check. There is no test runner and no linter. After a change
that affects a page, also check it in `bun run preview`:

- Home at desktop and 390px wide. The navbar is hidden over the hero and appears after scrolling past it.
- `/cv/`, `/blog/`, `/work/`, and the 404 page show the navbar; the CV page keeps the site footer.
- Footer shows the full name and no CV link.
- `/cv/` on screen, then Print / Save as PDF at A4.
- `dist/llms.txt`, `dist/sitemap.xml`, and `dist/rss.xml` exist.
- Blog index filter and a post page.
- Work index and a case-study page.

## Docs

- [`AGENTS.md`](AGENTS.md) — hard rules, worktree process, README and copy requirements.
- [`DESIGN.md`](DESIGN.md) — palette, type, spacing, motion, and CV treatment.
- [`GLOSSARY.md`](GLOSSARY.md) — project terms.
- [`docs/agents/`](docs/agents/) — detailed content, frontend, domain, issue, outreach, and GSC notes.

This is a personal site. The source is public for reference and review.
