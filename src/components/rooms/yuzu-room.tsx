"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { sound } from "@/lib/sound";
import { AddButton, DetailsButton } from "../actions";
import { Aperture, SectionHead } from "../ui";

const STEPS = ["Closed, it is a smooth little pebble.", "Open the lid.", "The buds come up to say hello."];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** 05 Yuzu: the case opens and the buds rise as you scroll. */
export function YuzuRoom() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const closedRef = useRef<HTMLImageElement>(null);
  const openRef = useRef<HTMLImageElement>(null);
  const budsRef = useRef<HTMLImageElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    const closed = closedRef.current;
    const open = openRef.current;
    const buds = budsRef.current;
    const steps = stepsRef.current ? Array.from(stepsRef.current.children) as HTMLElement[] : [];
    if (!track || !closed || !open || !buds) return;
    let popped = false;
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = track.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1);
      const o = smooth(0.3, 0.44, p);
      closed.style.opacity = String(1 - o);
      open.style.opacity = String(o);
      const s = 0.92 + 0.08 * smooth(0, 0.3, p);
      const rot = (1 - smooth(0, 0.4, p)) * -6;
      closed.style.transform = open.style.transform = `scale(${s}) rotate(${rot}deg)`;
      const b = smooth(0.48, 0.86, p);
      buds.style.opacity = String(smooth(0.46, 0.56, p));
      buds.style.transform = `translateY(${lerp(60, -16, b)}%) scale(${lerp(0.55, 1, b)}) rotate(${lerp(5, -2, b)}deg)`;
      const idx = p < 0.3 ? 0 : p < 0.5 ? 1 : 2;
      steps.forEach((li, i) => (li.dataset.on = String(i === idx)));
      if (p > 0.42 && !popped) {
        popped = true;
        sound.pop();
      }
      if (p < 0.3) popped = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [reduced]);

  const img = "product-shadow absolute left-1/2 h-auto -translate-x-1/2";

  return (
    <section id="yuzu" data-room="butter" data-product-host aria-labelledby="yuzu-title" className="room relative">
      <div id="yuzu-track" ref={trackRef} className={reduced ? "relative" : "relative h-[260vh]"}>
        <div className={reduced ? "py-sec" : "sticky top-0 flex h-svh items-center pt-16"}>
          <div className="shell">
            <SectionHead left={<span className="eyebrow">05 — Butter room</span>} right={<span className="eyebrow">True wireless earbuds</span>} />
            <div className="grid grid-cols-12 items-center gap-x-[clamp(16px,2vw,32px)] gap-y-4 md:gap-y-12">
              <div className="room-copy col-span-12 flex min-w-0 flex-col gap-3.5 md:col-span-5 md:gap-6">
                <h2
                  id="yuzu-title"
                  className="-ml-[.045em] text-[clamp(52px,14vw,88px)] font-medium leading-[.86] tracking-[-0.06em] md:text-[clamp(64px,9vw,136px)]"
                >
                  Yuzu
                </h2>
                <p className="lede hidden md:block">A lemon-yellow pebble that fits in a coin pocket. Keep scrolling to open it.</p>
                <ol ref={stepsRef} id="yuzu-steps" className="border-t border-line">
                  {STEPS.map((s, i) => (
                    <li
                      key={s}
                      data-on={reduced || i === 0 ? "true" : "false"}
                      className="grid grid-cols-[2.2em_1fr] border-b border-line py-2 text-sm text-ink-2 transition-colors duration-400 data-[on=true]:text-ink md:py-3 md:text-[15px]"
                    >
                      <b className="pt-0.5 font-mono text-[11.5px] font-medium tracking-[.1em]">0{i + 1}</b>
                      {s}
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <AddButton id="yuzu" />
                  <span className="hidden md:inline-flex">
                    <DetailsButton id="yuzu" />
                  </span>
                </div>
              </div>
              <div className="room-stage col-span-12 min-w-0 md:col-span-6 md:col-start-7">
                <div
                  id="case-stage"
                  className="relative isolate mx-auto aspect-square w-full max-w-[min(320px,38svh)] overflow-hidden rounded-panel bg-panel md:ml-auto md:mr-0 md:max-w-[560px]"
                >
                  <Aperture tone="butter" size="74%" />
                  <Image
                    ref={closedRef}
                    src="/assets/yuzu-closed.webp"
                    alt=""
                    width={611}
                    height={417}
                    sizes="(min-width: 900px) 300px, 56vw"
                    className={`${img} bottom-[18%] w-[56%]`}
                    style={{ opacity: reduced ? 0 : 1 }}
                  />
                  <Image
                    ref={openRef}
                    data-product-img
                    src="/assets/yuzu-open.webp"
                    alt="Yuzu charging case, open"
                    width={618}
                    height={588}
                    sizes="(min-width: 900px) 300px, 56vw"
                    className={`${img} bottom-[18%] w-[56%]`}
                    style={{ opacity: reduced ? 1 : 0 }}
                  />
                  <Image
                    ref={budsRef}
                    src="/assets/yuzu-buds.webp"
                    alt="Two Yuzu earbuds, pearl white with lemon-yellow caps"
                    width={662}
                    height={355}
                    sizes="(min-width: 900px) 280px, 52vw"
                    className={`${img} bottom-[46%] w-[52%]`}
                    style={reduced ? { opacity: 1, transform: "translateY(-30%)" } : { opacity: 0 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
