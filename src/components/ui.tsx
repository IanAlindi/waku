import type { CSSProperties, ReactNode, SVGProps } from "react";
import { toneVar, type Tone } from "@/lib/catalog";

/* Buttons */
const BTN_BASE =
  "inline-flex h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border px-[22px] text-[15px] font-medium tracking-[-0.005em] transition-[background-color,color,border-color,scale] duration-200 ease-gallery active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100";
const BTN = {
  primary: "border-transparent bg-ink text-bg hover:bg-[color-mix(in_oklab,var(--color-ink)_84%,var(--color-bg))]",
  line: "border-line-2 bg-transparent text-ink hover:border-ink",
  nightPrimary: "border-transparent bg-night-ink text-night hover:bg-white",
  nightLine: "border-white/20 bg-transparent text-night-ink hover:border-night-ink",
} as const;
export type BtnVariant = keyof typeof BTN;
export const btnClass = (variant: BtnVariant = "primary", extra = "") => `${BTN_BASE} ${BTN[variant]} ${extra}`;

/* Type */
export const titleClass = "text-[clamp(32px,4vw,56px)] font-medium leading-none tracking-[-0.045em]";
export const roomNameClass = "-ml-[.045em] text-[clamp(64px,9vw,136px)] font-medium leading-[.86] tracking-[-0.06em]";

/* Dialog helper: close when the click lands on the backdrop */
export function closeOnBackdrop(e: { currentTarget: HTMLDialogElement; target: EventTarget; clientX: number; clientY: number }) {
  const d = e.currentTarget;
  if (e.target !== d) return;
  const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
}

/* Text link: label with a hairline underline and an arrow */
export const linkClass = "group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium";
export const linkLabel = "border-b border-line-2 pb-0.5 transition-colors group-hover:border-ink";

export function TextLink({ href, children, className = "", arrow = true }: { href: string; children: ReactNode; className?: string; arrow?: boolean }) {
  return (
    <a href={href} className={`${linkClass} ${className}`}>
      <span className={linkLabel}>{children}</span>
      {arrow ? <IconArrow className="size-4 transition-transform duration-300 ease-gallery group-hover:translate-x-[3px]" /> : null}
    </a>
  );
}

/* The solid circle of color behind a product */
export function Aperture({ tone, size = "70%", className = "", style }: { tone: Tone; size?: string; className?: string; style?: CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square -translate-x-1/2 -translate-y-1/2 animate-breathe rounded-full ${className}`}
      style={{ width: size, backgroundColor: toneVar(tone), ...style }}
    />
  );
}

/* Section header row: label left, label or title right, hairline below */
export function SectionHead({ left, right }: { left: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-[clamp(32px,5vw,64px)] flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-[18px]">
      {left}
      {right}
    </div>
  );
}

/* Spec table */
export function Specs({ rows, id }: { rows: [string, string][]; id?: string }) {
  return (
    <dl id={id} className="border-t border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[minmax(0,9.5em)_minmax(0,1fr)] gap-4 border-b border-line py-[13px] text-[14.5px] leading-[1.45]">
          <dt className="text-ink-2">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
      <div className="grid grid-cols-[minmax(0,9.5em)_minmax(0,1fr)] gap-4 border-b border-line py-[13px] text-[14.5px] leading-[1.45]">
        <dt className="text-ink-2">Price</dt>
        <dd className="tba">To be announced</dd>
      </div>
    </dl>
  );
}

/* Color dot */
export function Dot({ tone, color, className = "" }: { tone?: Tone; color?: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2 shrink-0 rounded-full ${className}`}
      style={{ backgroundColor: tone ? toneVar(tone) : color }}
    />
  );
}

/* Icons: 1.5px stroke, round caps */
type IconProps = SVGProps<SVGSVGElement>;
const ico = (props: IconProps) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});
export const IconArrow = (p: IconProps) => (
  <svg {...ico(p)}>
    <path d="M5 12h14m-5-5l5 5-5 5" />
  </svg>
);
export const IconPlus = (p: IconProps) => (
  <svg {...ico(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IconClose = (p: IconProps) => (
  <svg {...ico(p)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const IconSearch = (p: IconProps) => (
  <svg {...ico(p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2" />
  </svg>
);
export const IconChevron = (p: IconProps) => (
  <svg {...ico(p)}>
    <path d="M7 10l5 5 5-5" />
  </svg>
);
export const IconBag = (p: IconProps) => (
  <svg {...ico(p)}>
    <path d="M5.5 8h13l-1 11.5a1.5 1.5 0 01-1.5 1.5H8a1.5 1.5 0 01-1.5-1.5z" />
    <path d="M9 8V7a3 3 0 016 0v1" />
  </svg>
);
export const IconSound = ({ on, ...p }: IconProps & { on: boolean }) => (
  <svg {...ico(p)}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    {on ? <path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11" /> : <path d="M16 9.5l5 5m0-5l-5 5" />}
  </svg>
);

/* Equalizer bars shown on sound toggles */
export function Bars({ on }: { on: boolean }) {
  return (
    <span aria-hidden="true" className="inline-flex h-3.5 items-end gap-[2.5px]">
      {[0, -0.3, -0.6, -0.15].map((d) => (
        <i
          key={d}
          className={`h-[30%] w-[2.5px] rounded-sm bg-current ${on ? "animate-eq" : ""}`}
          style={on ? { animationDelay: `${d}s` } : undefined}
        />
      ))}
    </span>
  );
}
