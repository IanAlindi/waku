"use client";

import { useStore } from "./store";
import { Bars, btnClass, linkClass, linkLabel } from "./ui";

export function AddButton({ id, className = "" }: { id: string; className?: string }) {
  const { addToBag } = useStore();
  return (
    <button type="button" data-add={id} className={btnClass("primary", className)} onClick={(e) => addToBag(id, e.currentTarget)}>
      Add to bag
    </button>
  );
}

export function DetailsButton({ id }: { id: string }) {
  const { openQuick } = useStore();
  return (
    <button type="button" data-view={id} className={linkClass} onClick={() => openQuick(id)}>
      <span className={linkLabel}>Details</span>
    </button>
  );
}

export function SoundToggleButton() {
  const { soundOn, setSoundOn } = useStore();
  return (
    <button type="button" aria-pressed={soundOn} className={btnClass("line")} onClick={() => setSoundOn(!soundOn)}>
      <Bars on={soundOn} />
      <span>{soundOn ? "Sound is on" : "Turn sound on"}</span>
    </button>
  );
}
