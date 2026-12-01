"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { byId, imgSrc, kindName } from "@/lib/catalog";
import { useStore } from "./store";
import { Aperture, IconArrow, IconClose, Specs, btnClass, closeOnBackdrop, linkClass, linkLabel } from "./ui";

const iconBtn = "inline-grid size-11 place-items-center rounded-full bg-surface transition-colors hover:bg-line";

export function BagSheet() {
  const { bag, setQty, bagOpen, setBagOpen } = useStore();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (bagOpen && !d.open) d.showModal();
    if (!bagOpen && d.open) d.close();
  }, [bagOpen]);

  const ids = Object.keys(bag);

  return (
    <dialog
      id="bag"
      ref={ref}
      aria-labelledby="bag-title"
      onClose={() => setBagOpen(false)}
      onClick={closeOnBackdrop}
      className="fixed inset-y-0 left-auto right-0 m-0 h-full max-h-none w-[min(440px,100%)] max-w-none flex-col border-l border-line bg-surface p-0 pb-[env(safe-area-inset-bottom,0px)] pt-[env(safe-area-inset-top,0px)] text-ink open:flex open:animate-sheet-in"
    >
      <div className="flex h-16 items-center justify-between border-b border-line pl-7 pr-3.5">
        <h2 id="bag-title" className="text-[17px] font-medium">
          Your bag
        </h2>
        <button type="button" aria-label="Close bag" className={iconBtn} onClick={() => ref.current?.close()}>
          <IconClose className="size-5" />
        </button>
      </div>
      <div id="bag-body" className="flex-1 overflow-auto px-7 py-2">
        {ids.length === 0 ? (
          <div className="grid justify-items-start gap-4 py-12 text-ink-2">
            <p>Your bag is empty. The rooms are a good place to start.</p>
            <a href="#sora" className={linkClass} onClick={() => ref.current?.close()}>
              <span className={linkLabel}>Begin the tour</span>
            </a>
          </div>
        ) : (
          ids.map((id) => {
            const p = byId[id];
            return (
              <div key={id} className="grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-4 border-b border-line py-4">
                <div className="relative h-[92px] w-[76px] rounded-xl bg-panel">
                  <Image src={imgSrc(p)} alt="" fill sizes="76px" className="object-contain p-[11%]" />
                </div>
                <div>
                  <b className="text-[15px] font-medium">{p.name}</b>
                  <span className="block text-[13px] text-ink-2">{p.type}</span>
                  <button type="button" className={`${linkClass} min-h-[30px] text-[13px] text-ink-2`} onClick={() => setQty(id, 0)}>
                    <span className={linkLabel}>Remove</span>
                  </button>
                </div>
                <div role="group" aria-label={`Quantity of ${p.name}`} className="inline-flex items-center rounded-full border border-line-2">
                  <button type="button" aria-label="One less" className="size-[34px] rounded-full text-base" onClick={() => setQty(id, bag[id] - 1)}>
                    −
                  </button>
                  <output className="min-w-5 text-center font-mono text-[13px]">{bag[id]}</output>
                  <button type="button" aria-label="One more" className="size-[34px] rounded-full text-base" onClick={() => setQty(id, bag[id] + 1)}>
                    +
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="grid gap-3 border-t border-line px-7 pb-6 pt-5">
        <div className="flex items-baseline justify-between text-[15px]">
          <span>Subtotal</span>
          <span className="tba">Prices not set yet</span>
        </div>
        <button type="button" disabled className={btnClass("primary")}>
          Checkout
        </button>
        <p className="text-[13px] text-ink-2">Checkout opens once prices are set. Your bag is saved in this browser.</p>
      </div>
    </dialog>
  );
}

export function QuickView() {
  const { quickId, closeQuick, addToBag } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  const p = quickId ? byId[quickId] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (quickId && !d.open) d.showModal();
    if (!quickId && d.open) d.close();
  }, [quickId]);

  return (
    <dialog
      id="qv"
      ref={ref}
      aria-labelledby="qv-name"
      data-product-host
      onClose={closeQuick}
      onClick={closeOnBackdrop}
      className="m-auto max-h-[calc(100%-24px)] w-[min(960px,calc(100%-24px))] max-w-none overflow-auto rounded-panel bg-surface p-0 text-ink open:animate-pop-in"
    >
      <button type="button" aria-label="Close" className={`${iconBtn} absolute right-3 top-3 z-[2]`} onClick={() => ref.current?.close()}>
        <IconClose className="size-5" />
      </button>
      {p ? (
        <div className="grid md:grid-cols-2">
          <div className="relative isolate min-h-[300px] overflow-hidden bg-panel md:min-h-[420px]">
            {p.tone ? <Aperture tone={p.tone} size="70%" /> : null}
            <Image
              id="qv-img"
              data-product-img
              src={imgSrc(p)}
              alt={`${p.name}, ${p.type.toLowerCase()}`}
              fill
              sizes="(min-width: 900px) 480px, 100vw"
              className="product-shadow object-contain p-[14%]"
            />
          </div>
          <div className="flex flex-col gap-5 p-[clamp(24px,3vw,40px)]">
            <p className="eyebrow">
              {kindName(p.kind)} · {p.type}
            </p>
            <h2 id="qv-name" className="text-[clamp(34px,4vw,52px)] font-medium leading-none tracking-[-0.045em]">
              {p.name}
            </h2>
            <p className="lede">{p.desc}</p>
            <Specs rows={p.feats} />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                className={btnClass("primary")}
                onClick={(e) => {
                  addToBag(p.id, e.currentTarget);
                  setTimeout(() => ref.current?.close(), 450);
                }}
              >
                Add to bag
              </button>
              <a id="qv-room" href={p.room ?? "#shop"} hidden={!p.room} className={linkClass} onClick={() => ref.current?.close()}>
                <span className={linkLabel}>Visit its room</span>
                <IconArrow className="size-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
