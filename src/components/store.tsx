"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { byId, imgSrc, type KindId } from "@/lib/catalog";
import { bagStore, type Bag } from "@/lib/bag-store";
import { flyToBag, prefersReduced, vibe } from "@/lib/fx";
import { pick, sound } from "@/lib/sound";

type Toast = { id: number; text: string; img?: string; leaving?: boolean };
type ShopKind = KindId | "all";

type Store = {
  soundOn: boolean;
  setSoundOn: (v: boolean) => void;
  bag: Bag;
  bagCount: number;
  bumpKey: number;
  addToBag: (id: string, from?: HTMLElement | null) => void;
  setQty: (id: string, qty: number) => void;
  bagOpen: boolean;
  setBagOpen: (v: boolean) => void;
  quickId: string | null;
  openQuick: (id: string) => void;
  closeQuick: () => void;
  toast: (text: string, img?: string) => void;
  kind: ShopKind;
  setKind: (k: ShopKind) => void;
  goShop: (k: ShopKind) => void;
  room: string;
  setRoom: (r: string) => void;
  partyKey: number;
  party: () => void;
};

const StoreContext = createContext<Store | null>(null);

export function useStore(): Store {
  const s = useContext(StoreContext);
  if (!s) throw new Error("useStore must be used inside <StoreProvider>");
  return s;
}

const ADDED = ["Good choice.", "Added.", "A fine pick.", "Your desk will like that.", "Noted, with pleasure."];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [soundOn, setSoundOnState] = useState(false);
  const bag = useSyncExternalStore(bagStore.subscribe, bagStore.get, bagStore.getServer);
  const [bumpKey, setBumpKey] = useState(0);
  const [bagOpen, setBagOpen] = useState(false);
  const [quickId, setQuickId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [kind, setKind] = useState<ShopKind>("all");
  const [room, setRoom] = useState("arrival");
  const [partyKey, setPartyKey] = useState(0);
  const toastSeq = useRef(0);

  const setSoundOn = useCallback((v: boolean) => {
    sound.setOn(v);
    setSoundOnState(v);
  }, []);

  const toast = useCallback((text: string, img?: string) => {
    toastSeq.current += 1;
    const id = toastSeq.current;
    setToasts((t) => [...t, { id, text, img }]);
    setTimeout(() => setToasts((t) => t.map((x) => (x.id === id ? { ...x, leaving: true } : x))), 2600);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2950);
  }, []);

  const addToBag = useCallback(
    (id: string, from?: HTMLElement | null) => {
      const p = byId[id];
      if (!p) return;
      const cur = bagStore.get();
      bagStore.set({ ...cur, [id]: (cur[id] ?? 0) + 1 });
      const host = from?.closest("[data-product-host]");
      const img = host?.querySelector<HTMLImageElement>("img[data-product-img]") ?? null;
      void flyToBag(img).then(() => {
        setBumpKey((k) => k + 1);
        sound.soft();
        vibe(10);
      });
      toast(`${pick(ADDED)} ${p.name} is in your bag.`, imgSrc(p));
    },
    [toast],
  );

  const setQty = useCallback((id: string, qty: number) => {
    const next = { ...bagStore.get() };
    if (qty <= 0) delete next[id];
    else next[id] = qty;
    bagStore.set(next);
  }, []);

  const goShop = useCallback((k: ShopKind) => {
    setKind(k);
    document.getElementById("shop")?.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
  }, []);

  const value = useMemo<Store>(
    () => ({
      soundOn,
      setSoundOn,
      bag,
      bagCount: Object.values(bag).reduce((a, b) => a + b, 0),
      bumpKey,
      addToBag,
      setQty,
      bagOpen,
      setBagOpen,
      quickId,
      openQuick: (id: string) => setQuickId(id),
      closeQuick: () => setQuickId(null),
      toast,
      kind,
      setKind,
      goShop,
      room,
      setRoom,
      partyKey,
      party: () => setPartyKey((k) => k + 1),
    }),
    [soundOn, setSoundOn, bag, bumpKey, addToBag, setQty, bagOpen, quickId, toast, kind, goShop, room, partyKey],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed bottom-[calc(20px+env(safe-area-inset-bottom,0px))] left-1/2 z-[95] grid w-max max-w-[calc(100%-32px)] -translate-x-1/2 justify-items-center gap-2"
        role="status"
        aria-live="polite"
        data-ambient-hide
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-[18px] text-sm text-bg shadow-[0_20px_40px_-16px_rgb(0_0_0/.4)] transition-[opacity,translate] duration-300 ${
              t.leaving ? "translate-y-2 opacity-0" : "animate-toast-in"
            } ${t.img ? "" : "pl-[18px]"}`}
          >
            {t.img ? (
              // eslint-disable-next-line @next/next/no-img-element -- tiny decorative thumbnail in a toast
              <img src={t.img} alt="" className="size-8 rounded-full bg-panel object-contain" />
            ) : null}
            {t.text}
          </div>
        ))}
      </div>
      <div id="fx" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true" />
    </StoreContext.Provider>
  );
}
