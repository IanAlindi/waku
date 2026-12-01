"use client";

import Image from "next/image";
import { KINDS, byId, countByKind, imgSrc } from "@/lib/catalog";
import { useStore } from "./store";
import { SectionHead, TextLink, titleClass } from "./ui";

export function Categories() {
  const { goShop } = useStore();
  return (
    <section className="cats py-sec" data-room="mist" aria-labelledby="cats-title">
      <div className="shell">
        <SectionHead
          left={
            <h2 id="cats-title" className={titleClass}>
              Browse by kind
            </h2>
          }
          right={<TextLink href="#shop">All products</TextLink>}
        />
        <div className="no-scrollbar bleed-r grid snap-x snap-mandatory auto-cols-[minmax(170px,44%)] grid-flow-col gap-[clamp(12px,1.4vw,20px)] overflow-x-auto md:mr-0 md:grid-flow-row md:grid-cols-5 md:overflow-visible md:pr-0">
          {KINDS.map((k) => {
            const p = byId[k.door];
            return (
              <button
                key={k.id}
                type="button"
                data-kind={k.id}
                onClick={() => goShop(k.id)}
                className="cat group flex snap-start flex-col gap-3.5 text-left"
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-card bg-panel transition-colors duration-400 group-hover:bg-panel-2">
                  <Image
                    src={imgSrc(p)}
                    alt=""
                    fill
                    sizes="(min-width: 900px) 20vw, 44vw"
                    className="product-shadow object-contain p-[16%] transition-[scale] duration-700 ease-gallery group-hover:scale-105"
                  />
                </span>
                <span className="flex items-baseline justify-between gap-2">
                  <b className="text-base font-medium">{k.name}</b>
                  <span className="font-mono text-xs text-ink-2">{String(countByKind[k.id]).padStart(2, "0")}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
