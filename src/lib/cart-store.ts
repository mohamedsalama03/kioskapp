import { create } from "zustand";
import type { Product } from "./menu";

export type CartItemModifier = {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionLabel: string;
  priceDelta: number;
};

export type CartItem = {
  lineId: string;
  product: Product;
  quantity: number;
  modifiers: CartItemModifier[];
  unitPrice: number; // base + modifiers
  note?: string;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "lineId">) => void;
  updateQty: (lineId: string, qty: number) => void;
  removeItem: (lineId: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (item) =>
    set((s) => ({
      items: [
        ...s.items,
        { ...item, lineId: `${item.product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
      ],
    })),
  updateQty: (lineId, qty) =>
    set((s) => ({
      items: s.items
        .map((it) => (it.lineId === lineId ? { ...it, quantity: Math.max(0, qty) } : it))
        .filter((it) => it.quantity > 0),
    })),
  removeItem: (lineId) => set((s) => ({ items: s.items.filter((it) => it.lineId !== lineId) })),
  clear: () => set({ items: [] }),
}));

export const useCartTotals = () => {
  const items = useCartStore((s) => s.items);
  const count = items.reduce((n, it) => n + it.quantity, 0);
  const subtotal = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
  const tax = +(subtotal * 0.05).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);
  return { count, subtotal: +subtotal.toFixed(2), tax, total };
};
