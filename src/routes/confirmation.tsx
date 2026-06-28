import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Utensils, ShoppingBag } from "lucide-react";
import { useKiosk } from "@/lib/kiosk-context";

export const Route = createFileRoute("/confirmation")({
  head: () => ({ meta: [{ title: "Order Confirmed — BITE&CO Kiosk" }] }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { orderNumber, orderType, setOrderType, setOrderNumber } = useKiosk();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    if (!orderNumber) {
      navigate({ to: "/" });
      return;
    }
    const t = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [orderNumber, navigate]);

  useEffect(() => {
    if (countdown <= 0) reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countdown]);

  const reset = () => {
    setOrderType(null);
    setOrderNumber(null);
    navigate({ to: "/" });
  };

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[640px] flex-col overflow-hidden bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        {/* Success check */}
        <div className="relative grid h-32 w-32 place-items-center">
          <div className="animate-pulse-ring absolute inset-0 rounded-full bg-success/30" />
          <div className="animate-pop grid h-28 w-28 place-items-center rounded-full bg-success text-background shadow-lift">
            <svg viewBox="0 0 52 52" className="h-14 w-14">
              <path
                d="M14 27 L23 36 L40 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="60"
                strokeDashoffset="60"
                className="animate-draw-check"
              />
            </svg>
          </div>
        </div>

        <h1 className="font-display mt-8 text-3xl font-extrabold text-ink">Order Confirmed!</h1>
        <p className="mt-2 max-w-xs text-sm font-medium text-muted-foreground">
          Thank you. Your order has been received and is being prepared.
        </p>

        {/* Order number card */}
        <div className="mt-8 w-full max-w-sm rounded-[2rem] bg-foreground p-7 text-background shadow-lift">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-background/60">
            Your Order Number
          </span>
          <div className="font-display mt-2 text-7xl font-extrabold leading-none text-primary">
            #{orderNumber}
          </div>

          <div className="mt-5 flex items-center justify-between rounded-2xl bg-background/10 px-4 py-3 text-sm">
            <span className="text-background/70">Service</span>
            <span className="inline-flex items-center gap-2 font-bold text-background">
              {orderType === "dine-in" ? (
                <><Utensils className="h-4 w-4" /> Dine In</>
              ) : (
                <><ShoppingBag className="h-4 w-4" /> Takeaway</>
              )}
            </span>
          </div>
        </div>

        <p className="mt-8 max-w-xs text-sm font-medium text-foreground">
          Please wait until your number appears on the display screen.
        </p>
      </div>

      {/* Bottom action */}
      <div className="border-t border-border bg-surface px-5 pb-8 pt-5">
        <button
          onClick={reset}
          className="flex h-16 w-full items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition active:scale-[0.98]"
        >
          <span className="font-display text-base font-bold uppercase tracking-wide">
            Start New Order
          </span>
        </button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Auto-restart in {Math.max(0, countdown)}s
        </p>
      </div>
    </div>
  );
}
