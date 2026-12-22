# AGENTS.md — Work of Ekajaya

## What this is

Personal portfolio and blog for I Putu Ekajaya Awidya Putra, served at
https://workofekajaya.com. A static Astro site published to GitHub Pages: every build is a full
static render, so a bad build is a broken public site, not a failed deploy step.

- Kind: `code`
- Production branch: `main` — the only permanent branch. A push to `main` builds and
  publishes to GitHub Pages (`.github/workflows/deploy.yml`). `imgbot` and `wip/seo-og-blog` are
  transient and deploy nothing.

## Stack

Bun 1.4 · Astro 7 (static output) ·
Tailwind CSS v4 via `@tailwindcss/vite` · React 19, three islands (hero `client:only`, home
content `client:idle`, blog filter `client:visible`) · UI SDK for interactive parts · GitHub Pages.

The site lives at the repo root. Paths in `docs/agents/` are relative to the root.

## The standard, by area

| Topic | File | Load it when |
| ----- | ---- | ------------ |
| Components, UI SDK, tokens, icons, islands | docs/agents/frontend.md | Any edit inside `src/` |
| Blog frontmatter, slugs, and copy voice | docs/agents/content.md | Adding or editing a post, or writing user-facing copy |
| Campaign links and the Friday scorecard | docs/agents/outreach.md | Tagging an outbound link, or filling the weekly numbers |
| Visual identity, palette, type, spacing, do's and don'ts | DESIGN.md | Any change to how the site looks, or any new visual artifact |
| The words this project uses, and the ones it refuses | GLOSSARY.md | Naming anything, in code, copy, or docs |
| GSC MCP — setup, credentials, verification | docs/agents/gsc-mcp-setup/SKILL.md | The `gsc-work-of-ekajaya` server in `.mcp.json` is missing, unauthenticated, or needs a new-machine credential |

## Hard rules

- **Never guess a specification.** Underspecified scope, naming, or design direction → stop and
  ask. `docs/agents/frontend.md`
- **UI SDK is the component layer.** Read `node_modules/@ui-sdk/react/docs/llms.txt` before using
  it. Setup, styling, and island rules live in `docs/agents/frontend.md`.
- **All user-facing text is curated with `humanizer`.** Load `skill://humanizer` and apply it
  before shipping any string a user reads: UI labels, headings, buttons, empty states, errors,
  metadata, alt text, blog posts, case studies, and CV text. `docs/agents/content.md` owns the
  scope and exclusions.
- **Profile content lives in `src/data/cv.ts`.** The landing sections, `/cv/`, Person schema,
  page metadata, and `/llms.txt` read from it. Edit the profile once there; do not add parallel
  experience or skills arrays in components. A project's homepage card and its page come from
  `src/content/work/`; `cv.projects[].work` marks which projects have a case study, and the CV
  keeps the resume wording. `docs/agents/content.md` owns the field list.
- **The README is the public demo.** This repo is public. Any change to commands, structure,
  stack, deployment, generated artifacts, or user-visible pages updates `README.md` in the same
  change. It must cover every route, command, generated output, and deployment step. A stale
  README is a bug; deeper rules stay in `AGENTS.md`, `DESIGN.md`, and `docs/agents/`.
- **Prove it with `bun run build`.** There is no test runner and no linter; the build is the only
  mechanical proof. A claim that something works names the command output that shows it.
- **One instance at a time.** At most one dev server or preview, and one browser tab at a time
  for visual checks. Stop the server, close the tab, and verify no listener remains before
  yielding. `docs/agents/frontend.md`
- **Never push or merge to `main` to test something.** That publishes to production. Work on a
  branch, prove it builds, then merge deliberately.
- **One rule, one home.** A rule is stated once; every other mention points at the owner.
  Duplicated rules drift, and a drifted rule is violated.
- **Record every trap you hit.** Symptom → cause → fix, in the file that owns that area, before
  moving on. `docs/agents/frontend.md`

## Worktrees

Create the GitHub issue first. Every issue runs in its own worktree under
`apps/portfolio-<issue>-<slug>`, on branch `feat/<issue>-<slug>`, created before the first edit.
The main checkout stays on its current branch and is never edited for issue work.

```bash
git worktree add -b feat/<issue>-<slug> ../portfolio-<issue>-<slug> <base>
cd ../portfolio-<issue>-<slug>
bun install --frozen-lockfile
bun run build
```

`<base>` is the branch or commit the issue builds on. Remove the worktree after the branch lands.

## Commands

Run from the repo root.

| Check | Command | Green when |
| ----- | ------- | ---------- |
| Install | `bun install` | exits 0, lockfile unchanged |
| Build | `bun run build` | exits 0, `dist/index.html` and `dist/cv/index.html` exist |

Dev servers are not checks — they never exit, so they do not belong in the table above:
`bun run dev` serves http://localhost:4321.

`astro check` is unavailable — `@astrojs/check` needs the TypeScript 6 programmatic API. Do not
add it as a gate. The deploy workflow runs `bun install --frozen-lockfile` then `bun run build`
on Node 24; a local build on Bun alone can pass where CI fails, so keep `bun.lock` committed.

## Out of bounds

- `dist/`, `.astro/` — build output, regenerate with `bun run build`.
- `bun.lock` — change only by running `bun install`/`bun add`, never by hand.
- `.github/workflows/deploy.yml` — the production deploy path. Propose changes, do not edit
  silently.
- Secrets — none live in this repo. Do not introduce a `.env` committed to git.

## Deliberate audit exceptions

None.

## Agent skills

### Issue tracker

Issues live in GitHub Issues. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical roles map 1:1 to labels. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.

