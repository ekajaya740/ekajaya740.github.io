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
      TracingBeam.tsx
      shaders/WoeHeatmap.tsx    # shader, rendered inside HeroSection.tsx
    seo/         # Head.astro, JsonLd.astro, PersonSchema.astro
    Prose.astro  # shared prose styles for work case studies
    Navbar.astro # shared navbar; Astro + inline script, not an island
    SiteMenu.astro # full-screen menu sheet; Astro + inline script, not an island
  layouts/BaseLayout.astro   # navbar, scroll progress, footer, imports global.css
  pages/
    index.astro              # homepage, assembles every section and passes work cards
    cv.astro                 # formal CV sheet in the site shell + print action
    work/index.astro         # case-study list
    work/[slug].astro        # case-study page from src/content/work
    404.astro
    llms.txt.ts              # generated /llms.txt from cv.ts
    sitemap.xml.ts
  styles/global.css          # Tailwind v4 @theme tokens + @layer base
  styles/cv.css              # formal CV sheet + A4 print, imported only by cv.astro
  content/work/              # MDX/MD case studies
  data/cv.ts                 # single profile source for landing, /cv, schema, metadata, llms.txt
  hooks/                     # useMediaQuery, useContainerSize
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
  link — the navbar and the hero's bottom CTA row own CV.
- **`SiteMenu.astro` owns the full-screen menu.** It renders the sheet outside `#site-nav`, so
  it opens from the hero while the navbar is hidden, and its inline script owns scroll lock,
  focus trap, Escape, focus return, and `aria-expanded` on `[data-site-menu-trigger]`. The
  navbar's mobile Menu button carries that attribute; the hero Menu dispatches `site-menu:open`
  with its trigger and listens for `site-menu:state` so its `aria-expanded` follows the sheet.
  The hero menu itself stays React in `HeroSection`: on `(hover: hover) and (pointer: fine) and
  (min-width: 768px)` it expands left into a horizontal bar on hover and focus; every other
  viewport opens the full-screen menu. Do not reimplement the sheet in React.
- **Islands: two.** `HeroSection` is `client:only` because the shader needs WebGL.
  `HomeSections` composes About → Proof → Experience → Projects → Skills → Contact and is
  `client:idle`, so the sections server-render and hydrate after the main thread is idle.
  A new island costs hydration and is a decision, not a default.
- **Sections are React.** The six sections live in `src/components/sections/*.tsx` and are
  composed by `HomeSections`. Pages, layouts, and SEO stay `.astro`.
- **Project cards arrive as props.** `index.astro` calls `getWork()` and passes
  `{ id, title, summary, timeframe, stack }` into `HomeSections`, which hands them to
  `ProjectsSection`. React cannot import `astro:content`, so the section never reads the
  collection itself. Card copy comes from the case study; `cv.projects` keeps the CV wording.
  The seam is owned by `docs/agents/content.md`.
- **`chrome={false}` hides the scroll-progress bar, nothing else.** Work pages pass it because
  the bar measures a single page scroll, not a reading list. The navbar and footer are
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
  PDF or raster copy; Print / Save as PDF is the only action. The page declares Source Serif 4 in
  `cv.css` with `font-display: optional`, so a slow first load keeps the matched fallback font.
- **Fonts**: site UI uses `--font-display` (Goldman) headings, `--font-sans` (Sansation) body,
  `--font-mono` (Share Tech Mono) labels. The CV page shell uses those; the CV sheet uses only
  Source Serif 4, declared in `cv.css`; `cv.astro` preloads its three latin woff2 files through
  the layout's `head` slot.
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
- **The work index is a list.** `work/index.astro` maps `getWork()`. It is indexable and uses
  `BaseLayout`/`Head` so `astro-takumi` has the `og:title`/`og:url`/`og:type`/`og:image` fields
  it requires.
- **Fenced code uses design tokens, not Shiki.** `markdown.syntaxHighlight: false` in
  `astro.config.mjs` is deliberate. Shiki's default `github-dark` emits inline
  `background-color:#24292e` on `<pre>`, overriding the token-based prose styles in
  `Prose.astro`; disabling it makes fenced code match inline code.

