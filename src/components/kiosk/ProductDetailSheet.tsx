import { useEffect, useMemo, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import type { Product, ModifierGroup } from "@/lib/menu";
import { formatPrice } from "@/lib/kiosk-context";
import { useCartStore, type CartItemModifier } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

type Props = {
  product: Product | null;
  onClose: () => void;
};

export function ProductDetailSheet({ product, onClose }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);
  const [selections, setSelections] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (!product) return;
    setQty(1);
    const initial: Record<string, string[]> = {};
    product.modifiers?.forEach((g) => {
      if (g.type === "single" && g.required && g.options[0]) initial[g.id] = [g.options[0].id];
      else initial[g.id] = [];
    });
    setSelections(initial);
  }, [product]);

  const flatModifiers = useMemo<CartItemModifier[]>(() => {
    if (!product?.modifiers) return [];
    const out: CartItemModifier[] = [];
    for (const g of product.modifiers) {
      const sel = selections[g.id] || [];
      for (const id of sel) {
        const opt = g.options.find((o) => o.id === id);
        if (opt) out.push({
          groupId: g.id, groupTitle: g.title, optionId: opt.id, optionLabel: opt.label,
          priceDelta: opt.priceDelta || 0,
        });
      }
    }
    return out;
  }, [product, selections]);

  const unitPrice = useMemo(() => {
    if (!product) return 0;
    return +(product.price + flatModifiers.reduce((s, m) => s + m.priceDelta, 0)).toFixed(2);
  }, [product, flatModifiers]);

  if (!product) return null;

  const toggle = (group: ModifierGroup, optionId: string) => {
    setSelections((prev) => {
      const cur = prev[group.id] || [];
      if (group.type === "single") return { ...prev, [group.id]: [optionId] };
      return { ...prev, [group.id]: cur.includes(optionId) ? cur.filter((x) => x !== optionId) : [...cur, optionId] };
    });
  };

  const onAdd = () => {
    addItem({ product, quantity: qty, modifiers: flatModifiers, unitPrice });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-foreground/40 backdrop-blur-sm">
      <div className="animate-bounce-in flex h-dvh w-full max-w-[640px] flex-col overflow-hidden bg-background">
        {/* Hero */}
        <div className="relative h-72 w-full shrink-0 overflow-hidden bg-secondary">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-surface/95 text-foreground shadow-card active:scale-95"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 pb-6">
          <div className="-mt-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-extrabold text-ink">{product.name}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
            </div>
            <span className="font-display shrink-0 rounded-full bg-primary px-4 py-2 text-base font-extrabold text-primary-foreground shadow-soft">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Quantity */}
          <div className="mt-6 flex items-center justify-between rounded-2xl bg-surface p-2 shadow-soft">
            <span className="pl-3 text-sm font-semibold">Quantity</span>
            <div className="flex items-center gap-1">
              <QtyBtn onClick={() => setQty((q) => Math.max(1, q - 1))} icon={<Minus className="h-4 w-4" />} />
              <span className="font-display w-10 text-center text-lg font-bold tabular-nums">{qty}</span>
              <QtyBtn onClick={() => setQty((q) => q + 1)} icon={<Plus className="h-4 w-4" />} primary />
            </div>
          </div>

          {/* Modifier groups */}
          {product.modifiers?.map((group) => (
            <section key={group.id} className="mt-6">
              <div className="mb-3 flex items-baseline justify-between">
                <h3 className="font-display text-base font-bold text-ink">
                  {group.title}
                  {group.required && <span className="ms-2 text-xs font-semibold uppercase text-primary">Required</span>}
                </h3>
                <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {group.type === "single" ? "Pick one" : "Pick any"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {group.options.map((opt) => {
                  const active = (selections[group.id] || []).includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggle(group, opt.id)}
                      className={cn(
                        "flex min-h-[60px] items-center justify-between rounded-2xl border-2 px-4 py-3 text-start transition active:scale-[0.98]",
                        active
                          ? "border-primary bg-primary-soft text-foreground shadow-soft"
                          : "border-border bg-surface text-foreground",
                      )}
                    >
                      <span className="font-semibold">{opt.label}</span>
                      {opt.priceDelta && opt.priceDelta > 0 ? (
                        <span className={cn("text-xs font-bold", active ? "text-primary" : "text-muted-foreground")}>
                          +{formatPrice(opt.priceDelta)}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Sticky action bar */}
        <div className="z-10 border-t border-border bg-surface/95 px-5 py-4 backdrop-blur-md">
          <button
            onClick={onAdd}
            className="flex h-16 w-full items-center justify-between rounded-full bg-primary px-6 text-primary-foreground shadow-soft transition active:scale-[0.98]"
          >
            <span className="font-display text-base font-bold uppercase tracking-wide">Add to Cart</span>
            <span className="font-display text-lg font-extrabold tabular-nums">
              {formatPrice(+(unitPrice * qty).toFixed(2))}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function QtyBtn({ onClick, icon, primary }: { onClick: () => void; icon: React.ReactNode; primary?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "grid h-11 w-11 place-items-center rounded-full transition active:scale-90",
        primary ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground",
      )}
    >
      {icon}
    </button>
  );
}
