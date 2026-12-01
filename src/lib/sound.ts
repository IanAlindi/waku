// All sound is synthesized in the browser with the Web Audio API.
// Nothing plays until the visitor turns sound on (or presses Play / Stay a while).

export type SwitchKind = "creamy" | "clacky" | "quiet";
type ChimeOpts = { gain?: number; decay?: number; delay?: number; dest?: AudioNode };

export const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];

export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const pick = <T,>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

class SoundEngine {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  wet: GainNode | null = null;
  on = false;

  ensure(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 4;
    const master = ctx.createGain();
    master.gain.value = 0.8;
    master.connect(comp).connect(ctx.destination);
    // A soft generated reverb
    const conv = ctx.createConvolver();
    const len = ctx.sampleRate * 2.6;
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
    }
    conv.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    wet.connect(conv).connect(master);
    this.ctx = ctx;
    this.master = master;
    this.wet = wet;
    return ctx;
  }

  setOn(v: boolean) {
    this.on = v;
    if (v) {
      const c = this.ensure();
      if (c?.state === "suspended") void c.resume();
      this.chime(784, { gain: 0.1 });
    }
  }

  get ready() {
    return this.on && !!this.ctx && this.ctx.state !== "closed";
  }

  private env(g: GainNode, t: number, a: number, peak: number, d: number) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  chime(freq: number, o: ChimeOpts = {}) {
    const { ctx: c, master, wet } = this;
    if (!this.ready || !c || !master || !wet) return;
    const t = c.currentTime + (o.delay ?? 0);
    const decay = o.decay ?? 1.1;
    const g = c.createGain();
    this.env(g, t, 0.008, o.gain ?? 0.15, decay);
    for (const [m, type, amp] of [[1, "sine", 1], [2.01, "triangle", 0.22], [3.98, "sine", 0.07]] as const) {
      const osc = c.createOscillator();
      const og = c.createGain();
      osc.type = type;
      osc.frequency.value = freq * m;
      og.gain.value = amp;
      osc.connect(og).connect(g);
      osc.start(t);
      osc.stop(t + decay + 0.1);
    }
    g.connect(o.dest ?? master);
    if (!o.dest) g.connect(wet);
  }

  thock(kind: SwitchKind) {
    const { ctx: c, master } = this;
    if (!this.ready || !c || !master) return;
    const S = {
      creamy: { f: 140, n: 1700, q: 1.2, ng: 0.5, tg: 0.5, d: 0.07 },
      clacky: { f: 260, n: 3600, q: 2.2, ng: 0.8, tg: 0.25, d: 0.045 },
      quiet: { f: 120, n: 1200, q: 0.9, ng: 0.18, tg: 0.22, d: 0.05 },
    }[kind];
    const t = c.currentTime;
    const jit = rand(0.92, 1.08);
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * 0.06), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const n = c.createBufferSource();
    n.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = S.n * jit;
    bp.Q.value = S.q;
    const ng = c.createGain();
    ng.gain.value = S.ng;
    n.connect(bp).connect(ng).connect(master);
    n.start(t);
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(S.f * jit * 1.6, t);
    o.frequency.exponentialRampToValueAtTime(S.f * jit, t + 0.03);
    const og = c.createGain();
    this.env(og, t, 0.003, S.tg, S.d);
    o.connect(og).connect(master);
    o.start(t);
    o.stop(t + 0.15);
  }

  click() {
    const { ctx: c, master } = this;
    if (!this.ready || !c || !master) return;
    const t = c.currentTime;
    const o = c.createOscillator();
    o.type = "square";
    o.frequency.value = rand(2400, 2800);
    const g = c.createGain();
    this.env(g, t, 0.001, 0.05, 0.025);
    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1500;
    o.connect(hp).connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.05);
  }

  pop() {
    const { ctx: c, master } = this;
    if (!this.ready || !c || !master) return;
    const t = c.currentTime;
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(260, t);
    o.frequency.exponentialRampToValueAtTime(820, t + 0.09);
    const g = c.createGain();
    this.env(g, t, 0.004, 0.28, 0.16);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.25);
    this.chime(1318.5, { delay: 0.08, gain: 0.06, decay: 0.6 });
  }

  sparkle() {
    if (!this.ready) return;
    const base = pick([523.25, 587.33, 659.25, 783.99]);
    [1, 1.25, 1.5, 2].forEach((m, i) => this.chime(base * m, { delay: i * 0.055, gain: 0.08, decay: 0.7 }));
  }

  soft() {
    if (!this.ready) return;
    this.chime(pick([659.25, 783.99, 880]), { gain: 0.07, decay: 0.8 });
  }
}

export const sound = new SoundEngine();

/** Slow generated pad chords with random bells. Returns a function that stops it. */
export function startAmbientMusic(): () => void {
  const c = sound.ensure();
  const master = sound.master;
  const wet = sound.wet;
  if (!c || !master || !wet) return () => {};
  if (c.state === "suspended") void c.resume();
  const out = c.createGain();
  out.gain.value = 0;
  out.connect(master);
  out.connect(wet);
  out.gain.linearRampToValueAtTime(0.55, c.currentTime + 3);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 900;
  lp.connect(out);
  const chords = [
    [146.83, 220, 277.18, 329.63],
    [123.47, 185, 220, 293.66],
    [98, 146.83, 196, 246.94],
    [110, 164.81, 220, 277.18],
  ];
  let ci = 0;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const chord = () => {
    const t = c.currentTime;
    for (const f of chords[ci % chords.length]) {
      for (const det of [-4, 4]) {
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = f;
        o.detune.value = det;
        const g = c.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.022, t + 2.5);
        g.gain.linearRampToValueAtTime(0, t + 8.5);
        o.connect(g).connect(lp);
        o.start(t);
        o.stop(t + 9);
      }
    }
    ci++;
    timers.push(setTimeout(chord, 7000));
  };
  const bell = () => {
    const f = pick([587.33, 659.25, 739.99, 880, 987.77, 1174.66]);
    const t = c.currentTime;
    const o = c.createOscillator();
    const o2 = c.createOscillator();
    const g = c.createGain();
    const g2 = c.createGain();
    o.type = "sine";
    o.frequency.value = f;
    o2.type = "sine";
    o2.frequency.value = f * 2.76;
    g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    o.connect(g);
    o2.connect(g2).connect(g);
    g.connect(out);
    o.start(t);
    o2.start(t);
    o.stop(t + 3.3);
    o2.stop(t + 3.3);
    timers.push(setTimeout(bell, rand(1800, 5200)));
  };
  chord();
  timers.push(setTimeout(bell, 1500));
  return () => {
    timers.forEach(clearTimeout);
    out.gain.cancelScheduledValues(c.currentTime);
    out.gain.setTargetAtTime(0, c.currentTime, 0.6);
    setTimeout(() => out.disconnect(), 3000);
  };
}
