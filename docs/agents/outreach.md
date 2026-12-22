# Outreach — campaign links and the Friday scorecard

## Campaign links

Every outbound link to a product the site does not own carries `utm_source=workofekajaya`
plus `utm_medium` and `utm_campaign`. `src/lib/utm.ts` builds the URL; call it at the render
site, never store a tagged URL in `cv.ts` or a content file.

| Surface | Medium | Campaign |
| --- | --- | --- |
| Footer Profill.link | `footer` | `profill` |
| Contact Profill.link | `contact` | `profill` |
| Work page live link (`href` in frontmatter) | `work` | the entry slug |

Two surfaces stay untagged, on purpose:

- **CV links.** A printed URL with query parameters is noise, and the CV is an application
  document, not a campaign surface.
- **GitHub and LinkedIn.** Identity references, not destinations to attribute.

## What the site can measure

The site ships no analytics. Page views, referrers, and per-post reads are not recorded, so
on-site attribution is manual. What does exist:

- Search Console: impressions and clicks for indexed pages, read-only.
- Destination analytics: UTM-tagged visits land in profill.link's own analytics.

## Friday scorecard

The scorecard lives in Notion under the portfolio project:
[Friday scorecard](https://app.notion.com/p/Friday-scorecard-43e4c33760678106a964cb135d1e1419).
One row per week, filled from those two sources:

| Column | Source |
| --- | --- |
| Qualified conversations | Manual count: replies, DMs, calls that could lead to work |
| Case-study reads | Search Console clicks on `/work/*` |
| Outbound visits | profill.link analytics, sessions carrying `utm_source=workofekajaya` (any of `footer`, `contact`, `work`) |
| Notes | What moved, what stalled |

Rules: a blank cell means "not measured". Never write a zero to fill a column, and never add a
metric the site cannot source.
