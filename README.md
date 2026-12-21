# Work of Ekajaya

Astro 6 portfolio site for Work of Ekajaya.

## Run

From the repo root:

```bash
bun install
bun run dev    # http://localhost:4321
bun run build  # → dist
```


## Structure

```
src/
  components/sections/   React sections (About, Experience, Projects, Skills, Contact)
  components/react/      HomeSections island, HeroSection, BlogFilter, TracingBeam, shaders
  components/seo/        Head, JsonLd, PersonSchema
  layouts/BaseLayout.astro
  pages/                 index, blog list + posts, sitemap.xml.ts, rss.xml.ts, 404
  content/blog/          MDX posts
  styles/global.css      Tailwind v4 @theme tokens
  lib/og/renderer.tsx    Open Graph image renderer
public/                  static assets, robots.txt, llms.txt
```

Design tokens and conventions: [`AGENTS.md`](AGENTS.md).
