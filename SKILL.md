---
name: slash-design
description: Use this skill to generate well-branded interfaces and assets for Slash (Slash Lin's personal site — senior healthcare-IT executive), either for production or throwaway prototypes, mocks, slides, etc. Contains essential design guidelines (editorial-minimal direction), colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# Slash — design skill

Slash is a personal website / portfolio for a senior IT manager in healthcare (醫療 IT、資安、雲端、AI). The voice is editorial — quiet authority, no hype, no emoji. The visual system is an editorial minimal: warm paper, cool ink, serif display + sans UI + mono metadata, near-zero radii, hairline rules instead of shadows.

## To get started

1. Read `README.md` for the full voice / visual / iconography guide.
2. Read `colors_and_type.css` and include it from any new HTML file:
   ```html
   <link rel="stylesheet" href="colors_and_type.css" />
   ```
3. Read `content/bio.md` for factual content about Slash (履歷、經歷、認證、語氣範例).
4. Browse `preview/` for token cards and `ui_kits/website/` for a working site recreation.

## Rules of the road

- **Colours:** Ink `#111418` on Paper `#F8F5EF`. Only two accents: Accent Ink `#1F3A5F` (links) and Accent Mark `#B7361E` (the `／` mark & once-per-view opinion eyebrow).
- **Type:** Source Serif 4 + Noto Serif TC for display; Inter + Noto Sans TC for UI; JetBrains Mono for metadata. All loaded via Google Fonts in `colors_and_type.css`.
- **Copy voice:** 繁中為主，英文為輔。Sentence case. Specific over abstract. No emoji. Use Unicode symbols (／ → ↗ § ·) instead of icons where possible.
- **Icons:** Lucide via CDN only. `search` / `arrow-up-right` / `arrow-right` / `rss` / `mail` / `menu` / `x`. If you need more, you probably need a word.
- **Radii:** 0 by default; 2px for inputs/chips; 4px for code. Never pill-shaped.
- **Shadows:** Hairline-based (`0 1px 0 var(--rule)` / `0 2px 0 var(--rule), 0 0 0 1px var(--rule)`). No blur, no colour.
- **Motion:** 120–180ms `cubic-bezier(.2,.0,.0,1)`. Colour transitions only. Primary-button press does `translateY(1px)`.

## If invoked without a specific ask

Ask the user:
1. What they're building (essay page, slide, email, poster, business card, talk cover…).
2. Audience (peer CIOs? recruiters? hospital execs?).
3. Language mix (中 only, EN only, bilingual).
4. Whether they want you to pull from the real bio (`content/bio.md`) or use placeholder copy.

Then output either a static HTML file (for throwaway mocks / slides) or production-grade code, whichever fits. Copy the assets from `assets/` into the output and link the CSS from `colors_and_type.css`.