## Layout stability

- **The homepage hero slot reserves `100svh`.** `index.astro` wraps the `client:only` hero in
  `style="min-height: 100svh"` and `HeroSection` uses `height: 100svh`, never `100dvh`. The
  wrapper and the mounted hero must agree on that height.
- **Web fonts declare metric-matched fallbacks.** `global.css` pairs every `@font-face` family
  with a `* Fallback` face using `local(...)`, `size-adjust`, `ascent-override`,
  `descent-override`, and `line-gap-override`; `--font-sans`, `--font-display`, and `--font-mono`
  (plus the serif stack in `cv.css`) list it directly after the web family. Recompute the
  overrides if a font file, weight, or fallback family changes.

## Traps

- **The homepage jumps a full viewport when the hero mounts.** Symptom: CLS near 1 on mobile and
  0.63 on desktop while `/about` paints at the top and then drops below the hero. Cause: Astro
  emits no markup for `client:only`, so SSR sections start at `y = 0` until the WebGL island
  mounts; `100dvh` also changes height when mobile browser chrome collapses. Fix: reserve
  `100svh` in the `index.astro` wrapper and size the hero in `svh`.
- **Text reflows seconds after paint on a slow network.** Symptom: CLS 0.06 on `/cv/`, 0.13 on
  `/work/`, and 0.01 on a case study as Fontsource files arrive. Cause: `font-display: swap`
  with the generic fallback's mismatched ascent, descent, and average width re-wraps headings
  and paragraphs. Fix: metric-matched fallback faces in `global.css`; Source Serif 4 on the CV
  sheet uses `font-display: optional` in `cv.css`.
- **Work card date jumped under the title after Goldman loaded.** Symptom: CLS 0.018 on the
  mobile work index as the title grew wider and its flex-wrapped date moved to a second line.
  Cause: allowing the title and date to share or wrap a row let the swap change the line count.
  Fix: stack title and date below `md` and only place them on one row from `md` up.
- **Hero facts rail links ignore hover and click.** Symptom: the rail looks fine but the pointer
  hits the shader canvas underneath; hover and click do nothing. Cause: the hero overlay sets
  `pointerEvents: none` so the shader stays draggable, and only the bottom copy block restored
  `pointerEvents: auto`; the rail inherited `none`. Fix: set `pointerEvents: auto` on the rail
  nav; the hero menu sits outside the overlay and receives pointer events by default.
- **Keyboard Tab on the hero Menu skipped its links.** Symptom: focusing Menu expanded the bar,
  but the next Tab jumped to Explore and Escape lost focus. Cause: the links panel came before
  the button in the DOM, so focus order was links → button → page. Fix: render the button first
  and use `flex-row-reverse`, keeping the button visually right while Tab moves into the links.
- **The 404 mobile Menu button did nothing.** Symptom: the navbar trigger rendered on
  `/404.html`, but tapping it changed nothing. Cause: the 404 uses its own lean layout and
  rendered `Navbar` without `SiteMenu`, so the overlay and its inline script were missing. Fix:
  render `SiteMenu` beside `Navbar` in the 404 layout.
- **The delivery diagram shrank to unreadable labels on mobile.** Symptom: the four-step SVG
  rendered 13px/10px type at 6px/5px on a 390px screen. Cause: a fixed 720-unit viewBox scaled
  with `w-full` to a 342px column. Fix: keep `min-w-[720px]` inside a focusable
  `overflow-x-auto` region so the diagram scrolls instead of shrinking.
- **Escape reopened the hero menu.** Symptom: Escape closed the bar, focus returned to Menu,
  and the bar opened again. Cause: the container's focus handler reopened on focus regardless
  of where focus came from. Fix: ignore focus events whose `relatedTarget` is already inside the
  container.
- **Hero menu stayed open after a pointer click.** Symptom: clicking Menu opened the bar, then
  moving the pointer away left it open. Cause: the click focused the button, and mouse leave
  treated any focus inside the container as keyboard focus. Fix: keep pointer mousedown from
  focusing Menu, and keep the bar open on mouse leave only when the focused element matches
  `:focus-visible`. Keyboard activation still toggles.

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
