# WAKU — Design System

> **わくわく (waku-waku)**: the fizzy feeling right before something good happens.
> The site is a **gallery of light rooms**. Each product lives in its own room of colored light, like a light installation. Scrolling is walking from one room to the next.

Direction is based on looking at Teenage Engineering (product as a lit sculpture, tiny technical labels), Nothing (warm off-white, serif + mono pairing) and Playdate (one bold color per idea, humor). It was **not** taken from the UXKIN library (not connected). Nothing is copied from those sites.

## Principles (each one comes from research)

| Principle | Why | How it shows up |
|---|---|---|
| **Small surprises** | Dopamine neurons fire on *better-than-expected* events, not on rewards you can predict (Schultz). | Every room hides one interaction you don't expect. Rewards (add to bag, key presses) vary a little each time. |
| **Curves, not corners** | People prefer curved contours; sharp angles trigger more amygdala (threat) activity (Bar & Neta 2006/2007). | Squircle corners, pill buttons, round product shapes, soft blobs. No sharp-angled decoration. |
| **Calm complexity** | Natural fractal patterns of mid complexity (D ≈ 1.3–1.5) are preferred and reduce stress (Taylor). | The background light is slow fractal noise (like clouds or water), never busy patterns. |
| **Liked colors** | Color preference follows what we associate with the color: clear skies and water are loved, browns and olives disliked (Palmer & Schloss). | Saturated sky blue, lagoon cyan, coral, peach-pink, light lemon. No brown, olive, or dark mustard. |
| **One idea per screen** | Too much at once is overwhelming. | Each room has one product, one sentence, one interaction. |
| **End on a high** | People remember the peak and the end of an experience. | The peak is the spatial-audio room; the ending is a calm night room with "Stay a while". |

## Color

Built so the page tints itself. `--field` changes as you scroll between rooms.

> Final build note: the first draft used a warm cream base with a serif display. That combination is one of the most common AI-generated looks, so the build moved to a cool gallery light, a navy ink and a rounded geometric display face. The tables below are the final values used in `site/page.html`.

### Neutrals (text, surfaces, borders)

| Token | Light | Dark (after hours) | Role |
|---|---|---|---|
| `--air` | `#EEF0F7` | `#090B1A` | Page background under the light field |
| `--paper` / `--paper-2` | `#FFFFFF` / `#F5F6FB` | `#12152B` / `#171B34` | Cards, drawers, product panels |
| `--ink` | `#101330` | `#EEF0FF` | Main text, primary buttons |
| `--ink-2` | `#4A4F72` | `#A3A8CC` | Secondary text |
| `--line` | `rgb(16 19 48 / .12)` | `rgb(238 240 255 / .13)` | Borders, dividers |

### Actions

| Token | Value | Role |
|---|---|---|
| `--primary` | `--ink` | Buttons and links. Text on it is `--air`. |
| `--spark` | `#2F5BFF` (dark `#7C9BFF`) | The one accent: bag count. Never body text. |
| Focus | 2px `--ink` outline, 3px offset | Keyboard focus on every control. |
| `--ok` | `#0F7A55` (dark `#4ADE9B`) | Added / sent |
| `--err` | `#C8213A` (dark `#FF7A8E`) | Form errors |

The light field palettes (`--l-sky`, `--l-coral` …) live in the CSS. Dark-mode palettes are saturated on purpose, so warm rooms glow instead of turning brown.

### Room fields (decorative only — never for text or actions)

| Room | Product | Soft | Deep | Feeling |
|---|---|---|---|---|
| Arrival | — | follows the visitor's time of day | | Welcome |
| Sky | Sora headphones | `#BFE0FF` | `#3D7BFF` | Calm, space, awe |
| Coral | Akane keyboard | `#FFC2A6` | `#FF5A36` | Energy, play |
| Lagoon | Umi mouse | `#B4F5EA` | `#12C9B5` | Clean, glide |
| Bloom | Momo controller | `#FFC9E6` | `#FF4FA3` | Sweet, fun |
| Butter | Yuzu earbuds | `#FFF3B0` | `#FFD84D` | Sunny, light |
| Night | Ending | `#2A1F5C` | `#0F0D17` + peach horizon `#FFB38A` | Calm, rest |

Text on fields is always `--ink` (or `--milk` in the Night room).

## Typography

| Role | Family | Size (fluid) | Line height | Weight / axes |
|---|---|---|---|---|
| Hero | Unbounded | `clamp(46px, 8.4vw, 132px)` | 0.95 | 300, swells to ~860 near the cursor |
| Room name | Unbounded | `clamp(56px, 10vw, 148px)` | 0.9 | 300, -0.05em |
| H2 | Unbounded | `clamp(26px, 3vw, 40px)` to `clamp(40px, 6.6vw, 104px)` | 0.95–1 | 300–400 |
| Product name | Unbounded | 17–22px | 1.2 | 500 |
| Body L | Geist | 17–20px | 1.5 | 400 |
| Body | Geist | 17px | 1.55 | 400 |
| Small | Geist | 14px | 1.45 | 400 |
| Label | Geist Mono | 12px | 1.3 | 500, uppercase, +0.08em |

Unbounded is round and wide, which matches the curves principle, and its variable weight lets the hero headline "breathe" toward the cursor. Lines stay 60–70 characters.

## Spacing

4px base: `4 8 12 16 24 32 48 64 96 128 192`. Content width 1240px max, side padding `clamp(20px, 5vw, 64px)`. Each product room is at least `100svh`.

## Shape and depth

- Radius: `12px` (inputs, chips), `24px` (cards), `40px` (panels), `999px` (pills). Uses `corner-shape: squircle` where the browser supports it.
- Shadow 1 (rest): `0 1px 2px rgb(23 21 31 / .06), 0 8px 24px -8px rgb(23 21 31 / .12)`.
- Shadow 2 (lifted): a soft glow tinted with the room's deep color, never gray.

## Motion

- Easing: one spring `--spring` made with `linear()`, plus `--ease-out: cubic-bezier(.2,.8,.2,1)`.
- Durations: 160ms (press), 320ms (UI), 700ms (reveal), 1200ms (room light change).
- Scroll animations use native CSS scroll-driven animations, with a small script fallback.
- `prefers-reduced-motion`: no parallax, no shader drift, fades only.

## Components

- **Buttons**: primary (ink pill, milk text), secondary (ink outline pill), quiet (text with underline on hover). States: hover lifts 1px, press scales to .97, focus ring, disabled at 40% opacity.
- **Links**: ink, underline offset 4px, underline thickens on hover.
- **Inputs**: 52px tall pill, paper fill, 1px line border, ink focus ring.
- **Product card**: paper, 24px radius, image on its room color, name, short line, price chip, color swatches.
- **Navigation**: a floating pill at the top on desktop, at the bottom (thumb reach) on phones. Hides while scrolling down, comes back on scroll up. Holds logo, rooms, sound toggle, bag.
- **Bag**: side drawer (`<dialog>`), closes on Esc or outside click.
- **Footer**: in the Night room. Newsletter, links, "Stay a while".

## Imagery and icons

- **Product photos**: generated. One consistent style: each product as a sculpture on a simple plinth inside a room of its own colored light, soft studio light, real materials (matte soft-touch polymer, anodized aluminum, frosted translucent parts). The image background matches the room color so the photo melts into the page.
- **Icons**: one hand-drawn inline SVG set, 1.5px stroke, round caps and joins. No emoji.
- **Sound**: all sounds are made in the browser (Web Audio). Off until the visitor turns it on.
