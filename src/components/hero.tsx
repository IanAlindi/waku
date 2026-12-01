"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";
import type { Tone } from "@/lib/catalog";
import { prefersReduced } from "@/lib/fx";
import { useStore } from "./store";
import { Aperture, Dot, TextLink, btnClass } from "./ui";

const HEADLINE = "Instruments for play.";
const ROOMS: { href: string; num: string; name: string; kind: string; tone: Tone }[] = [
  { href: "#sora", num: "01", name: "Sora", kind: "Headphones", tone: "sky" },
  { href: "#akane", num: "02", name: "Akane", kind: "Keyboard", tone: "coral" },
  { href: "#umi", num: "03", name: "Umi", kind: "Mouse", tone: "lagoon" },
  { href: "#momo", num: "04", name: "Momo", kind: "Controller", tone: "bloom" },
  { href: "#yuzu", num: "05", name: "Yuzu", kind: "Earbuds", tone: "butter" },
];

export function Hero() {
  const { partyKey } = useStore();
  const sectionRef = useRef<HTMLElement>(null);
  const greetRef = useRef<HTMLParagraphElement>(null);
  const lettersRef = useRef<HTMLSpanElement>(null);

  // Greeting by the visitor's local time (client only)
  useEffect(() => {
    const h = new Date().getHours();
    const g =
      h >= 5 && h < 12
        ? "Good morning. The gallery is open."
        : h >= 12 && h < 17
          ? "Good afternoon. The gallery is open."
          : h >= 17 && h < 22
            ? "Good evening. The gallery is open."
            : "Still up? The gallery never closes.";
    if (greetRef.current) greetRef.current.textContent = g;
  }, []);

  // Letters near the cursor gain weight
  useEffect(() => {
    const sec = sectionRef.current;
    const host = lettersRef.current;
    if (!sec || !host || prefersReduced()) return;
    const letters = Array.from(host.querySelectorAll<HTMLSpanElement>("[data-ch]"));
    const weights = letters.map(() => 500);
    let px = -9999;
    let py = -9999;
    let active = false;
    let raf = 0;
    const frame = () => {
      raf = 0;
      let moving = false;
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py);
        const target = active ? 500 + 200 * Math.exp(-(d * d) / (2 * 90 * 90)) : 500;
        weights[i] += (target - weights[i]) * 0.22;
        if (Math.abs(weights[i] - target) > 1.5) moving = true;
        l.style.fontWeight = String(Math.round(weights[i]));
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      active = true;
      kick();
    };
    const leave = () => {
      active = false;
      kick();
    };
    sec.addEventListener("pointermove", move, { passive: true });
    sec.addEventListener("pointerleave", leave);
    return () => {
      sec.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const words = HEADLINE.split(" ");

  return (
    <section
      ref={sectionRef}
      data-room="arrival"
      aria-labelledby="hero-title"
      className="overflow-x-clip pb-[clamp(24px,4vh,48px)] pt-24 md:pt-[calc(64px+clamp(40px,9vh,112px))]"
    >
      <div className="shell">
        <div className="grid grid-cols-12 items-center gap-x-[clamp(16px,2vw,32px)] gap-y-8">
          <div className="col-span-12 md:col-span-6">
            <p ref={greetRef} className="eyebrow">
              Hello. The gallery is open.
            </p>
            <h1
              id="hero-title"
              aria-label={HEADLINE}
              className="mb-7 mt-[22px] text-[clamp(48px,7vw,112px)] font-medium leading-[.94] tracking-[-0.055em]"
            >
              <span ref={lettersRef} aria-hidden="true">
                {words.map((word, wi) => (
                  <Fragment key={word}>
                    <span className="inline-block whitespace-nowrap">
                      {[...word].map((ch, i) => (
                        <span key={i} data-ch className="inline-block">
                          {ch}
                        </span>
                      ))}
                    </span>
                    {wi < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            </h1>
            <p className="lede">
              Headphones, keyboards, mice and controllers in aluminum, knit and glass. Five of them have a room of their own.
              Step inside and try them.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#shop" className={btnClass("primary")}>
                Shop the collection
              </a>
              <TextLink href="#sora">Begin the tour</TextLink>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="relative isolate mx-auto aspect-square w-full max-w-[440px] md:ml-auto md:mr-0 md:max-w-[600px]">
              <Aperture
                key={partyKey}
                tone="sky"
                size="78%"
                style={partyKey ? { animation: "party 2.4s steps(1, end), breathe 12s ease-in-out infinite" } : undefined}
              />
              <Image
                src="/assets/sora.webp"
                alt="Sora headphones in pearl white with sky-blue knit cushions"
                width={1235}
                height={1500}
                preload
                sizes="(min-width: 900px) 45vw, 80vw"
                className="product-shadow absolute inset-[13%] h-[74%] w-[74%] animate-float object-contain"
              />
            </div>
          </div>
        </div>
        <nav
          aria-label="The five rooms"
          className="no-scrollbar bleed-r mt-[clamp(40px,8vh,96px)] grid auto-cols-[minmax(140px,1fr)] grid-flow-col overflow-x-auto border-t border-line md:mr-0 md:grid-flow-row md:grid-cols-5 md:overflow-visible md:pr-0"
        >
          {ROOMS.map((r, i) => (
            <a
              key={r.href}
              href={r.href}
              aria-label={`Room ${r.num}: ${r.name}, ${r.kind.toLowerCase()}`}
              className={`flex flex-col gap-1 pb-1.5 pr-4 pt-[18px] text-sm text-ink-2 transition-colors hover:text-ink ${i ? "border-l border-line pl-4" : ""}`}
            >
              <span className="font-mono text-[11.5px] tracking-[.12em]">{r.num}</span>
              <b className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
                <Dot tone={r.tone} />
                {r.name}
              </b>
              {r.kind}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
