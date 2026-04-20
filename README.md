# Slash — Design System

An editorial-minimal design system for **Slash** — a personal website / portfolio for a senior IT executive in the healthcare sector. The system supports both a personal-brand / thought-leadership voice and a resume-grade professional presentation.

## About the persona

- **Who:** Slash Lin (林志聰) — MIS / IT Manager at 義大醫院 (E-DA Hospital), a 500+ bed healthcare institution in southern Taiwan.
- **Track record:** 20+ years in healthcare IT. 17 years as a DBA / senior systems engineer (Oracle, Informix, MSSQL, HA, storage). Since 2020/10, leading the MIS and network team as IT Manager.
- **Decision lens:** Technology, procurement, information security & compliance, hospital operations.
- **Domains of expertise:** 醫療資訊 (HIS / MIS)、資安治理 (ISO 27001 主導稽核員)、雲端架構 (Azure AZ-305)、資料庫與高可用性、AI 應用 (Generative / Agentic AI).
- **Sideline:** 木工 — builds furniture from scratch. Values craftsmanship and turning abstract ideas into tangible products.
- **Audience for the site:**
  - Peer CIO / CISO / IT 主管
  - 潛在雇主、董事會、獵才顧問
  - 同業與合作廠商
- **Goals for the site:**
  1. 建立個人品牌與 thought leadership（以資深 IT 主管觀點談醫療、資安、雲端、AI）
  2. 作為履歷 / Portfolio（展示職涯與代表專案）

Full bio with dates, certifications, technical inventory and voice sample: `content/bio.md`.

## Sources provided

- `uploads/resume.pdf` (`林志聰.pdf`) — the user's resume. Extracted and captured to `content/bio.md`.
- Composer answers: editorial-minimal direction, bilingual 繁中+English (中文為主), sentence-case, no emoji.
- **No** codebase, Figma, logo pack, or existing website was attached — all visual tokens here are original proposals.

Because no brand source of truth was given, this design system was authored from scratch to match the chosen direction. **Every token, specimen, and component here is an original proposal — treat them as v1 drafts and iterate.**

## What's in this folder

See the **Index** section at the bottom of this file for a full manifest.

---

## CONTENT FUNDAMENTALS

The writing voice mirrors a senior hospital IT executive who reads *Stratechery*, *The Economist*, and medical-informatics journals. The goal is **quiet authority** — never shouty, never salesy, never startup-hype.

### Voice & tone

- **Considered, not casual.** Sentences are confident and concrete. Avoid hedging ("maybe", "kind of") but also avoid hype ("revolutionary", "game-changing", "10x").
- **First-person sparingly.** Use 「我」/ "I" in essays and the About page. Use 「我們」/ "we" only when speaking for a team or organisation. Prefer impersonal / passive constructions in case studies (「導入後」、"the rollout reduced...").
- **Reader-aware, not reader-pandering.** Do not use 「你」 except in direct interactive CTAs (「訂閱電子報」). In essays, the reader is implied, not addressed.
- **Specific over abstract.** "HIS 系統上雲後首季支援工單下降 38%" beats "雲端讓營運更有效率". Numbers, nouns, time-ranges. If you cannot be specific, consider cutting the sentence.

### Casing

- **Sentence case** for all UI and titles. Never Title Case. Never ALL CAPS except for a single-word eyebrow label ("ESSAY", "CASE") set in small caps via CSS.
- Chinese punctuation follows full-width standards (「」、，。 — not "",.).
- English proper nouns stay in their canonical form (Kubernetes, Epic, FHIR, HL7, OpenAI).

### Bilingual handling

- **中文為主、英文為輔** is the default. Body copy in 繁體中文. Keep English for technical terms that don't have a clean Chinese equivalent (e.g. FHIR, Zero Trust), proper nouns, and standards.
- Don't translate compulsively. 「Zero Trust 架構」is better than 「零信任架構 (Zero Trust)」if the reader already knows the term.
- Dates: `2026 年 4 月` in flowing prose; `2026.04` or `Apr 2026` in metadata rails.
- Numerals are **Arabic**, always. Never 一千 when you mean 1,000.

### Emoji & iconography in copy

