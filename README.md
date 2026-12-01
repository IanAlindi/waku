# WAKU

A storefront for WAKU, a maker of headphones, keyboards, mice and controllers.
The site is a quiet gallery: five featured products each get a room with one solid
circle of color and one thing to play with, followed by a 25-product shop.

**わくわく (waku-waku)** is the feeling right before something good happens.

Designed by Ian Fedrick Alindi.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack, Cache Components). The home page is fully static.
- **Tailwind CSS 4**. Design tokens live in `src/app/globals.css` under `@theme`.
- **React 19** client components for the interactive rooms.
- `next/font` for Geist and Geist Mono, `next/image` for product photos, and the Metadata API for share tags.
- All sound is generated in the browser with the Web Audio API. Nothing plays until the visitor turns it on.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## What's on the page

- **Arrival**: a headline whose letters gain weight toward the cursor, and an index of the five rooms.
- **Sora (headphones)**: drag a light around a head; the sound follows it in 3D (HRTF panning).
- **Akane (keyboard)**: type on a real or on-screen keyboard with three synthesized switch sounds.
- **Umi (mouse)**: the mouse glides after the cursor and leaves ripples; a meter shows the distance.
- **Momo (controller)**: buttons play notes; a connected gamepad is detected.
- **Yuzu (earbuds)**: the case opens as you scroll.
- **Shop**: search, category tabs, sorting, quick view and a bag saved in the browser.
- **Stay a while**: a dark room with a clock, one solid circle that slowly breathes and changes color, and generated music.

## Project structure

| Path | What it is |
|---|---|
| `src/app/layout.tsx` | Fonts, metadata (share tags, author), viewport |
| `src/app/page.tsx` | The page, composed from sections |
| `src/app/globals.css` | Tailwind import, `@theme` tokens, custom utilities, keyframes |
| `src/app/icon.svg` | Favicon |
| `src/components/` | Top bar, hero, categories, room layout, shop, night section, dialogs |
| `src/components/rooms/` | The five interactive rooms |
| `src/lib/catalog.ts` | All 25 products and the five categories |
| `src/lib/sound.ts` | The Web Audio sound engine and ambient music |
| `src/lib/fx.ts` | Small effects: rings, sparkles, fly-to-bag |
| `public/assets/` | Product photos (transparent WebP), desk photo, social card |
| `scripts/og/` | Source and renderer for the social card |
| `DESIGN.md` | Design system and the research behind it |

## Not set yet

- **Prices and specs** show "Price TBA" / "To be announced". Checkout is disabled.
- **Newsletter** validates the address but does not send it anywhere.
- **Help pages** (shipping, returns, warranty) do not exist yet.

## Deploy

The repository is connected to Vercel (project `waku`). Every push to `main` deploys to
production at https://waku-ten.vercel.app, and every other branch gets a preview URL.

## Social card

`public/assets/og-card.jpg` (1200 × 630) is the preview shown when the link is shared.
It is rendered from `scripts/og/og-template.html` so it matches the site:

```sh
node scripts/og/og.mjs
python -c "from PIL import Image; Image.open('public/assets/og.png').convert('RGB').resize((1200,630), Image.LANCZOS).save('public/assets/og-card.jpg', quality=90)"
```

## Image credits

Product photos and the desk scene were generated with ElevenLabs (Seedream 5.5,
Nano Banana Pro) and Magnific (Nano Banana 2.1). The products are original WAKU
designs; they do not depict real brands.
