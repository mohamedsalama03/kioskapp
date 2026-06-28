import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type OrderType = "dine-in" | "takeaway" | null;
export type Lang = "en" | "ar";

type KioskCtx = {
  orderType: OrderType;
  setOrderType: (t: OrderType) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  orderNumber: string | null;
  setOrderNumber: (n: string | null) => void;
};

const Ctx = createContext<KioskCtx | null>(null);

export function KioskProvider({ children }: { children: ReactNode }) {
  const [orderType, setOrderType] = useState<OrderType>(null);
  const [lang, setLang] = useState<Lang>("en");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  const value = useMemo(
    () => ({ orderType, setOrderType, lang, setLang, orderNumber, setOrderNumber }),
    [orderType, lang, orderNumber],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useKiosk() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useKiosk must be used inside KioskProvider");
  return v;
}

export const formatPrice = (n: number) => `$${n.toFixed(2)}`;
