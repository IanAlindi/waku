// The bag lives in localStorage and is read with useSyncExternalStore,
// so the server render (empty bag) and the client render stay consistent.
import { byId } from "./catalog";

export type Bag = Record<string, number>;

const KEY = "waku-bag";
const EMPTY: Bag = {};
let state: Bag | null = null;
const listeners = new Set<() => void>();

function load(): Bag {
  if (state) return state;
  let saved: Bag = {};
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) saved = JSON.parse(raw) as Bag;
  } catch {
    saved = {};
  }
  state = Object.fromEntries(
    Object.entries(saved ?? {}).filter(([id, qty]) => byId[id] && typeof qty === "number" && qty > 0),
  );
  return state;
}

export const bagStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  get: () => load(),
  getServer: () => EMPTY,
  set(next: Bag) {
    state = next;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage blocked; keep in memory */
    }
    listeners.forEach((l) => l());
  },
};
