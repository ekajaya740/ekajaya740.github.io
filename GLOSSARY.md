# Work of Ekajaya

The vocabulary of this site. Product names, structural names, and the handful of design terms
that mean something specific here. Terms of general web development do not belong.

## Language

**Work of Ekajaya**:
The site at https://workofekajaya.com, and the name of the brand it presents. Never "the
portfolio site" in user-facing copy.
_Avoid_: the portfolio, my website, the site

**Ekajaya**:
I Putu Ekajaya Awidya Putra. The person the site is about. Rendered in full in the hero and in
structured data, short in bylines and labels.
_Avoid_: the author, the owner, the user

**Portfolio repo**:
The repository, with the Astro site at its root.
_Avoid_: the monorepo, the project, the codebase

**Profile**:
A person's public page on Profill.link — a separate product Ekajaya builds, not a page on this
site.
_Avoid_: profile page, user page, account

**Section**:
One horizontal band of the homepage, identified by an `id`. There are
exactly six: `hero`, `about`, `experience`, `projects`, `skills`, `contact`.
_Avoid_: block, panel, page, module

**Chrome**:
The home-only page furniture: the scroll progress bar and its inline script. Work pages pass
`chrome={false}` because the bar would track nothing.
_Avoid_: layout, shell, UI, navigation

**Hero menu**:
The top-right hamburger control in the hero. On wide, hover-capable screens it expands into a
horizontal bar of site links; on touch or narrow viewports it opens the full-screen menu.
_Avoid_: dropdown, hamburger menu.

**Full-screen menu**:
The fixed `100svh` navigation sheet opened from the hero menu on touch or narrow viewports and
from the navbar Menu button. It owns scroll lock, focus trap, Escape, and focus return.
_Avoid_: drawer, overlay menu, sidebar.

**Eyebrow**:
The one-line monospace label directly above a section heading, uppercase, accent-colored,
`0.3em` tracking. The site's most repeated structural motif.
_Avoid_: kicker, overline, subtitle, label

**Tracing beam**:
The scroll-linked gradient stroke running down the left of the Experience section. Its lit path
is hidden under `prefers-reduced-motion`.
_Avoid_: timeline, progress line, connector, spine

**Heat map / heat shader**:
The red-yellow-blue field behind the hero, rendered by `WoeHeatmap`. The site's primary identity
asset. "Heat" always refers to this palette and this rendering, never to a generic warm color.
_Avoid_: background, gradient, banner, hero image

**Monogram**:
The hard-edged `W` that dissolves into the heat field inside the shader.
_Avoid_: logo, mark, icon, avatar

**Island**:
A React component hydrated on the client through an Astro client directive. The homepage has
two: the hero (`client:only`, WebGL) and `HomeSections` (`client:idle`, all five content
sections). A new island is a decision, not a convenience.
_Avoid_: component, widget, client component

**UI SDK**:
The headless behavior library (`@ui-sdk/react` plus `@ui-sdk/core`) that supplies interactive
parts such as Button, Tabs, Timeline, and Toast. It owns behavior and accessibility, not visual
design; `DESIGN.md` still owns the look.
_Avoid_: component library, design system, Radix, shadcn

**Standard**:
The repo's own rule set — `AGENTS.md` plus `docs/agents/*` — describing how this codebase is
built. "The standard" never means a general industry convention.
_Avoid_: conventions, guidelines, style guide, best practices

**Area doc**:
One file in `docs/agents/` owning a single area: `frontend.md`, `content.md`. A rule
lives in exactly one of them, and other mentions point at it.
_Avoid_: documentation, guide, README, wiki

**Trap**:
A bug whose cause lies in a tool's behavior rather than in this code, recorded as symptom →
cause → fix in the area doc that owns it.
_Avoid_: gotcha, pitfall, caveat, footnote
