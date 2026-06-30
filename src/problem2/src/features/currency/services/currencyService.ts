import client from "../../../shared/api/client";
import type { RawTokenPrice, Currency } from "../types";

const PRICES_ENDPOINT = "/prices.json";

export async function fetchRawPrices(): Promise<RawTokenPrice[]> {
  const { data } = await client.get<RawTokenPrice[]>(PRICES_ENDPOINT);
  return data;
}

export function deduplicateByLatest(raw: RawTokenPrice[]): RawTokenPrice[] {
  const map = new Map<string, RawTokenPrice>();
  for (const item of raw) {
    const existing = map.get(item.currency);
    if (!existing || new Date(item.date) > new Date(existing.date)) {
      map.set(item.currency, item);
    }
  }
  return Array.from(map.values());
}

export function transformToCurrencies(raw: RawTokenPrice[]): Currency[] {
  return deduplicateByLatest(raw)
    .filter((item) => item.price > 0)
    .map((item) => ({
      symbol: item.currency,
      price: item.price,
      lastUpdated: item.date,
    }))
    .sort((a, b) => a.symbol.localeCompare(b.symbol));
}

export async function getCurrencies(): Promise<Currency[]> {
  const raw = await fetchRawPrices();
  return transformToCurrencies(raw);
}
