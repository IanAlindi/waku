"""Build index.html from page.html.

page.html holds the whole site (styles, markup and script) without the
<html>/<head>/<body> wrapper, so the same file can also be published as a
Claude artifact. This script wraps it into a complete, standalone page.

Usage:  python build.py
"""
from pathlib import Path
import os

here = Path(__file__).parent
page = (here / "page.html").read_text(encoding="utf-8")

# Everything before the light canvas (title, meta, font links, <style>) belongs in <head>.
split_at = page.index('<canvas id="light"')
head_part, body_part = page[:split_at], page[split_at:]
head_part = "\n".join(
    line for line in head_part.splitlines() if 'name="claude:' not in line
)

site_url = os.environ.get("SITE_URL", "").rstrip("/")
og_image = f"{site_url}/assets/og.jpg" if site_url else "assets/og.jpg"

shell = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#EEF0F7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#090B1A" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:title" content="WAKU · Gear that makes you grin">
<meta property="og:description" content="Headphones, keyboards, mice and controllers. Walk through five rooms of light and play with them.">
<meta property="og:image" content="{og_image}">
<meta name="twitter:card" content="summary_large_image">
<style>
:root{{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}
body{{margin:0;font:14px system-ui,sans-serif}}
img{{max-width:100%}}
[hidden]{{display:none!important}}
</style>
{head_part.strip()}
</head>
<body>
{body_part.strip()}
</body>
</html>
"""
(here / "index.html").write_text(shell, encoding="utf-8")
print(f"wrote index.html ({len(shell) // 1024} KB), og:image = {og_image}")
