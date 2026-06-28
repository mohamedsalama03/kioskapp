import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { KioskShell } from "@/components/kiosk/KioskShell";
import { ProductCard } from "@/components/kiosk/ProductCard";
import { ProductDetailSheet } from "@/components/kiosk/ProductDetailSheet";
import { CATEGORIES, PRODUCTS, type Product } from "@/lib/menu";
import { useCartTotals } from "@/lib/cart-store";
import { formatPrice } from "@/lib/kiosk-context";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [{ title: "Menu — BITE&CO Kiosk" }] }),
  component: MenuPage,
});

function MenuPage() {
  const [activeCat, setActiveCat] = useState<string>(CATEGORIES[0].id);
  const [selected, setSelected] = useState<Product | null>(null);
  const { count, subtotal } = useCartTotals();
  const navigate = useNavigate();

  const products = PRODUCTS.filter((p) => p.category === activeCat);

  return (
    <KioskShell
      back={{ to: "/order-type" }}
      title="Our Menu"
      contentClassName="pb-4"
      footer={
        count > 0 ? (
          <button
            onClick={() => navigate({ to: "/cart" })}
            className="flex h-16 w-full items-center justify-between rounded-full bg-primary px-6 text-primary-foreground shadow-soft transition active:scale-[0.98]"
          >
            <span className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-background/20 text-base font-extrabold">
                {count}
              </span>
              <span className="font-display text-base font-bold uppercase tracking-wide">View Cart</span>
            </span>
            <span className="font-display text-lg font-extrabold tabular-nums">{formatPrice(subtotal)}</span>
          </button>
        ) : (
          <Link
            to="/cart"
            className="flex h-14 w-full items-center justify-center rounded-full bg-secondary text-muted-foreground"
          >
            <span className="text-sm font-semibold">Your cart is empty — pick something tasty</span>
          </Link>
        )
      }
    >
      {/* Category pills */}
      <div className="sticky top-0 z-10 -mt-0 border-b border-border/50 bg-background/95 px-5 py-3 backdrop-blur-md">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((c) => {
            const active = c.id === activeCat;
            return (
              <button
                key={c.id}
                onClick={() => setActiveCat(c.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition active:scale-95",
                  active
                    ? "bg-foreground text-background shadow-soft"
                    : "bg-surface text-foreground border border-border",
                )}
              >
                <span className="text-base leading-none">{c.icon}</span>
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category banner */}
      <div className="px-5 pt-5">
        <h2 className="font-display text-2xl font-extrabold text-ink">
          {CATEGORIES.find((c) => c.id === activeCat)?.name}
        </h2>
        <p className="mt-1 text-xs font-medium text-muted-foreground">
          {products.length} item{products.length === 1 ? "" : "s"} • Tap to customise
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 px-5 pb-6 pt-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onClick={() => setSelected(p)} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="px-5 py-12 text-center text-sm text-muted-foreground">
          Nothing here yet. Try another category.
        </div>
      )}

      {/* Featured upsell footer */}
      <div className="mx-5 mb-6 rounded-3xl bg-foreground p-5 text-background">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wide text-primary">Hungry?</p>
            <h3 className="font-display mt-1 text-xl font-extrabold leading-tight">
              Make it a combo & save $2
            </h3>
          </div>
          <button
            onClick={() => setActiveCat("meals")}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground active:scale-95"
            aria-label="Browse meals"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>
      </div>

      <ProductDetailSheet product={selected} onClose={() => setSelected(null)} />
    </KioskShell>
  );
}
