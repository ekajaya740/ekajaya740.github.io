# Work of Ekajaya

Personal portfolio for **I Putu Ekajaya Awidya Putra**, a full-stack engineer in Bali.

[Live site](https://workofekajaya.com) · [CV](https://workofekajaya.com/cv) · [Work](https://workofekajaya.com/work) · [llms.txt](https://workofekajaya.com/llms.txt)

[![Deploy to GitHub Pages](https://github.com/ekajaya740/ekajaya740.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/ekajaya740/ekajaya740.github.io/actions/workflows/deploy.yml)

![Home page](docs/assets/readme-home.webp)

## What it is

A static Astro site. The homepage covers profile, experience, projects, skills, and contact. The
CV page renders a formal sheet and prints to PDF. Work case studies explain how a system was
built, with one diagram, one number, and one live link. The build also produces the sitemap,
`llms.txt`, and Open Graph images.
Content pages also carry `Person` JSON-LD from `src/components/seo/PersonSchema.astro`; the 404
page omits it. The schema includes name, role, email, employer, education, skills, and profile
links.

Two React islands add behavior: the shader hero loads only in the browser, and the home sections
hydrate when idle. Everything else is server-rendered HTML. There are no analytics or tracking
scripts.

Every page renders the shared Astro navbar. It stays hidden while the homepage hero is visible,
appears after the hero scrolls out, and shows immediately on the CV, work, and 404 pages. Every
page except the lean 404 also renders the footer, which lists the full name, site links, and
GitHub, LinkedIn, Profill.link, and email. The CV link is in the navbar and the hero's bottom
CTA row, not the footer. On wide screens, the hero's Currently, Focus, and Status facts link to
Experience, Projects, and Contact.

The homepage hero has a hamburger Menu button at the top right. On wide, hover-capable screens
it expands left into a single-line bar of the site links. On touch or narrower screens it opens
the full-screen menu, the same sheet the navbar's mobile Menu button opens. The sheet locks
page scroll, traps focus, closes on Escape, and returns focus to its trigger.

## Pages and generated files

| Path | Source | What it is |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Hero, about, experience, projects, skills, contact |
| `/cv/` | `src/pages/cv.astro` | Screen CV with Print / Save as PDF |
| `/work/` | `src/pages/work/index.astro` | Case-study list |
| `/work/<slug>/` | `src/pages/work/[slug].astro` | MDX or Markdown case study |
| `/404.html` | `src/pages/404.astro` | Not-found page |
| `/llms.txt` | `src/pages/llms.txt.ts` | Generated from the CV profile |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Home, CV and work indexes, and non-draft case studies |
| `/<route>.png` | `src/lib/og/renderer.tsx` | 1200×630 Open Graph card per page |

Drafts never appear in the build, sitemap, or OG cards.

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
    react/               HomeSections island, HeroSection, TracingBeam, shaders
    seo/                 Head, JsonLd, PersonSchema
    Navbar.astro         Shared navbar; hidden while the homepage hero is visible
    SiteMenu.astro       Full-screen menu sheet and its inline script
  content/work/          MDX and Markdown case studies
  data/cv.ts             Profile source for landing, CV, schema, metadata, llms.txt
  hooks/                 useMediaQuery, useContainerSize
  layouts/BaseLayout.astro  Navbar, scroll progress, footer, shared metadata
  lib/
    og/renderer.tsx      Open Graph image renderer
    work.ts              Case-study loading and draft filtering
    utils.ts             cn() = clsx + tailwind-merge
  pages/                 Home, CV, work, sitemap, llms.txt, 404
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
- Home hero Menu at desktop and 390px wide: hover expands the bar; on mobile, tap opens the full-screen menu.
- The navbar mobile Menu opens the same full-screen menu; Close and Escape return focus to the trigger.
- `/cv/`, `/work/`, and the 404 page show the navbar; the CV page keeps the site footer.
- Footer shows the full name and no CV link.
- `/cv/` on screen, then Print / Save as PDF at A4.
- `dist/llms.txt` and `dist/sitemap.xml` exist.
- Work index and a case-study page.

## Docs

- [`AGENTS.md`](AGENTS.md) — hard rules, worktree process, README and copy requirements.
- [`DESIGN.md`](DESIGN.md) — palette, type, spacing, motion, and CV treatment.
- [`GLOSSARY.md`](GLOSSARY.md) — project terms.
- [`docs/agents/`](docs/agents/) — detailed content, frontend, domain, issue, and GSC notes.

This is a personal site. The source is public for reference and review.