- **No emoji in body copy.** Ever. This is a hard rule — emoji breaks the editorial register we're building.
- Symbols / punctuation carry the weight: 「／」(the namesake slash), em-dash 「—」, middle-dot 「・」 for lists in running text, 「§」 for section marks in notes.
- Icons are functional only (UI affordances like search, RSS, external link). See `ICONOGRAPHY`.

### Vibe examples

Headlines we'd write:
- 「當 HIS 上雲：一個為期十八個月的遷移筆記」
- 「醫院資安治理的三個層級 ──從 BSI 到 HICP」
- 「為什麼我不再相信『AI 先導專案』這個詞」

Headlines we would **not** write:
- 「🚀 AI 如何革命化醫療產業！」
- 「The Ultimate Guide to Healthcare Cloud」
- 「你不能錯過的資安十大趨勢 💡」

Body-copy opening we'd write:

> 2023 年秋天，我們把一個運行了十一年的 HIS 系統從自有機房搬上了公有雲。這不是一個關於雲端多好用的故事。這是一個關於治理、採購流程，以及中階主管如何在零停機承諾下睡著的故事。

Body-copy opening we would **not** write:

> 在這個數位轉型的時代，AI 和雲端正在改變一切！讓我們來看看五個你必須知道的趨勢...

---

## VISUAL FOUNDATIONS

### Core idea

An **editorial system** — a personal magazine, not a product landing page. Layout-first, colour-restrained, type-forward. Every decision should read as "this person respects the reader's time and attention".

### Palette

- **Ink** `#111418` — primary text, headlines, UI strokes. Slightly warm off-black. Never pure `#000`.
- **Paper** `#F8F5EF` — page background. A warm, low-chroma off-white with the faintest cream cast. Never pure `#FFF`.
- **Paper Plus** `#FFFDF8` — cards, elevated surfaces. Lighter than Paper by ~2%.
- **Rule** `#E6DFD2` — hairlines, dividers, meta borders. Taken from Paper, deepened.
- **Muted** `#6B6B6A` — secondary text, metadata, captions.
- **Faint** `#9A9792` — tertiary text (dates, tags, byline rules).
- **Accent Ink** `#1F3A5F` — a desaturated editorial blue. Used *only* for links, inline emphasis, and the logo mark. Never for backgrounds, never for buttons at rest.
- **Accent Mark** `#B7361E` — a brick-red used exclusively for the "／" mark in the logo and the small-caps eyebrow on essays tagged "opinion". Used no more than once per view.

There are **no gradients, no shadow colours other than ink-on-paper, and no dark mode in v1**.

### Typography

Three families, deliberately chosen:

- **Display serif** — `Source Serif 4` (English) + `Noto Serif TC` (中文). Used for the masthead, essay titles, big pull quotes. Tracks tight; line-height 1.15; weight 500–600.
- **UI / body sans** — `Inter` (English) + `Noto Sans TC` (中文). Everything that isn't a title or code. 16px body, 1.65 line-height, weight 400/500/600.
- **Mono** — `JetBrains Mono`. Metadata rails, dates, tags, code snippets, "read time" chips. 13px, weight 400.

**Font substitution flag:** The user did not provide font files. All three families are loaded from Google Fonts. If the final brand calls for a different pairing (e.g. licensed *Lyon Text* or *GT Sectra*), swap into `fonts/` and update `colors_and_type.css`.

### Rhythm

- **Base unit:** 4px. All spacing is a multiple of 4.
- **Common spacings:** 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128.
- **Content column:** 640px for body prose; 1120px max for layout shells.
- **Vertical rhythm:** paragraph spacing = 1em. Section breaks use 64px + a hairline rule or a centred `§`.

### Backgrounds

- Pages are **flat Paper** end-to-end. No textures, no gradients, no blobs, no grain filters.
- Occasional full-bleed **photograph** (duotone, paper + ink) as an essay-header device. Photos are always treated — never full colour. See `preview/imagery.html` for the duotone recipe.
- Hairline `1px solid Rule` is the primary separator.

### Borders & rules

