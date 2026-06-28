import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { useKiosk } from "@/lib/kiosk-context";
import { BrandMark } from "@/components/kiosk/KioskShell";
import heroBurger from "@/assets/hero-burger.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BITE&CO Kiosk — Tap to Order" },
      { name: "description", content: "Self-ordering kiosk. Tap to start your order." },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  const { lang, setLang, setOrderType, setOrderNumber } = useKiosk();

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-[640px] flex-col overflow-hidden bg-background">
      {/* Background image with gradient overlay */}
      <div className="absolute inset-0">
        <img src={heroBurger} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/55 to-foreground/95" />
      </div>

      <div className="relative z-10 flex h-full flex-col px-6 pb-8 pt-8 text-background">
        {/* Top: brand + lang */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark size="md" />
            <div>
              <span className="font-display block text-xl font-extrabold leading-tight text-background">BITE&CO</span>
              <span className="block text-xs font-medium uppercase tracking-[0.18em] text-background/70">
                Self Order
              </span>
            </div>
          </div>

          <div className="flex rounded-full bg-background/15 p-1 backdrop-blur-md ring-1 ring-background/20">
            {(["en", "ar"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={
                  "rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide transition " +
                  (lang === l ? "bg-background text-foreground" : "text-background/80")
                }
              >
                {l === "en" ? "English" : "العربية"}
              </button>
            ))}
          </div>
        </div>

        {/* Promo ribbon */}
        <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary/95 px-4 py-2 text-xs font-bold uppercase tracking-wide text-primary-foreground shadow-glow">
          <Sparkles className="h-3.5 w-3.5" />
          Today: Family Bucket Deal — Save 20%
        </div>

        {/* Headline */}
        <div className="mt-auto">
          <h1 className="font-display text-[clamp(2.5rem,9vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-background">
            Crave it.<br />
            <span className="text-primary">Tap it.</span><br />
            Taste it.
          </h1>
          <p className="mt-4 max-w-md text-base font-medium text-background/80">
            Build your perfect meal in seconds. Skip the line, eat what you love.
          </p>
        </div>

        {/* CTA */}
        <Link
          to="/order-type"
          onClick={() => { setOrderType(null); setOrderNumber(null); }}
          className="mt-8 flex h-20 w-full items-center justify-between rounded-full bg-primary px-8 text-primary-foreground shadow-glow transition active:scale-[0.98]"
        >
          <span className="font-display text-2xl font-extrabold uppercase tracking-wide">Start Order</span>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-background text-foreground">
            <ArrowRight className="h-6 w-6" strokeWidth={3} />
          </span>
        </Link>

        <p className="mt-4 text-center text-xs font-medium text-background/60">
          Tap anywhere on the screen to begin
        </p>
      </div>
    </div>
  );
}
