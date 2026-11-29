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

Turborepo 2 + Bun workspaces (`apps/*`, `packages/*`) · Bun 1.4 · Astro 6 (static output) ·
Tailwind CSS v4 via `@tailwindcss/vite` · React 19, two `client:only` islands · GitHub Pages.

The site was previously the repo root; it now lives in `apps/portfolio/`. Paths in
`docs/agents/` are relative to that directory unless stated otherwise.

## The standard, by area

| Topic | File | Load it when |
| ----- | ---- | ------------ |
| Components, tokens, icons, islands | docs/agents/frontend.md | Any edit inside `apps/portfolio/src/` |
| Blog frontmatter, slugs, voice | docs/agents/content.md | Adding or editing a post |
| Which skill to read before which edit | docs/agents/skills.md | Before the first edit in an area |
| Visual identity, palette, type, spacing, do's and don'ts | DESIGN.md | Any change to how the site looks, or any new visual artifact |
| The words this project uses, and the ones it refuses | GLOSSARY.md | Naming anything, in code, copy, or docs |

## Hard rules

- **Never guess a specification.** Underspecified scope, naming, or design direction → stop and
  ask. `docs/agents/frontend.md`
- **Prove it with `bun run build`.** There is no test runner and no linter; the build is the only
  mechanical proof. A claim that something works names the command output that shows it.
- **Never push or merge to `main` to test something.** That publishes to production. Work on a
  branch, prove it builds, then merge deliberately.
- **One rule, one home.** A rule is stated once; every other mention points at the owner.
  Duplicated rules drift, and a drifted rule is violated.
- **Read the matching skill first.** `docs/agents/skills.md` maps edits to skills; the `astro`,
  `seo`, `humanizer`, and `design-system` entries apply to most changes here.
- **Record every trap you hit.** Symptom → cause → fix, in the file that owns that area, before
  moving on. `docs/agents/frontend.md`

## Commands

Run from the repo root.

| Check | Command | Green when |
| ----- | ------- | ---------- |
| Install | `bun install` | exits 0, lockfile unchanged |
| Build | `bun run build` | exits 0, `apps/portfolio/dist/index.html` exists |

Dev servers are not checks — they never exit, so they do not belong in the table above:
`bun run dev` serves http://localhost:4321, `bun run dev --filter=portfolio` serves the site
alone.

`astro check` is unavailable — `@astrojs/check` needs the TypeScript 6 programmatic API. Do not
add it as a gate. The deploy workflow runs `bun install --frozen-lockfile` then `bun run build`
on Node 24; a local build on Bun alone can pass where CI fails, so keep `bun.lock` committed.

## Out of bounds

- `apps/portfolio/dist/`, `.astro/`, `.turbo/` — build output, regenerate with `bun run build`.
- `bun.lock` — change only by running `bun install`/`bun add`, never by hand.
- `.github/workflows/deploy.yml` — the production deploy path. Propose changes, do not edit
  silently.
- `.agents/` — a local, uncommitted skill store. Never commit it and never edit it to change
  skills; edit `skills-lock.json` and reinstall.
- Secrets — none live in this repo. Do not introduce a `.env` committed to git.

## Machine-local state

`.agents/skills` is a plain directory, gitignored, restored from `skills-lock.json`. It holds the
third-party skills plus the standard's own skills; nothing in it is committed. Restore the pinned
set on a fresh clone:

```bash
npx skills@latest experimental_install     # restores every pinned skill
```

`skills-lock.json` is committed. Never vendor a third-party skill into this repo.

## Deliberate audit exceptions

`STRUCT-03` reports a missing `scripts/`. There is no reusable script in this repo — every
mechanical check is a `turbo` task or an Astro CLI call — so a `scripts/` directory would hold
nothing but a placeholder. The finding is accepted, not fixed.
