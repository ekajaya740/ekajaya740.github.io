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
  components/sections/   portfolio sections (Astro, not React)
  components/react/      React islands (HeroSection, TracingBeam) + WoeHeatmap shader
  components/seo/        Head, JsonLd, PersonSchema
  layouts/BaseLayout.astro
  pages/                 index, blog, rss.xml.ts, 404
  content/blog/          MDX posts
  styles/global.css      Tailwind v4 @theme tokens
  lib/og/renderer.tsx    Open Graph image renderer
public/                  static assets, robots.txt, llms.txt
```

Design tokens and conventions: [`AGENTS.md`](AGENTS.md).
