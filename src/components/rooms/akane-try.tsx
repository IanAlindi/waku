"use client";

import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from "react";
import { prefersReduced, vibe } from "@/lib/fx";
import { pick, rand, sound, type SwitchKind } from "@/lib/sound";
import { useStore } from "../store";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const SWITCHES: { id: SwitchKind; label: string }[] = [
  { id: "creamy", label: "Creamy" },
  { id: "clacky", label: "Clacky" },
  { id: "quiet", label: "Quiet" },
];

const KEY =
  "shrink-0 grow-0 basis-(--k) rounded-[clamp(6px,.9vw,11px)] p-0 font-sans text-[clamp(11px,1.2vw,15px)] font-medium transition-[translate,box-shadow] duration-75";
const KEY_LETTER =
  "aspect-square bg-key text-[#3a3c44] shadow-[0_clamp(3px,.45vw,5px)_0_#d6d3cb,0_clamp(4px,.6vw,7px)_10px_rgb(14_15_17/.14)] data-[down=true]:translate-y-[clamp(3px,.4vw,4px)] data-[down=true]:shadow-[0_1px_0_#d6d3cb,0_2px_4px_rgb(14_15_17/.18)] max-sm:aspect-[.82]";
const KEY_MOD =
  "bg-key-mod text-white shadow-[0_clamp(3px,.45vw,5px)_0_#c24a2b,0_clamp(4px,.6vw,7px)_10px_rgb(233_96_62/.25)] data-[down=true]:translate-y-[clamp(3px,.4vw,4px)] data-[down=true]:shadow-[0_1px_0_#c24a2b,0_2px_4px_rgb(233_96_62/.25)]";