- Default border: `1px solid var(--rule)`.
- Emphasis border (e.g. pull quote left edge): `2px solid var(--ink)`.
- **Corner radii are near-zero.** `--radius-0: 0`, `--radius-1: 2px` (inputs, chips), `--radius-2: 4px` (code blocks). Nothing is pill-shaped. Nothing has 16px corners.

### Shadows & elevation

- **Almost none.** The system relies on rules and whitespace, not shadow.
- `--shadow-paper: 0 1px 0 var(--rule)` — a single-pixel hairline used under sticky headers.
- `--shadow-card: 0 2px 0 var(--rule), 0 0 0 1px var(--rule)` — for rare elevated cards (e.g. subscribe module). Two flat steps, no blur.
- No inner shadows. No coloured shadows. No `filter: blur()`.

### Hover / press states

- Links: underline appears (or thickens from 1px to 2px if already underlined); colour stays Ink unless the link is Accent Ink.
- Buttons (primary, Ink fill):
  - Hover → background shifts to `#000` (fully black), no scale change.
  - Press → background stays `#000`, content translates down 1px (`translateY(1px)`) — the "key-press" feel.
- Buttons (ghost, outlined):
  - Hover → background fills `#F0EADD` (Paper, 6% darker).
  - Press → border darkens to Ink.
- Cards / list rows:
  - Hover → `background: #F0EADD`. No shadow change, no scale.
- Focus ring: `2px solid var(--accent-ink)` with 2px offset. Always visible (never `outline: none`).

### Motion

- **Restraint.** Transitions are 120–180ms, `cubic-bezier(.2,.0,.0,1)`. Nothing bounces. Nothing springs.
- Page transitions: none (hard cuts).
- Hover transitions: colour and background only, not transform.
- The only "decorative" motion is the caret-blink in the search input and the masthead `／` mark fading between ink and accent-mark on page load (once, 400ms, then stops).

### Transparency & blur

- **Not used.** No frosted glass, no `backdrop-filter`, no alpha overlays. If we need hierarchy, we use whitespace or a rule.

### Cards

- Cards are defined by **whitespace and a single hairline**, not by shadow or fill.
- Default card = 24px padding, `1px solid Rule`, `--radius-1`.
- Cards never have a "colored left border accent" — that's a web-design trope we reject.
- Cards never have drop shadows in v1.

### Imagery

- **Warm, muted, documentary.** Photos should feel shot on film — warm highlights, soft contrast, no saturation boost.
- Duotone treatment: shadows → Ink, highlights → Paper. Implemented in CSS via `filter: grayscale(1) contrast(.95) sepia(.08)` + mix-blend, or as pre-processed assets.
- Never stock-photo "diverse team high-fiving" imagery. Prefer environmental shots, equipment, architecture, handwritten notes, whiteboards.

### Layout rules

- **Static, not sticky.** The header scrolls away. No floating CTAs, no scroll-triggered animations.
- **One column on mobile.** Two columns (content + meta rail) at ≥960px. Three columns only on the writing index (nav / list / filter).
- **Text-first.** Images are earned, not decorative. An essay with no image is fine.
- **Baseline grid feel.** Things align to the same left edge across sections. Don't indent decoratively.

### Fixed / reserved elements

- Masthead is NOT fixed to the top.
- A small, text-only "back to top" anchor is the only persistent nav affordance inside long reads.

---

## ICONOGRAPHY

The system is **deliberately icon-light**. An editorial aesthetic doesn't need a dense icon vocabulary — copy does the work.

### Policy

- **No icon font.** We don't ship one. There are no Font Awesome, no Material Icons dependencies.
- **SVGs, sparingly.** A small, hand-picked set of **Lucide** icons loaded from CDN (Lucide is MIT-licensed, 1.5px stroke, matches the editorial weight). See `preview/icons.html`.
- **No emoji in UI.** Same rule as body copy — emoji breaks the register.
- **Unicode symbols are preferred** when they'll do: `／` (the namesake slash), `→` (next), `↗` (external link), `§` (section), `·` (separator), `—` (em-dash range).

### Allowed icon set (Lucide via CDN)

The only icons that should appear in the UI:

