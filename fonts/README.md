# Fonts

v1 uses Google Fonts via `@import` in `colors_and_type.css`. No local font files are bundled yet.

Families in use:

| Role | Family | Weights |
| --- | --- | --- |
| Display serif (EN) | Source Serif 4 | 400, 500, 600 + 400 italic |
| Display serif (中文) | Noto Serif TC | 400, 500, 600 |
| UI / body sans (EN) | Inter | 400, 500, 600, 700 |
| UI / body sans (中文) | Noto Sans TC | 400, 500, 600, 700 |
| Mono | JetBrains Mono | 400, 500 |

## If you're producing print or offline assets

Drop licensed `.ttf` / `.woff2` files into this folder and replace the `@import` rule in `colors_and_type.css` with `@font-face` declarations. All three families above are SIL Open Font License, so you can ship the web-font files directly from Google Fonts' download zip.

## Substitution flag

These families are **substitutions** — the user didn't provide brand fonts. Candidates if upgrading:

- *Lyon Text* or *GT Sectra* for the display serif
- *Söhne* or *GT America* for the UI sans
- *Berkeley Mono* or *Söhne Mono* for mono

If you adopt any of these, update `--font-serif` / `--font-sans` / `--font-mono` in `colors_and_type.css`.
