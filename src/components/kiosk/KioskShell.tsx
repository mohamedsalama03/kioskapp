import { Link } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag, Utensils, ShoppingCart } from "lucide-react";
import type { ReactNode } from "react";
import { useKiosk } from "@/lib/kiosk-context";
import { useCartTotals } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  back?: { to: string; label?: string } | null;
  showCart?: boolean;
  title?: string;
  /** className for the scrollable content wrapper */
  contentClassName?: string;
  /** content rendered as sticky bottom action bar */
  footer?: ReactNode;
};

export function KioskShell({ children, back, showCart = true, title, contentClassName, footer }: Props) {
  const { orderType, lang, setLang } = useKiosk();
  const { count } = useCartTotals();

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[640px] flex-col overflow-hidden bg-background">
      {/* Header */}
      <header className="z-20 flex items-center justify-between gap-3 border-b border-border/60 bg-surface/80 px-5 py-4 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-3">
          {back ? (
            <Link
              to={back.to}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-secondary text-foreground transition active:scale-95"
              aria-label="Back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
          ) : (
            <BrandMark />
          )}
          <div className="min-w-0">
            {title ? (
              <h1 className="font-display truncate text-lg font-bold leading-tight">{title}</h1>
            ) : (
              <span className="font-display block text-base font-bold leading-tight">BITE&CO</span>
            )}
            {orderType && (
              <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                {orderType === "dine-in" ? <Utensils className="h-3 w-3" /> : <ShoppingBag className="h-3 w-3" />}
                {orderType === "dine-in" ? "Dine In" : "Takeaway"}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="rounded-full border border-border bg-surface px-3 py-2 text-xs font-bold uppercase tracking-wide text-foreground active:scale-95"
            aria-label="Toggle language"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>
          {showCart && (
            <Link
              to="/cart"
              className="relative grid h-12 w-12 place-items-center rounded-full bg-foreground text-background active:scale-95"
              aria-label={`Cart, ${count} items`}
            >
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <span className="animate-pop absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground ring-2 ring-surface">
                  {count}
                </span>
              )}
            </Link>
          )}
        </div>
      </header>

      {/* Content */}
      <main className={cn("relative flex-1 overflow-y-auto", contentClassName)}>{children}</main>

      {/* Sticky footer */}
      {footer && (
        <div className="z-20 border-t border-border/60 bg-surface/95 px-5 pb-6 pt-4 backdrop-blur-md">
          {footer}
        </div>
      )}
    </div>
  );
}

export function BrandMark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? "h-16 w-16" : size === "sm" ? "h-10 w-10" : "h-12 w-12";
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";
  return (
    <div className={cn("grid shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-soft", dim)}>
      <span className={cn("font-display font-extrabold leading-none", text)}>B</span>
    </div>
  );
}
