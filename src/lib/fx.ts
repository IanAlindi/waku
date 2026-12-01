// Small, quiet visual effects. All run in event handlers or effects, never during render.
import { rand, pick } from "./sound";

const RM = "(prefers-reduced-motion: reduce)";
export const prefersReduced = () => typeof window !== "undefined" && window.matchMedia(RM).matches;

export const vibe = (ms: number) => {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* not supported */
  }
};

/** Fine four-point stars in the five room colors. Used only for hidden surprises. */
export function sparkle(x: number, y: number, count = 16, spread = 150) {
  if (prefersReduced()) return;
  const fx = document.getElementById("fx");
  if (!fx) return;
  const cs = getComputedStyle(document.documentElement);
  const colors = ["--color-sky", "--color-coral", "--color-lagoon", "--color-bloom", "--color-butter"].map((c) =>
    cs.getPropertyValue(c).trim(),
  );
  for (let i = 0; i < count; i++) {
    const el = document.createElement("i");
    const size = rand(7, 13);
    el.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;background:${pick(colors)};clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)`;
    fx.append(el);
    const ang = rand(0, Math.PI * 2);
    const dist = rand(50, spread);
    const dx = Math.cos(ang) * dist;
    const dy = Math.sin(ang) * dist;
    el.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 1 },
        { transform: `translate(${x + dx}px,${y + dy}px) scale(1) rotate(90deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${x + dx * 1.1}px,${y + dy + 40}px) scale(.4) rotate(180deg)`, opacity: 0 },
      ],
      { duration: rand(800, 1200), easing: "cubic-bezier(.2,.7,.3,1)" },
    ).onfinish = () => el.remove();
  }
}

/** A single white ring that expands and fades. */
export function ring(x: number, y: number, size = 40) {
  if (prefersReduced()) return;
  const el = document.createElement("div");
  el.className = "pointer-events-none fixed z-[90] rounded-full border-[1.5px] border-white";
  el.style.cssText = `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px`;
  document.body.append(el);
  el.animate([{ transform: "scale(.5)", opacity: 0.9 }, { transform: "scale(2.4)", opacity: 0 }], {
    duration: 700,
    easing: "cubic-bezier(.2,.7,.3,1)",
  }).onfinish = () => el.remove();
}

/** Fly a copy of a product image into the bag button. Resolves when it lands. */
export function flyToBag(img: HTMLImageElement | null): Promise<void> {
  const target = document.getElementById("open-bag");
  if (!img || !target || prefersReduced() || !img.getBoundingClientRect().width) return Promise.resolve();
  window.dispatchEvent(new Event("waku:showbar"));
  const r = img.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const nav = document.getElementById("nav");
  const offset = nav ? Math.max(0, -nav.getBoundingClientRect().top) : 0;
  const c = document.createElement("img");
  c.src = img.currentSrc || img.src;
  c.alt = "";
  c.className = "product-shadow pointer-events-none fixed z-[95] object-contain";
  Object.assign(c.style, {
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    padding: getComputedStyle(img).padding,
  });
  document.body.append(c);
  const dx = t.left + t.width / 2 - (r.left + r.width / 2);
  const dy = t.top + offset + t.height / 2 - (r.top + r.height / 2);
  const a = c.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px,${dy * 0.45 - 50}px) scale(.42)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px,${dy}px) scale(.06)`, opacity: 0.3 },
    ],
    { duration: 820, easing: "cubic-bezier(.5,0,.25,1)" },
  );
  return a.finished.then(
    () => c.remove(),
    () => c.remove(),
  );
}
