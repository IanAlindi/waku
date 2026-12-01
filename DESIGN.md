# WAKU — Design System (v3, "Quiet gallery, solid color")

> **わくわく (waku-waku)**: the feeling right before something good happens.
> The site is a **quiet gallery**. The walls are neutral. Each product stands in front of **one solid circle of color**, like a single lit work on a gallery wall. Color is rare, so it means something.

- v1 was colorful everywhere (a moving color background, glass panels, confetti).
- v2 moved to neutral surfaces with soft glowing circles.
- **v3 (this version)** removes every gradient: flat neutral surfaces, crisp solid color circles, no glow, no frosted glass, no film grain. It is light only, so it looks the same whatever the visitor's phone or computer is set to.

## Principles

| Principle | Why | How it shows up |
|---|---|---|
| **Solid color only** | Flat, exact color reads as confident and premium. | No gradients, glows, blurs or grain. Every surface is one solid color. |
| **Neutral first, color as a signal** | Bright color feels precious when it is rare. | Porcelain surfaces everywhere. Each room shows its color once: the circle behind the product, plus a small dot in the nav. |
| **Harmonious accents** | Colors with matched lightness and chroma feel like one family. | Five accents in OKLCH with similar chroma. |
| **Organized** | A visible system feels expensive. | 12-column grid, numbered section heads ("01 — Sky room"), hairline rules, spec tables, the same layout in every room. |
| **Negative space** | Luxury is room to breathe. | Section padding 96–168px; one idea per screen. |
| **Small surprises** | Dopamine responds to better-than-expected moments (Schultz). | Hidden: type "waku", tap the logo 5 times, keycap rain. Visible: products fly into the bag. |
| **Curves** | Curved shapes are preferred over sharp ones (Bar & Neta). | Circles, pill buttons, rounded panels. |
| **Liked colors** | Clear blues and clean cyans are widely liked; browns and olives are not (Palmer & Schloss). | No brown, olive or muddy tones. |

## Color

### Neutrals

| Token | Value | Role |
|---|---|---|
| `--bg` | `#F3F3F1` | Page, top bar, shop tools |
| `--surface` | `#FFFFFF` | Dialogs, the keyboard "Try it" panel |
| `--panel` / `--panel-2` | `#EAEAE7` / `#E2E2DF` | Product panels, cards (hover) |
| `--ink` | `#0E0F11` | Text, primary buttons |
| `--ink-2` | `#5C5F66` | Secondary text, labels |
| `--line` / `--line-2` | `rgb(14 15 17 / .1)` / `.2` | Hairlines, outlines |
| `--night-bg` | `#0B0B10` | The "After hours" section and "Stay a while" |

### Accents (one per room, never for text)

| Token | Value | Room |
|---|---|---|
| `--sky` | `oklch(.72 .13 250)` | 01 Sora, headphones |
| `--coral` | `oklch(.71 .15 38)` | 02 Akane, keyboard |
| `--lagoon` | `oklch(.80 .10 182)` | 03 Umi, mouse |
| `--bloom` | `oklch(.77 .12 355)` | 04 Momo, controller |
| `--butter` | `oklch(.84 .14 88)` | 05 Yuzu, earbuds (deeper than the lemon case so it stands out) |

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

- Content width 1320px. Side gutter `clamp(20px, 4vw, 56px)`, never below 20px, and it clears phone safe areas.
- 12-column grid. Rooms: copy spans 5 columns, the stage spans 6, one empty column between. Alternate rooms flip sides.
- Section padding `clamp(96px, 14vh, 168px)`.
- Every section opens with a head row: label left, label or title right, a hairline underneath.

## Shape and depth

- Radii: 10px small, 18px cards, 28px panels, 999px pills and circles.
- No card shadows. The only shadows are the products' own contact shadows.

## Motion

- One easing: `cubic-bezier(.2,.8,.2,1)`. Circles breathe very slowly (12s, 2% scale). Products float gently (9s).
- Feedback is quiet: a white ring on controller presses, one floating letter per key press, a product image that flies to the bag.
- `prefers-reduced-motion`: no breathing, floating or flying; the earbuds room shows its final state.

## Components

- **Buttons**: primary (solid ink pill), line (hairline pill), link (text with a hairline underline and an arrow).
- **Spec table**: label and value rows divided by hairlines. Price shows "To be announced" until real prices exist.
- **Product card**: solid neutral 4:5 panel, product centered, name and type below, a round "+" add button. Room products carry a "Room 0X" tag with their color dot.
- **Shop tools**: text tabs with an underline, a hairline search field and a quiet sort menu. Sticky on desktop only.
- **Top bar**: transparent at the top of the page, solid `--bg` with a hairline once you scroll; hides while scrolling down.
- **After hours**: the desk photo shown clean, with the heading and text on the solid dark band below it.
- **Bag**: side sheet. **Quick view**: two columns; room products show their circle.

## Imagery

- Product photos: realistic, transparent cutouts, original WAKU designs. Generated with ElevenLabs (Seedream 5.5, Nano Banana Pro) and Magnific (Nano Banana 2.1).
- Products always sit on solid neutral panels; the only color behind a product is its room's circle.

## Implementation (Next.js + Tailwind CSS)

- **Tokens** live in `src/app/globals.css` under Tailwind's `@theme`: colors (`bg-bg`, `bg-panel`, `text-ink`, `text-ink-2`, `bg-sky` …), breakpoints (`sm` 640px, `md` 900px, `lg` 1200px), radii (`rounded-card`, `rounded-panel`), the easing (`ease-gallery`) and animations (`animate-breathe`, `animate-float` …).
- **Custom utilities** (`@utility`): `shell` (page width and gutters), `eyebrow` (mono label), `lede`, `tba`, `py-sec` (section padding), `product-shadow`, `no-scrollbar`, `bleed-r`.
- **Components**: `Aperture` (the solid circle), `SectionHead`, `Specs`, `TextLink` and `btnClass()` in `src/components/ui.tsx`; `RoomShell` lays out every product room the same way.
