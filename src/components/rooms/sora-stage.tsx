"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PENTA, sound } from "@/lib/sound";
import { useStore } from "../store";
import { Aperture, btnClass } from "../ui";

const R = 0.68; // how far the light can travel from the head
const SEQ = [0, 2, 4, 5, 4, 2, 3, 1];
const dir = "pointer-events-none absolute font-mono text-[9px] uppercase tracking-[.1em] text-ink-2 sm:text-[10.5px] sm:tracking-[.14em]";

/** 01 Sora: drag a light around a head and the sound follows it in 3D. */
export function SoraStage() {
  const { setSoundOn } = useStore();
  const spaceRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLButtonElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [orbiting, setOrbiting] = useState(false);
  const st = useRef({
    x: 0,
    y: -0.6,
    ang: -Math.PI / 2,
    step: 0,
    timer: undefined as ReturnType<typeof setTimeout> | undefined,
    raf: 0,
    panner: null as PannerNode | null,
    bus: null as GainNode | null,
    playing: false,
    orbit: false,
    drag: false,
  });

  const place = useCallback(() => {
    const s = st.current;
    const orb = orbRef.current;
    if (orb) {
      orb.style.left = `${50 + s.x * 50}%`;
      orb.style.top = `${50 + s.y * 50}%`;
    }
    const c = sound.ctx;
    const p = s.panner;
    if (!p || !c) return;
    if (p.positionX) {
      p.positionX.setTargetAtTime(s.x * 3, c.currentTime, 0.05);
      p.positionY.setTargetAtTime(0, c.currentTime, 0.05);
      p.positionZ.setTargetAtTime(s.y * 3, c.currentTime, 0.05);
    } else {
      p.setPosition(s.x * 3, 0, s.y * 3);
    }
  }, []);

  const limit = (x: number, y: number) => {
    const m = Math.hypot(x, y);
    return m > R ? { x: (x / m) * R, y: (y / m) * R } : { x, y };
  };

  const stop = useCallback(() => {
    st.current.playing = false;
    clearTimeout(st.current.timer);
    setPlaying(false);
  }, []);

  const tick = useCallback(
    function tickFn() {
      const s = st.current;
      if (!s.playing) return;
      if (!sound.on) {
        stop();
        return;
      }
      sound.chime((PENTA[SEQ[s.step % SEQ.length]] / 2) * (s.step % 16 === 15 ? 2 : 1), {
        dest: s.bus ?? undefined,
        gain: 0.22,
        decay: 0.55,
      });
      const p = pulseRef.current;
      if (p) {
        p.classList.remove("animate-pulse-ring");
        void p.offsetWidth;
        p.classList.add("animate-pulse-ring");
      }
      s.step++;
      s.timer = setTimeout(tickFn, 230);
    },
    [stop],
  );

  const play = () => {
    if (!sound.on) setSoundOn(true);
    const c = sound.ensure();
    const s = st.current;
    if (!c || !sound.master) return;
    if (!s.panner) {
      const panner = c.createPanner();
      panner.panningModel = "HRTF";
      panner.distanceModel = "inverse";
      panner.refDistance = 1;
      panner.rolloffFactor = 0.6;
      const bus = c.createGain();
      bus.gain.value = 0.9;
      bus.connect(panner).connect(sound.master);
      const L = c.listener;
      if (L.forwardX) {
        L.forwardX.value = 0;
        L.forwardY.value = 0;
        L.forwardZ.value = -1;
        L.upX.value = 0;
        L.upY.value = 1;
        L.upZ.value = 0;
      } else {
        L.setOrientation(0, 0, -1, 0, 1, 0);
      }
      s.panner = panner;
      s.bus = bus;
    }
    place();
    s.playing = true;
    setPlaying(true);
    clearTimeout(s.timer);
    tick();
  };

  const orbitLoop = useCallback(
    function loop() {
      const s = st.current;
      if (!s.orbit) return;
      s.ang += 0.011;
      s.x = Math.cos(s.ang) * 0.56;
      s.y = Math.sin(s.ang) * 0.56;
      place();
      s.raf = requestAnimationFrame(loop);
    },
    [place],
  );

  const setOrbit = (on: boolean) => {
    const s = st.current;
    s.orbit = on;
    setOrbiting(on);
    cancelAnimationFrame(s.raf);
    if (on) {
      s.ang = Math.atan2(s.y, s.x);
      orbitLoop();
    }
  };

  const moveTo = (cx: number, cy: number) => {
    const r = spaceRef.current?.getBoundingClientRect();
    if (!r) return;
    const p = limit(((cx - r.left) / r.width) * 2 - 1, ((cy - r.top) / r.height) * 2 - 1);
    Object.assign(st.current, p, { ang: Math.atan2(p.y, p.x) });
    place();
  };

  // Stop playing when the room leaves the screen; clean up on unmount
  useEffect(() => {
    const s = st.current;
    const sec = spaceRef.current?.closest("section");
    if (!sec) return;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting && s.playing) stop();
    });
    io.observe(sec);
    return () => {
      io.disconnect();
      clearTimeout(s.timer);
      cancelAnimationFrame(s.raf);
    };
  }, [stop]);

  return (
    <div>
      <div
        id="space"
        ref={spaceRef}
        className="relative isolate aspect-square cursor-crosshair touch-none overflow-hidden rounded-panel bg-panel"
        onPointerDown={(e) => {
          st.current.drag = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          moveTo(e.clientX, e.clientY);
          if (st.current.orbit) setOrbit(false);
        }}
        onPointerMove={(e) => {
          if (st.current.drag) moveTo(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          st.current.drag = false;
        }}
        onPointerCancel={() => {
          st.current.drag = false;
        }}
      >
        <Aperture tone="sky" size="70%" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/55" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30" />
        <div
          ref={pulseRef}
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white opacity-0"
        />
        <Image
          data-product-img
          src="/assets/sora.webp"
          alt=""
          width={1235}
          height={1500}
          sizes="(min-width: 900px) 220px, 36vw"
          className="product-shadow pointer-events-none absolute left-1/2 top-1/2 w-[36%] -translate-x-1/2 -translate-y-1/2"
        />
        <span className={`${dir} left-1/2 top-2.5 -translate-x-1/2 sm:top-4`}>Front</span>
        <span className={`${dir} bottom-2.5 left-1/2 -translate-x-1/2 sm:bottom-4`}>Behind</span>
        <span className={`${dir} left-2 top-1/2 -translate-y-1/2 sm:left-[18px]`}>Left</span>
        <span className={`${dir} right-2 top-1/2 -translate-y-1/2 sm:right-[18px]`}>Right</span>
        <button
          ref={orbRef}
          type="button"
          aria-label="Sound position. Use the arrow keys to move it around your head."
          className="absolute z-[2] -ml-[19px] -mt-[19px] size-[38px] cursor-grab rounded-full bg-white shadow-[0_0_0_6px_rgb(255_255_255/.35),0_8px_18px_rgb(14_15_17/.2)] active:cursor-grabbing"
          style={{ left: "50%", top: "20%" }}
          onKeyDown={(e) => {
            const k = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key];
            if (!k) return;
            e.preventDefault();
            const s = st.current;
            const p = limit(s.x + k[0] * 0.12, s.y + k[1] * 0.12);
            Object.assign(s, p, { ang: Math.atan2(p.y, p.x) });
            place();
          }}
        />
      </div>
      <div className="mt-[18px] flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <p className="max-w-[34em] text-sm text-ink-2">Wear headphones, press Play and drag the light around. The sound moves with it.</p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" aria-pressed={playing} className={btnClass("primary")} onClick={() => (playing ? stop() : play())}>
            {playing ? "Stop" : "Play"}
          </button>
          <button type="button" aria-pressed={orbiting} className={btnClass("line")} onClick={() => setOrbit(!orbiting)}>
            {orbiting ? "Stop orbit" : "Orbit"}
          </button>
        </div>
      </div>
    </div>
  );
}
