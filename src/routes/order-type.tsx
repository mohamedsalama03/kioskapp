import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Utensils, ShoppingBag, ArrowRight } from "lucide-react";
import { KioskShell } from "@/components/kiosk/KioskShell";
import { useKiosk, type OrderType } from "@/lib/kiosk-context";

export const Route = createFileRoute("/order-type")({
  head: () => ({ meta: [{ title: "Order Type — BITE&CO Kiosk" }] }),
  component: OrderTypePage,
});

function OrderTypePage() {
  const { setOrderType } = useKiosk();
  const navigate = useNavigate();

  const choose = (t: OrderType) => {
    setOrderType(t);
    navigate({ to: "/menu" });
  };

  return (
    <KioskShell back={{ to: "/" }} showCart={false} title="How would you like it?">
      <div className="flex h-full flex-col gap-4 px-5 py-6">
        <p className="text-sm font-medium text-muted-foreground">Choose your preferred service style.</p>

        <button
          onClick={() => choose("dine-in")}
          className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[2rem] bg-surface p-7 text-start shadow-card transition active:scale-[0.99]"
        >
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-primary-soft text-primary">
            <Utensils className="h-10 w-10" strokeWidth={2} />
          </div>
          <div className="mt-6">
            <h2 className="font-display text-3xl font-extrabold text-ink">Dine In</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Enjoy your meal at our restaurant. We&apos;ll bring it to your table.
            </p>
          </div>
          <ChooseArrow />
          <DecorBlob className="-right-10 -top-10 bg-primary/8" />
        </button>

        <button
          onClick={() => choose("takeaway")}
          className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[2rem] bg-foreground p-7 text-start text-background shadow-card transition active:scale-[0.99]"
        >
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-background/15 text-background">
            <ShoppingBag className="h-10 w-10" strokeWidth={2} />
          </div>
          <div className="mt-6">
            <h2 className="font-display text-3xl font-extrabold">Takeaway</h2>
            <p className="mt-2 text-sm leading-relaxed text-background/70">
              Grab your order to go. Ready for pickup at the counter.
            </p>
          </div>
          <ChooseArrow inverted />
          <DecorBlob className="-right-10 -top-10 bg-background/8" />
        </button>
      </div>
    </KioskShell>
  );
}

function ChooseArrow({ inverted }: { inverted?: boolean }) {
  return (
    <div
      className={
        "mt-6 flex items-center justify-between rounded-full px-5 py-4 " +
        (inverted ? "bg-background/10" : "bg-secondary")
      }
    >
      <span className="font-display text-sm font-bold uppercase tracking-wide">Select</span>
      <span
        className={
          "grid h-10 w-10 place-items-center rounded-full " +
          (inverted ? "bg-background text-foreground" : "bg-primary text-primary-foreground")
        }
      >
        <ArrowRight className="h-4 w-4" strokeWidth={3} />
      </span>
    </div>
  );
}

function DecorBlob({ className }: { className?: string }) {
  return <div className={"pointer-events-none absolute h-48 w-48 rounded-full blur-3xl " + (className || "")} />;
}
