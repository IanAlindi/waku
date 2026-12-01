"use client";

import { useEffect, useRef, useState } from "react";
import type { Tone } from "@/lib/catalog";
import { prefersReduced, sparkle } from "@/lib/fx";
import { sound } from "@/lib/sound";
import { useStore } from "./store";
import { Dot, IconBag, IconSound } from "./ui";

const LINKS: { href: string; room: string; label: string; tone?: Tone }[] = [
  { href: "#sora", room: "sky", label: "Sora", tone: "sky" },
  { href: "#akane", room: "coral", label: "Akane", tone: "coral" },
  { href: "#umi", room: "lagoon", label: "Umi", tone: "lagoon" },
  { href: "#momo", room: "bloom", label: "Momo", tone: "bloom" },
  { href: "#yuzu", room: "butter", label: "Yuzu", tone: "butter" },
  { href: "#shop", room: "mist", label: "Shop" },
];

const iconBtn = "relative inline-grid size-11 place-items-center rounded-full transition-colors hover:bg-line";

export function TopBar() {
  const { soundOn, setSoundOn, bagCount, bumpKey, setBagOpen, room, setRoom, party, toast } = useStore();
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const taps = useRef<number[]>([]);

  // Solid after scrolling; hide while scrolling down
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - lastY;
      setSolid(y > 8);
      if (Math.abs(d) < 6) return;
      setAway(d > 0 && y > 320 && !navRef.current?.contains(document.activeElement));
      lastY = y;
    };
    const show = () => setAway(false);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("waku:showbar", show);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("waku:showbar", show);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("bar-away", away);
  }, [away]);

  // Which room is in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const r = (en.target as HTMLElement).dataset.room;
          if (en.isIntersecting && r) setRoom(r);
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    document.querySelectorAll("main section[data-room]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setRoom]);

  const onLogo = (e: React.MouseEvent<HTMLButtonElement>) => {
    const t = performance.now();
    taps.current = taps.current.filter((x) => t - x < 2200);
    taps.current.push(t);
    if (taps.current.length >= 5) {
      taps.current = [];
      party();
      sound.sparkle();
      const r = e.currentTarget.getBoundingClientRect();
      sparkle(r.left + r.width / 2, r.top + r.height / 2, 24, 200);
      toast("わくわく. You found the secret.");
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
    }
  };

  return (
    <header
      id="nav"
      ref={navRef}
      data-ambient-hide
      onFocus={() => setAway(false)}
      className={`fixed inset-x-0 top-0 z-[60] border-b pt-[env(safe-area-inset-top,0px)] transition-[translate,background-color,border-color] duration-500 ease-gallery ${
        solid ? "border-line bg-bg" : "border-transparent"
      } ${away ? "-translate-y-full" : ""}`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <button id="logo" type="button" onClick={onLogo} aria-label="WAKU, back to top" className="py-3 text-sm font-semibold uppercase tracking-[.34em]">
          Waku
        </button>
        <nav aria-label="Rooms" className="hidden md:block">
          <ul className="flex gap-[clamp(18px,2.2vw,32px)]">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={room === l.room ? "true" : undefined}
                  className="group inline-flex h-11 items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink aria-[current=true]:text-ink"
                >
                  <Dot
                    tone={l.tone}
                    color={l.tone ? undefined : "var(--color-ink)"}
                    className="scale-[.4] opacity-0 transition-[opacity,scale] duration-300 ease-gallery group-hover:scale-100 group-hover:opacity-100 group-aria-[current=true]:scale-100 group-aria-[current=true]:opacity-100"
                  />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="-mr-2.5 flex items-center gap-0.5">
          <button
            type="button"
            className={iconBtn}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Sound on. Turn off" : "Sound off. Turn on"}
            onClick={() => setSoundOn(!soundOn)}
          >
            <IconSound on={soundOn} className="size-5" />
          </button>
          <button
            id="open-bag"
            type="button"
            className={iconBtn}
            aria-label={`Bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}
            onClick={() => setBagOpen(true)}
          >
            <IconBag className="size-5" />
            <span
              id="bag-count"
              key={bumpKey}
              hidden={bagCount === 0}
              className="absolute right-1 top-1.5 h-4 min-w-4 animate-bump rounded-lg bg-ink px-1 text-center font-mono text-[10px] font-semibold leading-4 text-bg"
            >
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
