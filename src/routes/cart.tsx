import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, Trash2, Plus as PlusIcon } from "lucide-react";
import { KioskShell } from "@/components/kiosk/KioskShell";
import { useCartStore, useCartTotals } from "@/lib/cart-store";
import { formatPrice } from "@/lib/kiosk-context";
import { PRODUCTS } from "@/lib/menu";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — BITE&CO Kiosk" }] }),
  component: CartPage,
});

function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const addItem = useCartStore((s) => s.addItem);
  const { count, subtotal, tax, total } = useCartTotals();
  const navigate = useNavigate();

  const upsells = PRODUCTS.filter((p) => ["fries", "drink-cola", "dessert-sundae"].includes(p.id));

  if (count === 0) {
    return (
      <KioskShell back={{ to: "/menu" }} title="Your Cart">
        <div className="flex h-full flex-col items-center justify-center px-8 text-center">
          <div className="grid h-24 w-24 place-items-center rounded-full bg-secondary text-4xl">🛒</div>
          <h2 className="font-display mt-6 text-2xl font-extrabold">Your cart is empty</h2>
          <p className="mt-2 text-sm text-muted-foreground">Browse the menu and add your favourites.</p>
          <Link
            to="/menu"
            className="mt-8 flex h-14 items-center justify-center rounded-full bg-primary px-8 text-primary-foreground font-display font-bold uppercase tracking-wide"
          >
            Browse Menu
          </Link>
        </div>
      </KioskShell>
    );
  }

  return (
    <KioskShell
      back={{ to: "/menu" }}
      title={`Cart (${count})`}
      footer={
        <div className="flex flex-col gap-2">
          <Link
            to="/menu"
            className="flex h-12 items-center justify-center rounded-full border border-border bg-surface text-sm font-bold text-foreground"
          >
            Add more items
          </Link>
          <button
            onClick={() => navigate({ to: "/checkout" })}
            className="flex h-16 items-center justify-between rounded-full bg-primary px-6 text-primary-foreground shadow-soft transition active:scale-[0.98]"
          >
            <span className="font-display text-base font-bold uppercase tracking-wide">Checkout</span>
            <span className="font-display text-lg font-extrabold tabular-nums">{formatPrice(total)}</span>
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-3 px-5 py-5">
        {items.map((it) => (
          <div key={it.lineId} className="flex gap-3 rounded-3xl bg-surface p-3 shadow-soft">
            <img
              src={it.product.image}
              alt={it.product.name}
              className="h-24 w-24 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display line-clamp-1 text-base font-bold">{it.product.name}</h3>
                <button
                  onClick={() => removeItem(it.lineId)}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground active:scale-90"
                  aria-label="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              {it.modifiers.length > 0 && (
                <p className="mt-1 line-clamp-2 text-xs leading-snug text-muted-foreground">
                  {it.modifiers.map((m) => m.optionLabel).join(" • ")}
                </p>
              )}
              <div className="mt-auto flex items-center justify-between pt-2">
                <div className="flex items-center gap-1 rounded-full bg-secondary p-1">
                  <button
                    onClick={() => updateQty(it.lineId, it.quantity - 1)}
                    className="grid h-9 w-9 place-items-center rounded-full bg-surface active:scale-90"
                    aria-label="Decrease"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-display w-7 text-center text-sm font-bold tabular-nums">
                    {it.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(it.lineId, it.quantity + 1)}
                    className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground active:scale-90"
                    aria-label="Increase"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="font-display text-base font-extrabold tabular-nums">
                  {formatPrice(+(it.unitPrice * it.quantity).toFixed(2))}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Upsell */}
        <section className="mt-3 rounded-3xl bg-primary-soft p-4">
          <h3 className="font-display text-base font-extrabold text-primary">Add something extra?</h3>
          <p className="text-xs text-foreground/70">Complete your meal with these favourites.</p>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {upsells.map((p) => (
              <button
                key={p.id}
                onClick={() => addItem({ product: p, quantity: 1, modifiers: [], unitPrice: p.price })}
                className="flex w-32 shrink-0 flex-col items-start gap-2 rounded-2xl bg-surface p-2 text-start shadow-soft active:scale-95"
              >
                <img src={p.image} alt={p.name} className="h-20 w-full rounded-xl object-cover" />
                <span className="font-display line-clamp-1 text-xs font-bold">{p.name}</span>
                <span className="flex w-full items-center justify-between">
                  <span className="font-display text-sm font-extrabold">{formatPrice(p.price)}</span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground">
                    <PlusIcon className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Totals */}
        <section className="mt-3 rounded-3xl bg-surface p-5 shadow-soft">
          <Row label="Subtotal" value={formatPrice(subtotal)} />
          <Row label="Tax (5%)" value={formatPrice(tax)} />
          <div className="my-3 border-t border-dashed border-border" />
          <Row label="Total" value={formatPrice(total)} large />
        </section>
      </div>
    </KioskShell>
  );
}

function Row({ label, value, large }: { label: string; value: string; large?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className={large ? "font-display text-lg font-extrabold" : "text-sm text-muted-foreground"}>
        {label}
      </span>
      <span className={large ? "font-display text-xl font-extrabold tabular-nums" : "text-sm font-semibold tabular-nums"}>
        {value}
      </span>
    </div>
  );
}
