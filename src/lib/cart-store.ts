import { useSyncExternalStore } from "react";
import { products as catalog, type Product } from "./pos-data";

export type CartItem = { product: Product; qty: number };
export type CartState = {
  items: CartItem[];
  discountPct: number;
  taxPct: number;
  customerId: string | null;
  note: string;
};

const STORAGE_KEY = "pospro:cart:v1";

const initial: CartState = { items: [], discountPct: 0, taxPct: 8, customerId: null, note: "" };

let state: CartState = initial;
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { items: { id: string; qty: number }[]; discountPct: number; taxPct: number; customerId: string | null; note: string };
      state = {
        items: parsed.items
          .map((i) => {
            const p = catalog.find((c) => c.id === i.id);
            return p ? { product: p, qty: i.qty } : null;
          })
          .filter(Boolean) as CartItem[],
        discountPct: parsed.discountPct ?? 0,
        taxPct: parsed.taxPct ?? 8,
        customerId: parsed.customerId ?? null,
        note: parsed.note ?? "",
      };
    }
  } catch {
    /* ignore */
  }
}

function persist() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      items: state.items.map((i) => ({ id: i.product.id, qty: i.qty })),
      discountPct: state.discountPct,
      taxPct: state.taxPct,
      customerId: state.customerId,
      note: state.note,
    }),
  );
}

function emit() {
  persist();
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

function getSnapshot() {
  return state;
}

function getServerSnapshot() {
  return initial;
}

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const cart = {
  add(product: Product, qty = 1) {
    const existing = state.items.find((i) => i.product.id === product.id);
    state = existing
      ? { ...state, items: state.items.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + qty } : i)) }
      : { ...state, items: [...state.items, { product, qty }] };
    emit();
  },
  remove(id: string) {
    state = { ...state, items: state.items.filter((i) => i.product.id !== id) };
    emit();
  },
  setQty(id: string, qty: number) {
    if (qty <= 0) return cart.remove(id);
    state = { ...state, items: state.items.map((i) => (i.product.id === id ? { ...i, qty } : i)) };
    emit();
  },
  clear() {
    state = { ...initial };
    emit();
  },
  setDiscount(p: number) { state = { ...state, discountPct: p }; emit(); },
  setTax(p: number) { state = { ...state, taxPct: p }; emit(); },
  setCustomer(id: string | null) { state = { ...state, customerId: id }; emit(); },
  setNote(n: string) { state = { ...state, note: n }; emit(); },
};

export function cartTotals(s: CartState) {
  const subtotal = s.items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const discount = (subtotal * s.discountPct) / 100;
  const taxed = subtotal - discount;
  const tax = (taxed * s.taxPct) / 100;
  const total = taxed + tax;
  const count = s.items.reduce((n, i) => n + i.qty, 0);
  return { subtotal, discount, tax, total, count };
}
