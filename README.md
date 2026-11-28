# WAKU

A storefront for WAKU, a maker of headphones, keyboards, mice and controllers.
The site is a gallery of light rooms: five featured products each get a room with
its own color of light and one thing to play with, followed by a 25-product shop.

**わくわく (waku-waku)** is the feeling right before something good happens.

## What's in it

- **Arrival** – a quiet gallery: neutral walls, one solid circle of color behind each product, and a headline whose letters gain weight toward the cursor.
- **Sora (headphones)** – drag a light around a head; the sound follows it in 3D (Web Audio, HRTF panning).
- **Akane (keyboard)** – type on a real or on-screen keyboard with three synthesized switch sounds.
- **Umi (mouse)** – the mouse glides after the cursor and leaves ripples; a meter shows the distance.
- **Momo (controller)** – buttons play notes; a connected gamepad is detected.
- **Yuzu (earbuds)** – the case opens as you scroll.
- **Shop** – search, category filters, sorting, quick view and a bag saved in the browser.
- **Stay a while** – a dark room with a clock, one solid circle that slowly breathes and changes color, and generated music.

All sound is generated in the browser. Nothing plays until the visitor turns sound on.

## Not set yet

- **Prices and specs** are shown as "Price TBA". Checkout is disabled.
- **Newsletter** form validates the address but does not send it anywhere.
- **Help pages** (shipping, returns, warranty) do not exist yet.

## Files

| File | What it is |
|---|---|
| `page.html` | The whole site: styles, markup and script. Edit this. |
| `index.html` | Generated from `page.html` by `build.py`. Do not edit by hand. |
| `build.py` | Wraps `page.html` into a full page with head tags. |
| `assets/` | Product photos (transparent WebP), the desk photo and the social preview image. |
| `DESIGN.md` | Design system: colors, type, spacing, motion, components and the research behind them. |
| `vercel.json` | Caching and security headers for Vercel. |

## Run locally

```sh
python build.py
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

The repository is connected to Vercel (project `waku`). Every push to `main` deploys to production at https://waku-ten.vercel.app.
Set `SITE_URL` when building so the social preview image gets an absolute URL:

```sh
SITE_URL=https://waku-ten.vercel.app python build.py
```

## Image credits

Product photos and the desk scene were generated with ElevenLabs (Seedream 5.5,
Nano Banana Pro) and Magnific (Nano Banana 2.1). The products are original WAKU
designs; they do not depict real brands.