| Icon | Usage |
| --- | --- |
| `search` | Search input affordance |
| `arrow-up-right` | External link indicator |
| `arrow-right` | Inline "read more" arrow |
| `rss` | Feed subscription |
| `mail` | Newsletter, contact |
| `menu` / `x` | Mobile nav |
| `moon` / `sun` | (Reserved — dark mode is not shipped in v1) |

Anything outside this list needs explicit approval. **If you're reaching for a new icon, you probably need a word instead.**

### Logo / wordmark

The brandmark is a two-part wordmark:

```
／ Slash
```

- The leading `／` (full-width slash) is set in the display serif, weight 600, at 1.2× the cap height of "Slash".
- "Slash" is sentence-case, display serif, weight 500.
- On page-load, the `／` glyph fades from Accent Mark (`#B7361E`) to Ink (`#111418`) over 400ms — the one piece of decorative motion in the system.
- See `preview/logo.html` and `assets/logo-wordmark.svg`.

### Imagery that functions as iconography

- The **stamped `／` mark** serves as a section opener / end-of-article mark in essays (like a paragraph pilcrow).
- **No hand-drawn illustrations** are used. If a concept needs illustration, we either use a duotone photograph or we don't illustrate it.

---

## Index

```
/
├── README.md                  ← you are here
├── SKILL.md                   ← Agent Skills manifest (Claude Code compatible)
├── colors_and_type.css        ← CSS variables for colour, type, spacing, shadow
│
├── assets/
│   ├── logo-wordmark.svg      ← "／ Slash" horizontal
│   ├── logo-mark.svg          ← the `／` mark alone, square crop
│   └── favicon.svg            ← single-glyph favicon
│
├── fonts/
│   └── README.md              ← (Google Fonts loader URLs; no local .ttf in v1)
│
├── preview/                   ← cards rendered in the Design System tab
│   ├── logo.html
│   ├── palette-core.html
│   ├── palette-accents.html
│   ├── palette-semantic.html
│   ├── type-display.html
│   ├── type-body.html
│   ├── type-mono.html
│   ├── type-scale.html
│   ├── spacing.html
│   ├── radii-shadow.html
│   ├── rules-dividers.html
│   ├── buttons.html
│   ├── links.html
│   ├── form-inputs.html
│   ├── tags-chips.html
│   ├── cards.html
│   ├── masthead.html
│   ├── article-header.html
│   ├── writing-list-row.html
│   ├── icons.html
│   └── imagery.html
│
└── ui_kits/
    └── website/
        ├── README.md
        ├── index.html         ← click-thru personal-site prototype
        ├── Shell.jsx          ← masthead + footer + page frame
        ├── Home.jsx
        ├── Writing.jsx        ← index of essays
        ├── Article.jsx        ← single essay view
        ├── About.jsx
        ├── Speaking.jsx       ← talks & appearances
        └── components/
            ├── Masthead.jsx
            ├── Footer.jsx
            ├── EssayCard.jsx
            ├── ArticleMeta.jsx
            ├── PullQuote.jsx
            ├── SubscribeBlock.jsx
            ├── TagChip.jsx
            └── primitives.jsx ← Button, Input, Link, Divider, Eyebrow
```

### Caveats (things to confirm / iterate)

- **No brand source of truth** was provided; every token here is an original proposal. Iterate freely.
- **Fonts are substitutes.** All five families (Source Serif 4 / Noto Serif TC / Inter / Noto Sans TC / JetBrains Mono) come from Google Fonts. If you'd rather use *Lyon*, *Söhne*, *GT America* or similar licensed faces, drop them into `fonts/` and update `colors_and_type.css`.
- **Logo is a proposed wordmark** only — the serif `／ Slash`. Replace if you have a real mark.
- **Accent colours** (`#1F3A5F` ink-blue for links, `#B7361E` brick-red for the `／` mark) are proposals — happy to try cooler / warmer alternates.
- **Speaking page** uses fictitious talk listings as placeholders. Send me the real talks and I'll replace.
- **Photography direction** is described (warm, duotone, documentary) but no real images were provided. The `imagery` card shows the treatment only.
- **AZ-305 / ISO 27001 / Oracle / Informix** certifications and tenure dates are pulled straight from the resume PDF — confirm I read them right.
