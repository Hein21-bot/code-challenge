import { useContext } from "react";
import { CurrencyContext } from "../context/CurrencyContext";

export function useCurrencies() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrencies must be used within CurrencyProvider");
  }
  return ctx;
}
