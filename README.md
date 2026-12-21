# Work of Ekajaya

Astro 6 portfolio site for Work of Ekajaya.

## Run

From the repo root:

```bash
bun install
bun run dev    # http://localhost:4321
bun run build  # → dist (site + CV image)
```


## Structure

```
src/
  components/sections/   React sections (About, Experience, Projects, Skills, Contact)
  components/react/      HomeSections island, HeroSection, BlogFilter, TracingBeam, shaders
  components/seo/        Head, JsonLd, PersonSchema
  layouts/BaseLayout.astro
  pages/                 index, cv, blog list + posts, sitemap.xml.ts, rss.xml.ts, 404
  content/blog/          MDX posts
  data/cv.ts             CV content, shared by the page and image
  styles/global.css      Tailwind v4 @theme tokens
  styles/cv.css          formal CV sheet + A4 print rules
  lib/og/renderer.tsx    Open Graph image renderer
  lib/cv/renderer.tsx    Takumi CV image renderer
scripts/render-cv.ts     writes dist/cv.png after astro build
public/                  static assets, robots.txt, llms.txt
```

Design tokens and conventions: [`AGENTS.md`](AGENTS.md).
