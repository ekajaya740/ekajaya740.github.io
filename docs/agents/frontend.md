# Frontend — Astro, Tailwind v4, islands

Everything below applies at the repo root. Paths are relative to it.

## Where things live

```
src/
  components/
    sections/    # React sections, composed by HomeSections
      AboutSection.tsx  ProofSection.tsx  ExperienceSection.tsx
      ProjectsSection.tsx  SkillsSection.tsx  ContactSection.tsx
    react/
      HomeSections.tsx          # island — client:idle; receives work cards as props
      section/HeroSection.tsx   # island — client:only, WebGL shader
      BlogFilter.tsx            # island — client:visible on /blog
      TracingBeam.tsx
      shaders/WoeHeatmap.tsx    # shader, rendered inside HeroSection.tsx
    seo/         # Head.astro, JsonLd.astro, PersonSchema.astro
    Prose.astro  # shared prose styles for blog posts and work case studies
    Navbar.astro # shared navbar; Astro + inline script, not an island
  layouts/BaseLayout.astro   # navbar, scroll progress, footer, imports global.css
  pages/
    index.astro              # homepage, assembles every section and passes work cards
    cv.astro                 # formal CV sheet in the site shell + print action
    blog/index.astro         # post list + tag filter
    blog/[...id].astro
    work/index.astro         # case-study list
    work/[slug].astro        # case-study page from src/content/work
    404.astro
    llms.txt.ts              # generated /llms.txt from cv.ts
    sitemap.xml.ts
    rss.xml.ts
  styles/global.css          # Tailwind v4 @theme tokens + @layer base
  styles/cv.css              # formal CV sheet + A4 print, imported only by cv.astro
  content/blog/              # MDX/MD posts
  content/work/              # MDX/MD case studies
  data/cv.ts                 # single profile source for landing, /cv, schema, metadata, llms.txt
  hooks/                     # useMediaQuery, useContainerSize
  lib/posts.ts               # getPosts(): drafts filtered, shared by index, sitemap, RSS
  lib/work.ts                # getWork(): drafts filtered, sorted by order
  lib/navigation.ts          # navbar and footer link lists
  lib/profile-links.ts       # GitHub, LinkedIn, Profill, email derived from cv.ts
  lib/utils.ts               # cn() = clsx + tailwind-merge
  lib/og/renderer.tsx        # OG image renderer, registered in astro.config.mjs
```

Path alias `@/*` → `./src/*` (`tsconfig.json`).

## Rules

- **The navbar and footer are Astro, not islands.** `Navbar.astro` renders on every page and
  takes its links from `src/lib/navigation.ts`. On the homepage it is hidden while `#hero` is
  in view and appears once the hero scrolls out, driven by an inline scroll listener (the hero
  mounts client-side, so the listener falls back to the viewport height); on every other page,
  including 404, it is visible immediately. `BaseLayout.astro` owns the
  footer, which shows the full name, site links, and socials, and intentionally omits the CV
  link — the navbar owns CV.
- **Islands: three.** `HeroSection` is `client:only` because the shader needs WebGL.
  `HomeSections` composes About → Proof → Experience → Projects → Skills → Contact and is
  `client:idle`, so the sections server-render and hydrate after the main thread is idle.
  `/blog` adds one page-scoped `BlogFilter` island with `client:visible`. A new island costs
  hydration and is a decision, not a default.
- **Sections are React.** The six sections live in `src/components/sections/*.tsx` and are
  composed by `HomeSections`. Pages, layouts, and SEO stay `.astro`.
- **Project cards arrive as props.** `index.astro` calls `getWork()` and passes
  `{ id, title, summary, timeframe, stack }` into `HomeSections`, which hands them to
  `ProjectsSection`. React cannot import `astro:content`, so the section never reads the
  collection itself. Card copy comes from the case study; `cv.projects` keeps the CV wording.
  The seam is owned by `docs/agents/content.md`.
- **`chrome={false}` hides the scroll-progress bar, nothing else.** Blog and work pages pass it
  because the bar measures a single page scroll, not a reading list. The navbar and footer are
  unaffected. The CV page keeps the bar.
- **Outbound product links carry campaign tags.** Build them with `campaignUrl()` from
  `src/lib/utm.ts` at the render site; never store a tagged URL in `cv.ts` or a content file.
  CV links, GitHub, and LinkedIn stay untagged.
- **Work pages are `.astro`.** `work/index.astro` lists non-draft entries from `getWork()`;
  `work/[slug].astro` renders one entry through `Prose.astro` and emits `CreativeWork` JSON-LD.
  Neither page needs an island.
