"use client";
/* The quote picker: a cover chosen anywhere on the page arrives pre-ticked in the contact form. */
import { useSyncExternalStore } from "react";
import type { CoverId } from "./site";

let picked: CoverId[] = [];
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export const quote = {
  get: () => picked,
  toggle(id: CoverId) {
    picked = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
    emit();
  },
  add(id: CoverId) {
    if (!picked.includes(id)) { picked = [...picked, id]; emit(); }
  },
  clear() { picked = []; emit(); },
  subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
};

const empty: CoverId[] = [];
export function usePicked() {
  return useSyncExternalStore(quote.subscribe, quote.get, () => empty);
}