/** 02 Akane: a playable keyboard with synthesized switch sounds and a few hidden surprises. */
export function AkaneTry() {
  const { toast } = useStore();
  const [text, setText] = useState("");
  const [kind, setKind] = useState<SwitchKind>("creamy");
  const stageRef = useRef<HTMLDivElement>(null);
  const rainRef = useRef<HTMLDivElement>(null);
  const kbRef = useRef<HTMLDivElement>(null);
  const st = useRef({ text: "", kind: "creamy" as SwitchKind, presses: 0, nextSurprise: 0, visible: false });

  const floatChar = (b: HTMLElement, ch: string) => {
    const stage = stageRef.current;
    if (!stage || prefersReduced()) return;
    const sr = stage.getBoundingClientRect();
    const r = b.getBoundingClientRect();
    const el = document.createElement("span");
    el.className = "pointer-events-none absolute z-[3] text-2xl font-medium text-coral";
    el.textContent = ch;
    el.style.left = `${r.left - sr.left + r.width / 2}px`;
    el.style.top = `${r.top - sr.top - 6}px`;
    stage.append(el);
    const dx = rand(-26, 26);
    const up = rand(80, 130);
    el.animate(
      [
        { transform: "translate(-50%,8px)", opacity: 0 },
        { transform: "translate(-50%,-18px)", opacity: 1, offset: 0.25 },
        { transform: `translate(calc(-50% + ${dx}px),-${up}px)`, opacity: 0 },
      ],
      { duration: rand(900, 1200), easing: "cubic-bezier(.2,.7,.3,1)" },
    ).onfinish = () => el.remove();
  };

  const keycapRain = (n: number) => {
    const rain = rainRef.current;
    const stage = stageRef.current;
    if (!rain || !stage || prefersReduced()) return;
    for (let i = 0; i < n; i++) {
      const img = document.createElement("img");
      img.src = "/assets/keycap.webp";
      img.alt = "";
      img.className = "absolute -top-20 h-auto";
      img.style.left = `${rand(0, 94)}%`;
      img.style.width = `${rand(34, 60)}px`;
      rain.append(img);
      img.animate(
        [
          { transform: `translateY(0) rotate(${rand(-60, 60)}deg)` },
          { transform: `translateY(${stage.offsetHeight + 120}px) rotate(${rand(-360, 360)}deg)` },
        ],
        { duration: rand(1400, 2400), delay: rand(0, 600), easing: "cubic-bezier(.45,0,.75,.6)", fill: "backwards" },
      ).onfinish = () => img.remove();
    }
  };

  const wave = () => {
    if (prefersReduced()) return;
    const keys = Array.from(kbRef.current?.querySelectorAll<HTMLButtonElement>("[data-k]") ?? []);
    keys.forEach((b, i) =>
      setTimeout(() => {
        b.dataset.down = "true";
        setTimeout(() => (b.dataset.down = "false"), 140);
      }, i * 22),
    );
    sound.sparkle();
  };

  const press = (k: string) => {
    const s = st.current;
    const b = Array.from(kbRef.current?.querySelectorAll<HTMLButtonElement>("[data-k]") ?? []).find((x) => x.dataset.k === k);
    if (b) {
      b.dataset.down = "true";
      setTimeout(() => (b.dataset.down = "false"), 110);
    }
    sound.thock(s.kind);
    vibe(6);
    let t = s.text;
    if (k === "back") t = t.slice(0, -1);
    else if (k === "enter") {
      if (t) {
        toast(pick(["Sent into the room.", "The room heard you.", "Kept, for a moment."]));
        t = "";
      }
    } else t += k === " " ? " " : k.toLowerCase();
    if (k.length === 1 && k !== " " && b) floatChar(b, k);
    s.presses += 1;
    if (!s.nextSurprise) s.nextSurprise = Math.floor(rand(40, 70));
    const low = t.toLowerCase();
    if (low.endsWith("waku")) {
      keycapRain(24);
      sound.sparkle();
      toast("わくわく. That is our name.");
      t += " ";
    } else if (low.endsWith("hello")) {
      wave();
    } else if (s.presses === s.nextSurprise) {
      keycapRain(12);
      sound.sparkle();
      toast(`${s.presses} keys in. Your fingers are warm now.`);
      s.nextSurprise += Math.floor(rand(60, 110));
    }
    s.text = t;
    setText(t);
  };

  // Typing on a physical keyboard while this room is on screen
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (!st.current.visible || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const tag = document.activeElement?.tagName ?? "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || document.querySelector("dialog[open]")) return;
    if (/^[a-z]$/i.test(e.key)) press(e.key.toUpperCase());
    else if (e.key === "Backspace") {
      e.preventDefault();
      press("back");
    } else if (e.key === "Enter" && !(e.target as HTMLElement | null)?.closest("button,a")) press("enter");
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const io = new IntersectionObserver(([en]) => (st.current.visible = en.intersectionRatio > 0.35), { threshold: [0, 0.35, 0.6] });
    io.observe(stage);
    const handler = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", handler);
    };
  }, []);

  return (
    <div
      id="try"
      ref={stageRef}
      className="rise relative mt-[clamp(48px,7vw,88px)] rounded-panel border border-line bg-surface px-3 py-[clamp(18px,3vw,40px)] sm:px-[clamp(18px,3vw,40px)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow">Try it</p>
        <div role="group" aria-label="Switch sound" className="inline-flex gap-5">
          {SWITCHES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={kind === s.id}
              onClick={() => {
                st.current.kind = s.id;
                setKind(s.id);
                sound.thock(s.id);
              }}
              className="h-9 border-b-[1.5px] border-transparent text-sm text-ink-2 transition-colors aria-pressed:border-ink aria-pressed:text-ink"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id="kb-out"
        aria-live="polite"
        className="mb-[26px] mt-[18px] flex h-16 items-center overflow-hidden whitespace-nowrap border-b border-line-2 text-[clamp(22px,2.6vw,34px)] tracking-[-0.03em]"
      >
        {text ? text.slice(-40) : <span className="text-ink-2/55">Type something nice</span>}
        <span aria-hidden="true" className="ml-[3px] inline-block h-[1em] w-0.5 animate-blink bg-coral" />
      </div>

      <div
        id="kb"
        ref={kbRef}
        aria-label="Akane keyboard you can play"
        className="@container mx-auto flex max-w-[760px] touch-manipulation select-none flex-col gap-(--g) rounded-[14px] bg-board p-[clamp(8px,1.4vw,16px)] sm:rounded-[18px]"
        style={{ "--g": "clamp(4px, .7vw, 8px)", "--k": "min(60px, calc((100cqw - 9 * var(--g)) / 10))" } as CSSProperties}
        onPointerDown={(e) => {
          const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-k]");
          if (!b) return;
          e.preventDefault();
          press(b.dataset.k ?? "");
        }}
        onKeyDown={(e) => {
          const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-k]");
          if (b && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            press(b.dataset.k ?? "");
          }
        }}
      >
        {ROWS.map((row) => (
          <div key={row} className="flex justify-center gap-(--g)">
            {[...row].map((ch) => (
              <button key={ch} type="button" data-k={ch} aria-label={ch} className={`${KEY} ${KEY_LETTER}`}>
                {ch}
              </button>
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-(--g)">
          <button
            type="button"
            data-k="back"
            aria-label="Delete"
            className={`${KEY} ${KEY_MOD} aspect-[1.56] max-sm:aspect-[1.25]`}
            style={{ flexBasis: "calc(var(--k) * 1.5 + var(--g) * .5)" }}
          >
            Del
          </button>
          <button
            type="button"
            data-k=" "
            aria-label="Space"
            className={`${KEY} ${KEY_MOD} aspect-[5.4] max-sm:aspect-[4.5]`}
            style={{ flexBasis: "calc(var(--k) * 5 + var(--g) * 4)" }}
          >
            Space
          </button>
          <button
            type="button"
            data-k="enter"
            aria-label="Enter"
            className={`${KEY} ${KEY_MOD} aspect-[1.56] max-sm:aspect-[1.25]`}
            style={{ flexBasis: "calc(var(--k) * 1.5 + var(--g) * .5)" }}
          >
            Enter
          </button>
        </div>
      </div>

      <p className="mt-[18px] text-center text-sm text-ink-2">Type on your keyboard or tap the keys.</p>
      <div ref={rainRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] overflow-hidden rounded-[inherit]" />
    </div>
  );
}
