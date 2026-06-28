import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CreditCard, QrCode, Wallet, Check } from "lucide-react";
import { KioskShell } from "@/components/kiosk/KioskShell";
import { useCartStore, useCartTotals } from "@/lib/cart-store";
import { useKiosk, formatPrice } from "@/lib/kiosk-context";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — BITE&CO Kiosk" }] }),
  component: CheckoutPage,
});

type Method = "counter" | "card" | "qr";

const METHODS: { id: Method; title: string; desc: string; icon: React.ReactNode }[] = [
  { id: "counter", title: "Pay at Counter", desc: "Take your order number to the cashier.", icon: <Wallet className="h-6 w-6" /> },
  { id: "card", title: "Card Payment", desc: "Insert, tap or swipe your card.", icon: <CreditCard className="h-6 w-6" /> },
  { id: "qr", title: "QR / Wallet Pay", desc: "Scan the QR code with your phone.", icon: <QrCode className="h-6 w-6" /> },
];

function CheckoutPage() {
  const { total, count } = useCartTotals();
  const clear = useCartStore((s) => s.clear);
  const { setOrderNumber } = useKiosk();
  const navigate = useNavigate();
  const [method, setMethod] = useState<Method>("counter");
  const [processing, setProcessing] = useState(false);

  const confirm = () => {
    setProcessing(true);
    setTimeout(() => {
      const num = `A${100 + Math.floor(Math.random() * 900)}`;
      setOrderNumber(num);
      clear();
      navigate({ to: "/confirmation" });
    }, 1100);
  };

  return (
    <KioskShell
      back={{ to: "/cart" }}
      title="Checkout"
      footer={
        <button
          onClick={confirm}
          disabled={processing || count === 0}
          className="flex h-16 w-full items-center justify-between rounded-full bg-primary px-6 text-primary-foreground shadow-soft transition active:scale-[0.98] disabled:opacity-70"
        >
          <span className="font-display text-base font-bold uppercase tracking-wide">
            {processing ? "Processing…" : `Confirm & ${method === "counter" ? "Get Number" : "Pay"}`}
          </span>
          <span className="font-display text-lg font-extrabold tabular-nums">{formatPrice(total)}</span>
        </button>
      }
    >
      <div className="flex flex-col gap-5 px-5 py-5">
        {/* Summary */}
        <section className="rounded-3xl bg-foreground p-5 text-background">
          <span className="text-[11px] font-bold uppercase tracking-wide text-background/60">Order Total</span>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span className="font-display text-4xl font-extrabold tabular-nums">{formatPrice(total)}</span>
            <span className="text-xs font-medium text-background/70">{count} item{count === 1 ? "" : "s"}</span>
          </div>
        </section>

        <div>
          <h2 className="font-display text-lg font-extrabold text-ink">Choose payment method</h2>
          <p className="mt-1 text-xs text-muted-foreground">Tap a card to select.</p>
        </div>

        {METHODS.map((m) => {
          const active = method === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              className={cn(
                "flex items-center gap-4 rounded-3xl border-2 p-5 text-start transition active:scale-[0.99]",
                active ? "border-primary bg-primary-soft shadow-soft" : "border-border bg-surface",
              )}
            >
              <div
                className={cn(
                  "grid h-14 w-14 shrink-0 place-items-center rounded-2xl",
                  active ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground",
                )}
              >
                {m.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base font-extrabold">{m.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{m.desc}</p>
              </div>
              <div
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full border-2",
                  active ? "border-primary bg-primary text-primary-foreground" : "border-border",
                )}
              >
                {active && <Check className="h-4 w-4" strokeWidth={3} />}
              </div>
            </button>
          );
        })}

        {/* Method-specific helper */}
        <div className="rounded-3xl bg-secondary p-5">
          {method === "counter" && (
            <p className="text-sm font-medium text-foreground">
              After confirming, please take your <strong>order number</strong> to the cashier to complete payment.
            </p>
          )}
          {method === "card" && (
            <p className="text-sm font-medium text-foreground">
              The card terminal beside the kiosk will activate after you confirm. Follow the on-screen prompts.
            </p>
          )}
          {method === "qr" && (
            <p className="text-sm font-medium text-foreground">
              A QR code will appear after you confirm. Scan it with any banking or wallet app.
            </p>
          )}
        </div>

        {processing && (
          <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/50 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4 rounded-3xl bg-surface px-8 py-6 shadow-lift">
              <div className="relative grid h-16 w-16 place-items-center">
                <div className="animate-pulse-ring absolute inset-0 rounded-full bg-primary/30" />
                <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Wallet className="h-6 w-6" />
                </div>
              </div>
              <p className="font-display text-sm font-bold">Processing payment…</p>
            </div>
          </div>
        )}
      </div>
    </KioskShell>
  );
}