- **UI SDK is the component layer for interactive parts.** Import each part from its own entry
  (e.g. `@ui-sdk/react/button`). Before using it, follow the ui-sdk skill if installed, and read
  `node_modules/@ui-sdk/react/docs/llms.txt`; to build a new component, search
  `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it. Parts
  are unstyled: use the design tokens/Tailwind, and do not import `web.css`.
  `@ui-sdk/core/layer.css` is the first import in `global.css` and must stay first. Static text
  stays semantic JSX; do not wrap it in a part just to satisfy this rule.
- **Design tokens live in `global.css` `@theme`, never in `tailwind.config.js`** (Tailwind v4).
  A raw hex in a component duplicates a token and drifts from it. The palette values, their
  roles, and the contrast budget are owned by `DESIGN.md` — read it there, not here.
- **There is no site-wide light mode.** The CV sheet is a formal document, not a design-system
  surface: white sheet, black/gray text, Source Serif 4, no accent or display/mono fonts. The
  page around it keeps the landing shell: dark background, site font and footer, scroll progress,
  and site-styled actions. `styles/cv.css` scopes the formal rules to `.cv-sheet` and print; do
  not apply `DESIGN.md` tokens or site fonts inside the sheet.
- **The CV is data, not markup.** `src/data/cv.ts` is the single profile source for the landing
  sections, `/cv/`, `PersonSchema`, metadata, and `/llms.txt`. It feeds `src/pages/cv.astro`.
  Browser print is the only CV artifact: selectable A4 text from the page. Do not add a checked-in
  PDF or raster copy; Print / Save as PDF is the only action. The page loads Source Serif 4 for
  the sheet.
- **Fonts**: site UI uses `--font-display` (Goldman) headings, `--font-sans` (Sansation) body,
  `--font-mono` (Share Tech Mono) labels. The CV page shell uses those; the CV sheet uses only
  Source Serif 4, imported by `cv.astro`.
- **Icons**: React components use `lucide-react`; Astro components use
  `<Icon name="lucide:name" size={16} />` from `astro-icon/components`. A new Astro icon name
  must also be added to the `include.lucide` list in `astro.config.mjs`, or it does not render.
  Brand marks Lucide dropped live in `src/components/react/BrandIcons.tsx` (Simple Icons, CC0).
- **`global.css` must be imported by every layout.** Missing it produces a build that succeeds
  with no Tailwind output at all.
- **Content Collections v2**: schema lives in `src/content.config.ts` with the `glob` loader.
  `src/content/config.ts` is the v1 location and is ignored — a schema added there does nothing.
- **shadcn/ui is configured, not adopted.** `components.json` (new-york, CSS variables) exists;
  `src/components/ui/` is created by the first `shadcn add`. UI SDK parts are the component layer
  for interactive parts; reach for shadcn only when a part has no UI SDK equivalent.
- **OG images** are rendered at build time by `astro-takumi` as 1200×630 PNGs. Takumi has no
  system fonts, so every family the renderer uses must be registered in `ogFonts` in
  `astro.config.mjs`. `Head.astro` declares the PNG MIME type and Twitter alt text.
- **Astro 7 loads the TSX OG renderer through `astro.config.mjs`.** `tsconfig.json` sets
  `"jsx": "react-jsx"`; Astro's default `preserve` makes the config loader treat JSX as invalid
  JavaScript. Do not remove that override.
- **Astro 7's Rust compiler is strict.** Keep HTML comments outside `{condition && (...)}`
  expressions, and use `attr={expression}` for dynamic attributes, not `attr="{expression}"`.
- **The blog and work indexes are lists.** `blog/index.astro` renders `BlogFilter` from
  `getPosts()`; `work/index.astro` maps `getWork()`. Both are indexable and use
  `BaseLayout`/`Head` so `astro-takumi` has the `og:title`/`og:url`/`og:type`/`og:image` fields
  it requires.
- **Fenced code uses design tokens, not Shiki.** `markdown.syntaxHighlight: false` in
  `astro.config.mjs` is deliberate. Shiki's default `github-dark` emits inline
  `background-color:#24292e` on `<pre>`, overriding the token-based prose styles in
  `blog/[...id].astro`; disabling it makes fenced code match inline code.

## Runtime and cleanup

One instance at a time: one `bun run dev` or `bun run preview`, plus one browser tab at a time
for visual checks. Do not stack a dev server and a preview, or two previews on different ports.

Stop the server and close the tab as soon as the check is done. Before yielding, verify:

```sh
o2ctl services list
pgrep -fl 'astro (dev|preview)|bun run preview'
lsof -nP -iTCP -sTCP:LISTEN | grep -E ':(4321|4322)\b' || true
```

`o2ctl services list` should show only `exited` entries. No `astro` process and no listener on the
preview ports should remain. Exited service entries may stay registered; they consume nothing.
Close browser tabs with `browser.close({ name })`. Do not kill a process another session or the
user started. Remove temporary screenshots and PDFs when they are no longer needed.
