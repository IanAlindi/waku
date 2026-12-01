"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { KINDS } from "@/lib/catalog";
import { rand, sound, startAmbientMusic } from "@/lib/sound";
import { prefersReduced } from "@/lib/fx";
import { useStore } from "./store";
import { IconArrow, btnClass, linkClass } from "./ui";

const SAY = [
  "Breathe in as the light grows. Breathe out as it fades.",
  "Nothing to buy here. Just light.",
  "Your shoulders can drop a little.",
  "Stay as long as you like.",
  "The light never repeats exactly.",
];
const DRIFT = ["sora", "akane", "umi", "momo", "yuzu-buds", "keycap"];
const footLink = "inline-block py-1 text-[15px] text-night-ink-2 transition-colors hover:text-night-ink";

export function Night() {
  const { goShop } = useStore();
  const [msg, setMsg] = useState<{ kind: "ok" | "bad" | ""; text: string }>({ kind: "", text: "" });
  const [musicOn, setMusicOn] = useState(true);
  const emailRef = useRef<HTMLInputElement>(null);
  const stayRef = useRef<HTMLButtonElement>(null);
  const ambRef = useRef<HTMLDialogElement>(null);
  const clockRef = useRef<HTMLDivElement>(null);
  const sayRef = useRef<HTMLParagraphElement>(null);
  const driftRef = useRef<HTMLDivElement>(null);
  const run = useRef<{ stopMusic?: () => void; timers: ReturnType<typeof setInterval>[] }>({ timers: [] });

  const tickClock = () => {
    const el = clockRef.current;
    if (!el) return;
    const parts = new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit" }).formatToParts(new Date());
    el.textContent = parts
      .filter((p) => p.type !== "dayPeriod")
      .map((p) => p.value)
      .join("")
      .trim();
    const per = parts.find((p) => p.type === "dayPeriod")?.value;
    if (per) {
      const s = document.createElement("small");
      s.className = "ml-[.4em] text-[.18em] font-normal uppercase tracking-[.06em]";
      s.textContent = per;
      el.append(s);
    }
  };

  const drift = () => {
    const host = driftRef.current;
    if (!host) return;
    host.replaceChildren();
    if (prefersReduced()) return;
    DRIFT.forEach((n, i) => {
      const img = document.createElement("img");
      img.src = `/assets/${n}.webp`;
      img.alt = "";
      img.className = "pointer-events-none absolute left-0 top-0 z-[1] h-auto w-[clamp(90px,13vw,170px)] opacity-70";
      host.append(img);
      img.animate(
        [
          { transform: `translate(${rand(-10, 100)}vw,${rand(-10, 100)}vh) rotate(${rand(-30, 30)}deg)`, opacity: 0 },
          { opacity: 0.7, offset: 0.2 },
          { opacity: 0.7, offset: 0.8 },
          { transform: `translate(${rand(-10, 100)}vw,${rand(-10, 100)}vh) rotate(${rand(-30, 30)}deg)`, opacity: 0 },
        ],
        { duration: rand(26000, 42000), delay: i * -6000, iterations: Infinity, easing: "ease-in-out" },
      );
    });
  };

  const stay = () => {
    const d = ambRef.current;
    if (!d) return;
    document.documentElement.classList.add("ambient-on");
    d.showModal();
    drift();
    tickClock();
    run.current.timers.push(setInterval(tickClock, 10000));
    let li = 0;
    run.current.timers.push(
      setInterval(() => {
        li = (li + 1) % SAY.length;
        if (sayRef.current) sayRef.current.textContent = SAY[li];
      }, 9000),
    );
    if (musicOn) run.current.stopMusic = startAmbientMusic();
    try {
      void navigator.wakeLock?.request("screen").catch(() => {});
    } catch {
      /* wake lock not available */
    }
  };

  const onAmbientClose = () => {
    run.current.stopMusic?.();
    run.current.stopMusic = undefined;
    run.current.timers.forEach(clearInterval);
    run.current.timers = [];
    driftRef.current?.replaceChildren();
    document.documentElement.classList.remove("ambient-on");
    stayRef.current?.focus();
  };

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    if (next) run.current.stopMusic = startAmbientMusic();
    else {
      run.current.stopMusic?.();
      run.current.stopMusic = undefined;
    }
  };

  return (
    <section id="night" data-room="night" aria-labelledby="night-title" className="on-night relative isolate bg-night text-night-ink">
      <div className="relative aspect-[4/3] max-h-[80vh] w-full overflow-hidden md:aspect-[16/8]">
        <Image
          src="/assets/desk.webp"
          alt="A desk by a window at dusk with Sora headphones, the Akane keyboard, the Umi mouse and the Momo controller"
          fill
          sizes="100vw"
          className="object-cover object-[38%_70%] md:object-[50%_70%]"
        />
      </div>
      <div className="pb-[clamp(32px,6vh,64px)]">
        <div className="shell">
          <div className="pb-7 pt-[clamp(56px,9vh,104px)]">
            <p className="eyebrow text-night-ink-2!">After hours</p>
            <h2 id="night-title" className="mt-3.5 text-[clamp(52px,8.4vw,132px)] font-medium leading-[.9] tracking-[-0.055em]">
              Stay a while.
            </h2>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-b border-white/10 pb-[clamp(48px,8vh,96px)]">
            <p className="max-w-[38em] text-[clamp(18px,1.7vw,21px)] leading-[1.55] text-night-ink-2">
              Some rooms are for shopping. This one is for slowing down. Press the button and the gallery becomes a slow light show
              with soft music. Leave whenever you like.
            </p>
            <button id="stay" ref={stayRef} type="button" onClick={stay} className={btnClass("nightPrimary")}>
              Stay a while
            </button>
          </div>

          <div className="grid grid-cols-12 gap-x-[clamp(16px,2vw,32px)] gap-y-12 py-[clamp(48px,8vh,96px)]">
            <form
              id="letter"
              noValidate
              className="col-span-12 md:col-span-6"
              onSubmit={(e) => {
                e.preventDefault();
                const el = emailRef.current;
                if (!el) return;
                if (!el.value.trim() || !el.checkValidity()) {
                  setMsg({ kind: "bad", text: "That email address looks incomplete. Check it and try again." });
                  el.focus();
                  return;
                }
                setMsg({ kind: "ok", text: "You're on the list. (This preview doesn't send emails yet.)" });
                el.value = "";
                sound.soft();
              }}
            >
              <h3 className="text-[clamp(22px,2.2vw,28px)] font-medium tracking-[-0.03em]">Hear when a new room opens</h3>
              <p className="mb-[22px] mt-2.5 text-night-ink-2">One short letter when we add a product. Nothing else.</p>
              <div className="flex items-center gap-3 border-b border-white/20 transition-colors focus-within:border-night-ink">
                <label className="sr-only" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  ref={emailRef}
                  name="email"
                  type="email"
                  placeholder="Email address"
                  autoComplete="email"
                  required
                  className="h-[52px] min-w-0 flex-auto bg-transparent text-base text-night-ink placeholder:text-night-ink-2 focus-visible:outline-none"
                />
                <button type="submit" className={`${linkClass} text-night-ink`}>
                  <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-night-ink">Sign up</span>
                  <IconArrow className="size-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
                </button>
              </div>
              <p
                id="form-msg"
                aria-live="polite"
                className={`mt-3 min-h-[1.5em] text-sm ${msg.kind === "ok" ? "text-[#8ff0c4]" : msg.kind === "bad" ? "text-[#ff9eae]" : "text-night-ink-2"}`}
              >
                {msg.text}
              </p>
            </form>
            <div className="col-span-12 grid grid-cols-2 gap-6 md:col-span-5 md:col-start-8">
              <div>
                <p className="eyebrow text-night-ink-2!">Shop</p>
                <ul className="mt-3.5 grid gap-1">
                  {KINDS.map((k) => (
                    <li key={k.id}>
                      <button type="button" data-kind={k.id} className={`${footLink} text-left`} onClick={() => goShop(k.id)}>
                        {k.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-night-ink-2!">Rooms</p>
                <ul className="mt-3.5 grid gap-1">
                  {["Sora", "Akane", "Umi", "Momo", "Yuzu"].map((r) => (
                    <li key={r}>
                      <a href={`#${r.toLowerCase()}`} className={footLink}>
                        {r}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-white/10 pb-[calc(8px+env(safe-area-inset-bottom,0px))] pt-[22px] text-[13px] text-night-ink-2">
            <span className="font-semibold uppercase tracking-[.34em] text-night-ink">Waku</span>
            <span>© 2026 WAKU. Shipping, returns and help pages are coming soon.</span>
            <span>わくわく — the feeling right before something good.</span>
            <span className="credit">
              Designed by <b className="font-medium text-night-ink">Ian Fedrick Alindi</b>
            </span>
          </div>
        </div>
      </div>

      <dialog
        id="ambient"
        ref={ambRef}
        aria-label="Stay a while"
        onClose={onAmbientClose}
        className="ambient on-night fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-night p-0 text-night-ink open:grid open:place-items-center"
      >
        <div ref={driftRef} aria-hidden="true" />
        <div className="relative z-[2] grid justify-items-center gap-6 p-6 text-center">
          <div id="clock" ref={clockRef} className="text-[clamp(56px,10vw,148px)] font-light leading-none tracking-[-0.06em] tabular-nums">
            00:00
          </div>
          <div aria-hidden="true" className="aspect-square w-[min(42vmin,320px)] animate-breathe-big rounded-full bg-sky" />
          <p ref={sayRef} className="min-h-[1.6em] text-[15px] text-night-ink-2">
            {SAY[0]}
          </p>
        </div>
        <div className="absolute bottom-[calc(28px+env(safe-area-inset-bottom,0px))] left-1/2 z-[3] flex -translate-x-1/2 gap-2.5">
          <button type="button" aria-pressed={musicOn} className={btnClass("nightLine")} onClick={toggleMusic}>
            {musicOn ? "Music on" : "Music off"}
          </button>
          <button type="button" className={btnClass("nightLine")} onClick={() => ambRef.current?.close()}>
            Leave
          </button>
        </div>
      </dialog>
    </section>
  );
}
