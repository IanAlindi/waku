# WAKU — Design System (v2, "Quiet gallery")

> **わくわく (waku-waku)**: the feeling right before something good happens.
> The site is a **quiet gallery**. The walls are neutral. Each product stands in front of **one bright aperture of colored light**, like a single lit work in a gallery. Color is rare, so it means something.

v1 was colorful everywhere (a full-page color nebula, glass panels, confetti). v2 keeps every interaction but moves to a luxury-tech language: neutral surfaces, one accent per room, a strict grid, hairline dividers and much more negative space.

Direction draws on looking at Teenage Engineering, Nothing and Playdate, and on general premium-tech conventions (neutral fields, product-first photography, restrained type). Nothing is copied.

## Principles

| Principle | Why | How it shows up |
|---|---|---|
| **Neutral first, color as a signal** | Bright color reads as precious when it is rare. | Porcelain or graphite surfaces everywhere. Each room shows its color once: the aperture behind the product, plus a small dot in the nav. |
| **Harmonious accents** | Colors with matched lightness and chroma feel like one family. | Five accents defined in OKLCH with similar chroma: sky, coral, lagoon, bloom, butter. |
| **Organized** | A visible system feels expensive. | 12-column grid, numbered section heads ("01 — Sky room"), hairline rules, spec tables, the same layout in every room. |
| **Negative space** | Luxury is room to breathe. | Sections are 96–168px tall in padding; one idea per screen. |
| **Small surprises** | Dopamine responds to better-than-expected moments (Schultz). | Hidden: type "waku", 5 taps on the logo, keycap rain. Visible: products fly into the bag. |
| **Curves** | Curved shapes are preferred over sharp ones (Bar & Neta). | Circular apertures, pill buttons, rounded panels. |
| **Liked colors** | Clear blues and clean cyans are widely liked; browns and olives are not (Palmer & Schloss). | Accents avoid brown and olive. Dark mode keeps accents bright so warm rooms glow instead of turning brown. |

## Color

### Neutrals

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#F3F3F1` | `#0B0B0C` | Page |
| `--surface` | `#FFFFFF` | `#141416` | Dialogs, the keyboard "Try it" panel |
| `--panel` / `--panel-2` | `#EAEAE7` / `#E2E2DF` | `#18181B` / `#202024` | Product panels, cards (hover) |
| `--ink` | `#0E0F11` | `#F2F2F0` | Text, primary buttons |
| `--ink-2` | `#5C5F66` | `#A0A2A8` | Secondary text, labels |
| `--line` / `--line-2` | `rgb(14 15 17 / .1)` / `.2` | `rgb(255 255 255 / .09)` / `.18` | Hairlines, outlines |

### Accents (one per room, never for text)

| Token | Value | Room |
|---|---|---|
| `--sky` | `oklch(.70 .15 255)` | 01 Sora, headphones |
| `--coral` | `oklch(.71 .16 38)` | 02 Akane, keyboard |
| `--lagoon` | `oklch(.77 .12 185)` | 03 Umi, mouse |
| `--bloom` | `oklch(.73 .15 355)` | 04 Momo, controller |
| `--butter` | `oklch(.88 .14 95)` | 05 Yuzu, earbuds |

The background light field (WebGL) is tinted only faintly toward the current room. The night section is always dark.

## Typography

One family: **Geist**, with **Geist Mono** for labels and data.

| Role | Size | Line height | Weight / tracking |
|---|---|---|---|
| Hero | `clamp(48px, 7vw, 112px)` | 0.94 | 500, -0.055em (letters near the cursor rise to 700) |
| Room name | `clamp(64px, 9vw, 136px)` | 0.86 | 500, -0.06em |
| Section title | `clamp(32px, 4vw, 56px)` | 1.0 | 500, -0.045em |
| Lede | 17–19px | 1.55 | 400, `--ink-2` |
| Body / specs | 14.5–16px | 1.45–1.6 | 400 |
| Label | Geist Mono 11.5px | 1.4 | 500, uppercase, +0.12em |

## Layout and spacing

- Content width 1320px. Side gutter `clamp(20px, 4vw, 56px)` (never below 20px, and it clears phone safe areas).
- 12-column grid. Rooms: copy spans 5 columns, the stage spans 6, one empty column between. Alternate rooms flip sides.
- Section padding `clamp(96px, 14vh, 168px)`.
- Every section opens with a head row: label left, label or title right, a hairline underneath.

## Shape and depth

- Radii: 10px small, 18px cards, 28px panels, 999px pills and apertures.
- No card shadows. Depth comes from the products' own drop shadow and the light behind them.

## Motion

- One easing: `cubic-bezier(.2,.8,.2,1)`. Apertures breathe very slowly (12s). Products float gently (9s).
- Feedback is quiet: a white ring on controller presses, a single floating letter on key presses, a product image that flies to the bag.
- `prefers-reduced-motion`: no breathing, floating or flying; the earbuds room shows its final state.

## Components

- **Buttons**: primary (ink pill), line (hairline pill), link (text with a hairline underline and an arrow).
- **Spec table**: label and value rows separated by hairlines. Price shows "To be announced" until real prices exist.
- **Product card**: neutral 4:5 panel, product centered, name and type below, a round "+" add button. Room products carry a small "Room 0X" tag with their accent dot.
- **Shop tools**: text tabs with an underline, a hairline search field and a quiet sort menu. Sticky on desktop only.
- **Bar**: transparent at the top, becomes frosted with a hairline after scrolling, hides while scrolling down.
- **Bag**: a side sheet. **Quick view**: a two-column dialog; room products show their aperture.

## Imagery

- Product photos: realistic, transparent cutouts, original WAKU designs. Generated with ElevenLabs (Seedream 5.5, Nano Banana Pro) and Magnific (Nano Banana 2.1).
- All product imagery sits on neutral panels; the only color behind a product is its room's aperture.
