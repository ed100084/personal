# UI kit — Slash personal website

A click-through prototype of the `slash.dev` personal site (domain TBD). Not production code — cosmetic only. Built as React components loaded via Babel standalone from `index.html`.

## Entry

Open `index.html` in a browser. The default route is **Home**. Use the masthead nav to move between pages.

## Pages

- **Home** — hero statement, latest 3 essays, small "currently" block, subscribe.
- **Writing** — index of essays with filter by tag.
- **Article** — single-essay reading view (uses `當 HIS 上雲` as sample).
- **About** — bio, timeline, certifications, side-interests (including 木工).
- **Speaking** — talks & appearances (placeholder — user has not provided talk history yet).

## Components

| File | Purpose |
| --- | --- |
| `Shell.jsx` | Masthead + footer wrapper, router |
| `components/Masthead.jsx` | Top navigation |
| `components/Footer.jsx` | Mono meta footer |
| `components/EssayCard.jsx` | List row on Writing index & home |
| `components/ArticleMeta.jsx` | Byline + date + read-time for articles |
| `components/PullQuote.jsx` | Editorial pull quote |
| `components/SubscribeBlock.jsx` | Newsletter CTA |
| `components/TagChip.jsx` | Tag pill |
| `components/primitives.jsx` | Button, Input, Eyebrow, Divider |

All visual tokens come from `../../colors_and_type.css`.

## Content

Bio and voice samples are drawn from `../../content/bio.md`. Essay titles, deks, and opening lines are illustrative but match the tone guide — none are real published articles yet.

## Known placeholders

- **Speaking** page lists imaginary talks. User has not provided a real talk history.
- **Projects / Case studies** — not built; the resume lists scope but no named case studies the user has published.
- **Logo** is the proposed wordmark only; replace if a real brand logo exists.
