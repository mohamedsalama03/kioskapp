import { Plus } from "lucide-react";
import type { Product } from "@/lib/menu";
import { formatPrice } from "@/lib/kiosk-context";
import { cn } from "@/lib/utils";

const BADGE_STYLES: Record<NonNullable<Product["badge"]>, string> = {
  "Best Seller": "bg-primary text-primary-foreground",
  New: "bg-foreground text-background",
  Offer: "bg-warning text-foreground",
  Spicy: "bg-destructive text-destructive-foreground",
};

export function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-surface text-start shadow-card transition active:scale-[0.98]"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-active:scale-105"
        />
        {product.badge && (
          <span
            className={cn(
              "absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-soft",
              BADGE_STYLES[product.badge],
            )}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-display line-clamp-1 text-base font-bold text-ink">{product.name}</h3>
        <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">{product.description}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-display text-lg font-extrabold text-foreground">{formatPrice(product.price)}</span>
          <span
            className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft transition group-active:scale-95"
            aria-hidden
          >
            <Plus className="h-5 w-5" strokeWidth={3} />
          </span>
        </div>
      </div>
    </button>
  );
}
