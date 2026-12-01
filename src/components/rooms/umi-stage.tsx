"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReduced, vibe } from "@/lib/fx";
import { rand, sound } from "@/lib/sound";
import { Aperture } from "../ui";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** 03 Umi: the mouse glides after the cursor with a little weight and leaves ripples. */
export function UmiStage() {
  const padRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const meterRef = useRef<HTMLOutputElement>(null);

  useEffect(() => {
    const pad = padRef.current;
    const m = mouseRef.current;
    const cv = canvasRef.current;
    const meter = meterRef.current;
    const ctx = cv?.getContext("2d");
    if (!pad || !m || !cv || !meter || !ctx) return;

    let W = 0, H = 0, mw = 0, mh = 0, x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0, rot = 0, dist = 0;
    let running = false, dragging = false, placed = false;
    const trail: { x: number; y: number; a: number; r: number }[] = [];

    const apply = () => {
      m.style.transform = `translate(${x - mw / 2}px,${y - mh / 2}px) rotate(${rot}deg)`;
    };
    const size = () => {
      const r = pad.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mw = m.offsetWidth;
      mh = m.offsetHeight;
      if (!placed && W && mh) {
        x = tx = W / 2;
        y = ty = H / 2;
        placed = true;
        m.style.visibility = "visible";
      }
      x = clamp(x, mw / 2, W - mw / 2);
      y = clamp(y, mh / 2, H - mh / 2);
      tx = clamp(tx, mw / 2, W - mw / 2);
      ty = clamp(ty, mh / 2, H - mh / 2);
      apply();
    };
    const step = () => {
      vx = (vx + (tx - x) * 0.09) * 0.74;
      vy = (vy + (ty - y) * 0.09) * 0.74;
      const ox = x, oy = y;
      x += vx;
      y += vy;
      const d = Math.hypot(x - ox, y - oy);
      dist += d;
      rot += (clamp(vx * 1.4, -16, 16) - rot) * 0.2;
      apply();
      if (d > 0.4) trail.push({ x, y: y + mh * 0.1, a: 1, r: rand(10, 16) });
      meter.textContent = `${(dist / 3780).toFixed(2)} m glided`;
      ctx.clearRect(0, 0, W, H);
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.a -= 0.02;
        p.r += 0.55;
        if (p.a <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = "#0a6f64";
        ctx.globalAlpha = p.a * 0.45;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > 0.3 || trail.length) requestAnimationFrame(step);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        requestAnimationFrame(step);
      }
    };
    const target = (cx: number, cy: number) => {
      const r = pad.getBoundingClientRect();
      tx = clamp(cx - r.left, mw / 2, W - mw / 2);
      ty = clamp(cy - r.top, mh / 2, H - mh / 2);
      if (prefersReduced()) {
        x = tx;
        y = ty;
        apply();
      } else kick();
    };
    const ripple = (cx: number, cy: number) => {
      const r = pad.getBoundingClientRect();
      for (let i = 0; i < 3; i++) trail.push({ x: cx - r.left, y: cy - r.top, a: 1 - i * 0.2, r: 6 + i * 10 });
      sound.click();
      setTimeout(() => sound.click(), 70);
      vibe(8);
      kick();
    };

    const onPadMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || dragging) target(e.clientX, e.clientY);
    };
    const onPadDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        if (e.target === m) {
          dragging = true;
          m.setPointerCapture(e.pointerId);
        } else target(e.clientX, e.clientY);
      }
      ripple(e.clientX, e.clientY);
    };
    const onMouseMove = (e: PointerEvent) => {
      if (dragging) target(e.clientX, e.clientY);
    };
    const end = () => {
      dragging = false;
    };
    const onKey = (e: KeyboardEvent) => {
      const k = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key];
      if (!k) return;
      e.preventDefault();
      const r = pad.getBoundingClientRect();
      target(r.left + tx + k[0] * 50, r.top + ty + k[1] * 50);
    };

    pad.addEventListener("pointermove", onPadMove);
    pad.addEventListener("pointerdown", onPadDown);
    pad.addEventListener("keydown", onKey);
    m.addEventListener("pointermove", onMouseMove);
    m.addEventListener("pointerup", end);
    m.addEventListener("pointercancel", end);
    const ro = new ResizeObserver(size);
    ro.observe(pad);
    if (m.complete) size();
    else m.addEventListener("load", size, { once: true });

    return () => {
      ro.disconnect();
      pad.removeEventListener("pointermove", onPadMove);
      pad.removeEventListener("pointerdown", onPadDown);
      pad.removeEventListener("keydown", onKey);
      m.removeEventListener("pointermove", onMouseMove);
      m.removeEventListener("pointerup", end);
      m.removeEventListener("pointercancel", end);
    };
  }, []);

  return (
    <div>
      <div
        id="pad"
        ref={padRef}
        tabIndex={0}
        aria-label="Mouse mat. Use the arrow keys to move Umi."
        className="relative isolate aspect-[5/4] cursor-none touch-pan-y overflow-hidden rounded-panel bg-panel [@media(hover:none)]:cursor-auto"
      >
        <Aperture tone="lagoon" size="64%" />
        <canvas ref={canvasRef} className="absolute inset-0 size-full" />
        <Image
          ref={mouseRef}
          data-product-img
          src="/assets/umi.webp"
          alt="Umi mouse seen from above"
          width={610}
          height={1100}
          draggable={false}
          sizes="100px"
          className="product-shadow absolute left-0 top-0 h-auto w-[clamp(70px,8.5vw,100px)] cursor-grab touch-none will-change-transform"
          style={{ visibility: "hidden" }}
        />
      </div>
      <div className="mt-[18px] flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <p className="max-w-[34em] text-sm text-ink-2">Move your cursor over the mat. On a phone, drag the mouse or tap where it should go.</p>
        <output ref={meterRef} id="glide" className="tba">
          0.00 m glided
        </output>
      </div>
    </div>
  );
}
