# Skills — read before the first edit in an area

Rule: read the matching skill with `read("skill://<name>")` before the first related edit, not
after. `~/.agents/skills` is the store every skill resolves from. This repo pins its own set in
`skills-lock.json`, restored into the gitignored `.agents/skills` with
`npx skills@latest experimental_install` — that command has no `-g` flag and always targets the
project directory, so it never touches the global store.

| Skill | Trigger |
|---|---|
| `astro` | Any `.astro` edit, Astro config, content collections, or SSG build |
| `shadcn` | `src/components/ui/` work, `components.json`, shadcn component usage |
| `frontend-design` | New UI/page design, aesthetic direction, typography |
| `design-taste-frontend` | Component architecture, CSS, visual polish review |
| `ui-ux-pro-max` | UI/UX planning, component design, style selection |
| `web-design-guidelines` | Design review, accessibility audit, UX critique |
| `design-system` | Any UI work: sections, components, OG images, visual polish |
| `web-perf` | Performance audit, Core Web Vitals, load time |
| `seo` | Meta tags, structured data, sitemaps, search visibility |
| `ai-seo` | AI search visibility, LLM citations, AEO/GEO |
| `seo-aeo-best-practices` | JSON-LD, Open Graph, robots.txt, hreflang |
| `find-keywords` | Keyword research for posts or SEO |
| `humanizer` | Editing or reviewing blog prose and marketing copy |
| `no-use-effect` | Writing or reviewing any React component with `useEffect` |
| `github-actions` | `.github/workflows/` changes, CI, deployment automation |
| `turborepo` | `turbo.json`, task graph, caching, workspace wiring |
| `agent-browser` | Browser automation, screenshots, form testing |
| `pdf` | Reading or generating PDFs |
