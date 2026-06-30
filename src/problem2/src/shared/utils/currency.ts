import type { Currency } from "../../features/currency/types";

export function getPrice(currencies: Currency[], symbol: string): number {
  if (!symbol) return 0;
  const found = currencies.find((c) => c.symbol === symbol);
  if (!found || !found.price || found.price <= 0) return 0;
  return found.price;
}

export function getRate(
  currencies: Currency[],
  from: string,
  to: string
): number {
  if (!from || !to || from === to) return 0;
  const fromPrice = getPrice(currencies, from);
  const toPrice = getPrice(currencies, to);
  if (!fromPrice || !toPrice) return 0;
  return fromPrice / toPrice;
}

export function convert(amount: number, rate: number): number {
  if (!isFinite(amount) || amount <= 0) return 0;
  if (!isFinite(rate) || rate <= 0) return 0;
  return Number((amount * rate).toFixed(6));
}

export function parseAmount(raw: string): number {
  if (!raw || raw.trim() === "") return 0;
  const parsed = parseFloat(raw);
  if (!isFinite(parsed) || parsed < 0) return 0;
  return parsed;
}

export function canConvert(
  amount: string,
  from: string,
  to: string
): boolean {
  const parsedAmount = parseAmount(amount);
  return parsedAmount > 0 && !!from && !!to && from !== to;
}
