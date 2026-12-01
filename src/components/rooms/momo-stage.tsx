"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { ring, vibe } from "@/lib/fx";
import { PENTA, sound } from "@/lib/sound";
import { useStore } from "../store";
import { Aperture, Dot } from "../ui";

// Hotspots in percent of the controller photo
const HOTS = [
  { x: 67.5, y: 38, s: 8, label: "Bottom face button" },
  { x: 77, y: 30, s: 8, label: "Right face button" },
  { x: 62.5, y: 27, s: 8, label: "Left face button" },
  { x: 71.5, y: 20, s: 8, label: "Top face button" },
  { x: 28, y: 40, s: 14, label: "D-pad" },
  { x: 19.5, y: 20, s: 13, label: "Left stick" },
  { x: 52.5, y: 42, s: 12, label: "Right stick" },
  { x: 39, y: 27.5, s: 6, label: "View button" },
  { x: 48.5, y: 28.5, s: 6, label: "Menu button" },
];
const NOTES = [PENTA[0], PENTA[2], PENTA[3], PENTA[4], PENTA[1], PENTA[0] / 2, PENTA[3] / 2, PENTA[7], PENTA[5]];
// Standard gamepad button index -> hotspot
const MAP: Record<number, number> = { 0: 0, 1: 1, 2: 2, 3: 3, 12: 4, 13: 4, 14: 4, 15: 4, 10: 5, 11: 6, 8: 7, 9: 8 };

/** 04 Momo: the buttons play a tune; a real controller is noticed too. */
export function MomoStage() {
  const { toast } = useStore();
  const [connected, setConnected] = useState(false);
  const shotRef = useRef<HTMLDivElement>(null);
  const hotsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const hit = (i: number) => {
    const b = hotsRef.current[i];
    if (!b) return;
    b.dataset.hit = "true";
    setTimeout(() => (b.dataset.hit = "false"), 180);
    sound.chime(NOTES[i], { gain: 0.17, decay: 0.9 });
    vibe(10);
    const r = b.getBoundingClientRect();
    ring(r.left + r.width / 2, r.top + r.height / 2, Math.max(36, r.width));
  };

  const onPadButton = useEffectEvent((i: number) => hit(i));
  const onConnect = useEffectEvent(() => {
    setConnected(true);
    toast("Controller connected. Welcome to the Bloom room.");
    sound.soft();
  });

  useEffect(() => {
    const shot = shotRef.current;
    if (!shot) return;
    let visible = false;
    let polling = false;
    const prev: Record<number, boolean> = {};
    const poll = () => {
      if (polling) return;
      polling = true;
      const loop = () => {
        let pads: Gamepad[] = [];
        try {
          pads = navigator.getGamepads ? (Array.from(navigator.getGamepads()).filter(Boolean) as Gamepad[]) : [];
        } catch {
          pads = [];
        }
        if (!pads.length || !visible) {
          polling = false;
          return;
        }
        const gp = pads[0];
        gp.buttons.forEach((btn, i) => {
          const was = prev[i];
          prev[i] = btn.pressed;
          if (btn.pressed && !was && MAP[i] !== undefined) {
            onPadButton(MAP[i]);
            try {
              void gp.vibrationActuator?.playEffect("dual-rumble", { duration: 70, strongMagnitude: 0.25, weakMagnitude: 0.5 });
            } catch {
              /* rumble not supported */
            }
          }
        });
        requestAnimationFrame(loop);
      };
      loop();
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) poll();
    });
    io.observe(shot);
    const connect = () => {
      onConnect();
      poll();
    };
    const disconnect = () => setConnected(false);
    window.addEventListener("gamepadconnected", connect);
    window.addEventListener("gamepaddisconnected", disconnect);
    return () => {
      io.disconnect();
      window.removeEventListener("gamepadconnected", connect);
      window.removeEventListener("gamepaddisconnected", disconnect);
    };
  }, []);

  return (
    <div>
      <div className="relative isolate grid aspect-[4/3] place-items-center overflow-hidden rounded-panel bg-panel">
        <Aperture tone="bloom" size="72%" />
        <div id="pad-shot" ref={shotRef} className="relative w-[84%]">
          <Image
            data-product-img
            src="/assets/momo.webp"
            alt="Momo controller in pearl white with rose-pink sticks, D-pad and face buttons"
            width={1500}
            height={1116}
            sizes="(min-width: 900px) 40vw, 84vw"
            className="product-shadow h-auto w-full"
          />
          {HOTS.map((h, i) => (
            <button
              key={h.label}
              ref={(el) => {
                hotsRef.current[i] = el;
              }}
              type="button"
              aria-label={h.label}
              onClick={() => hit(i)}
              className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent transition-shadow duration-200 hover:shadow-[0_0_0_2px_rgb(255_255_255/.9),0_0_0_5px_color-mix(in_oklch,var(--color-bloom)_45%,transparent)] data-[hit=true]:shadow-[0_0_0_2px_#fff,0_0_0_7px_rgb(255_255_255/.45)]"
              style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.s}%` }}
            />
          ))}
        </div>
      </div>
      <div className="mt-[18px] flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <p className="text-sm text-ink-2">Press the buttons on the controller.</p>
        <span id="gp-status" className="inline-flex items-center gap-2 text-sm text-ink-2">
          <Dot color={connected ? "var(--color-ok)" : "var(--color-ink-2)"} />
          {connected ? "Controller connected" : "No controller connected"}
        </span>
      </div>
    </div>
  );
}
