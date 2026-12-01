"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { KINDS, PRODUCTS, countByKind, imgSrc, kindName, toneVar, type KindId } from "@/lib/catalog";
import { useStore } from "./store";
import { IconChevron, IconPlus, IconSearch, SectionHead, btnClass, titleClass } from "./ui";

type Sort = "featured" | "az" | "za" | "kind";
const kindIndex = (k: KindId) => KINDS.findIndex((x) => x.id === k);

export function Shop() {
  const { kind, setKind, openQuick, addToBag } = useStore();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const searchRef = useRef<HTMLInputElement>(null);
  const term = q.trim().toLowerCase();

  const list = useMemo(() => {
    const items = PRODUCTS.filter(
      (p) => (kind === "all" || p.kind === kind) && (!term || `${p.name} ${p.type} ${p.kind} ${p.desc}`.toLowerCase().includes(term)),
    );
    if (sort === "az") items.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "za") items.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === "kind") items.sort((a, b) => kindIndex(a.kind) - kindIndex(b.kind) || a.name.localeCompare(b.name));
    else items.sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));
    return items;
  }, [kind, term, sort]);

  const tabs: { id: KindId | "all"; name: string; count: number }[] = [
    { id: "all", name: "All", count: PRODUCTS.length },
    ...KINDS.map((k) => ({ id: k.id, name: k.name, count: countByKind[k.id] })),
  ];

  return (
    <section id="shop" data-room="mist" aria-labelledby="shop-title" className="pb-[clamp(64px,10vh,120px)] pt-[clamp(96px,14vh,168px)]">
      <div className="shell">
        <SectionHead
          left={
            <h2 id="shop-title" className={titleClass}>
              The collection
            </h2>
          }
          right={
            <p id="result-line" className="eyebrow" aria-live="polite">
              {list.length} {list.length === 1 ? "product" : "products"}
              {kind !== "all" ? ` · ${kindName(kind)}` : ""}
            </p>
          }
        />
        <p className="lede mb-[clamp(28px,4vw,48px)]">
          Every product we make, in one place. Prices are not set yet, so checkout is closed for now.
        </p>
      </div>

      <div className="z-20 mb-[clamp(28px,4vw,48px)] border-y border-line bg-bg md:sticky md:top-[calc(64px+env(safe-area-inset-top,0px))] md:transition-[top] md:duration-500 md:[.bar-away_&]:top-[env(safe-area-inset-top,0px)]">
        <div role="search" className="shell flex min-h-[60px] flex-wrap items-center gap-x-7 gap-y-2.5 py-2">
          <div id="chips" role="group" aria-label="Filter by kind" className="no-scrollbar flex min-w-0 flex-auto gap-[22px] overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                data-kind={t.id}
                aria-pressed={kind === t.id}
                onClick={() => setKind(t.id)}
                className="chip inline-flex h-10 items-center gap-1.5 whitespace-nowrap border-b-[1.5px] border-transparent text-sm text-ink-2 transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
              >
                {t.name} <small className="font-mono text-[11px] text-ink-2">{t.count}</small>
              </button>
            ))}
          </div>
          <label className="relative min-w-40 flex-[0_1_240px]">
            <span className="sr-only">Search products</span>
            <IconSearch className="absolute left-0 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
            <input
              id="q"
              ref={searchRef}
              type="search"
              placeholder="Search"
              autoComplete="off"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="h-10 w-full appearance-none rounded-none border-b border-line-2 bg-transparent pl-[26px] text-[15px] focus-visible:border-ink focus-visible:outline-none"
            />
          </label>
          <label className="relative">
            <span className="sr-only">Sort</span>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-10 cursor-pointer appearance-none bg-transparent pr-[22px] text-sm text-ink-2"
            >
              <option value="featured">Featured</option>
              <option value="az">Name, A to Z</option>
              <option value="za">Name, Z to A</option>
              <option value="kind">By kind</option>
            </select>
            <IconChevron className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2 text-ink-2" />
          </label>
        </div>
      </div>

      <div className="shell">
        <div id="grid" className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 md:grid-cols-4 md:gap-y-12 lg:grid-cols-5 lg:gap-x-6">
          {list.map((p) => (
            <article key={p.id} className="card flex min-w-0 flex-col gap-3" data-product-host>
              <button
                type="button"
                data-view={p.id}
                aria-label={`Quick view: ${p.name}`}
                onClick={() => openQuick(p.id)}
                className="group/ph relative block aspect-[4/5] w-full overflow-hidden rounded-card bg-panel transition-colors duration-400 hover:bg-panel-2"
              >
                {p.room && p.tone ? (
                  <span className="absolute left-3.5 top-[13px] z-[1] inline-flex items-center gap-[7px] font-mono text-[10.5px] uppercase tracking-[.12em] text-ink-2">
                    <span className="inline-block size-2 rounded-full" style={{ backgroundColor: toneVar(p.tone) }} />
                    Room 0{p.featured}
                  </span>
                ) : null}
                <Image
                  data-product-img
                  src={imgSrc(p)}
                  alt={`${p.name}, ${p.type.toLowerCase()}`}
                  fill
                  sizes="(min-width: 1200px) 20vw, (min-width: 900px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="product-shadow object-contain p-[15%] transition-[scale] duration-700 ease-gallery group-hover/ph:scale-[1.045]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-3 grid h-[38px] translate-y-1.5 place-items-center rounded-full bg-surface text-[13px] font-medium opacity-0 transition-[opacity,translate] duration-300 ease-gallery group-hover/ph:translate-y-0 group-hover/ph:opacity-100 group-focus-visible/ph:translate-y-0 group-focus-visible/ph:opacity-100 [@media(hover:none)]:hidden"
                >
                  Quick view
                </span>
              </button>
              <div className="flex items-start justify-between gap-2.5">
                <div>
                  <b className="block text-[15px] font-medium tracking-[-0.01em]">{p.name}</b>
                  <span className="block text-[13.5px] leading-[1.4] text-ink-2">{p.type}</span>
                </div>
                <button
                  type="button"
                  data-add={p.id}
                  aria-label={`Add ${p.name} to bag`}
                  onClick={(e) => addToBag(p.id, e.currentTarget)}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-line-2 transition-[background-color,color,border-color,scale] duration-200 hover:border-ink hover:bg-ink hover:text-bg active:scale-[.92]"
                >
                  <IconPlus className="size-[15px]" />
                </button>
              </div>
              <span className="tba -mt-1">Price TBA</span>
            </article>
          ))}
        </div>
        <div id="empty" hidden={list.length > 0} className="border-y border-line px-6 py-16 text-center">
          <p className="mb-4 text-ink-2">
            Nothing matches “{q.trim()}”{kind !== "all" ? ` in ${kindName(kind)}` : ""}. Try another word or clear the filters.
          </p>
          <button
            id="clear"
            type="button"
            className={btnClass("line")}
            onClick={() => {
              setQ("");
              setSort("featured");
              setKind("all");
              searchRef.current?.focus();
            }}
          >
            Clear search and filters
          </button>
        </div>
      </div>
    </section>
  );
}
