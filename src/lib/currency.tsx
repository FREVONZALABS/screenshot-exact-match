import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import type { Currency } from "./pricing";

const KEY = "frevonza.currency";

type Ctx = { currency: Currency; setCurrency: (c: Currency) => void };
const CurrencyContext = createContext<Ctx>({ currency: "INR", setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setState] = useState<Currency>("INR");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY);
      if (saved === "INR" || saved === "USD") setState(saved);
    } catch {
      // storage unavailable: keep the default
    }
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setState(c);
    try {
      window.localStorage.setItem(KEY, c);
    } catch {
      // ignore
    }
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
