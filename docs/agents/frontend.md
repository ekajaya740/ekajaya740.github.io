# Frontend — Astro, Tailwind v4, islands

Everything below applies at the repo root. Paths are relative to it.

## Where things live

```
src/
  components/
    sections/    # .astro sections
      AboutSection.astro  ContactSection.astro  ExperienceSection.astro
      ProjectsSection.astro  SkillsSection.astro
    react/
      section/HeroSection.tsx   # island — client:only="react" from index.astro
      TracingBeam.tsx           # island — client:only="react" inside ExperienceSection.astro
      shaders/WoeHeatmap.tsx    # shader, rendered inside HeroSection.tsx
    seo/         # Head.astro, JsonLd.astro, PersonSchema.astro
    ui/          # shadcn/ui components
  layouts/BaseLayout.astro   # dot nav, scroll progress, imports global.css
  pages/
    index.astro              # homepage, assembles every section
    blog/index.astro         # redirect stub to /, noindex — see rule below
    blog/[...id].astro
    rss.xml.ts
  styles/global.css          # Tailwind v4 @theme tokens + @layer base
  content/blog/              # MDX/MD posts
  hooks/                     # useMediaQuery, useContainerSize
  lib/utils.ts               # cn() = clsx + tailwind-merge
  lib/og/renderer.tsx        # OG image renderer, registered in astro.config.mjs
```

Path alias `@/*` → `./src/*` (`tsconfig.json`).

## Rules

- **Two React islands, everything else is `.astro`.** `HeroSection.tsx` (mounted by
  `index.astro`) and `TracingBeam.tsx` (mounted by `ExperienceSection.astro`) use
  `client:only="react"`. A third island costs hydration and is a decision, not a default.
- **Section IDs must match the nav dots.** `hero`, `about`, `experience`, `projects`, `skills`,
  `contact` — a section with a different `id` is unreachable from the right-hand dot nav.
- **Design tokens live in `global.css` `@theme`, never in `tailwind.config.js`** (Tailwind v4).
  A raw hex in a component duplicates a token and drifts from it. The palette values, their
  roles, and the contrast budget are owned by `DESIGN.md` — read it there, not here.
- **Dark theme only.** There is no light mode; do not add one.
- **Fonts**: `--font-display` (Goldman) headings, `--font-sans` (Sansation) body,
  `--font-mono` (Share Tech Mono) labels. Imported in `global.css` from Fontsource.
- **Icons**: `<Icon name="lucide:name" size={16} />` from `astro-icon/components`. A new icon
  name must also be added to the `include.lucide` list in `astro.config.mjs`, or it does not
  render.
- **`global.css` must be imported by every layout.** Missing it produces a build that succeeds
  with no Tailwind output at all.
- **Content Collections v2**: schema lives in `src/content.config.ts` with the `glob` loader.
  `src/content/config.ts` is the v1 location and is ignored — a schema added there does nothing.
- **shadcn/ui**: `components.json` (new-york, CSS variables). Generated components go to
  `src/components/ui/`.
- **OG images** are rendered at build time by `astro-takumi`. Takumi has no system fonts, so
  every family the renderer uses must be registered in `ogFonts` in `astro.config.mjs`.
- **The blog index is a redirect stub, not a list.** `blog/index.astro` meta-refreshes to `/`,
  is `noindex`, and is excluded from the sitemap. It cannot be replaced with Astro's
  `redirects` config: `astro-takumi`'s `build:done` hook throws on any emitted page lacking
  `og:title`/`og:url`/`og:type`/`og:image`, and a generated meta-refresh stub has none.
- **Fenced code uses design tokens, not Shiki.** `markdown.syntaxHighlight: false` in
  `astro.config.mjs` is deliberate. Shiki's default `github-dark` emits inline
  `background-color:#24292e` on `<pre>`, overriding the token-based prose styles in
  `blog/[...id].astro`; disabling it makes fenced code match inline code.

## Related skills

`astro`, `shadcn`, `frontend-design`, `design-taste-frontend`, `ui-ux-pro-max`,
`web-design-guidelines`, `web-perf`, `no-use-effect`, `design-system`.
