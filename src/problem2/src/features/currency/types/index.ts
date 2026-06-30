export interface RawTokenPrice {
  currency: string;
  date: string;
  price: number;
}

export interface Currency {
  symbol: string;
  price: number;
  lastUpdated: string;
}

export interface CurrencyState {
  currencies: Currency[];
  loading: boolean;
  error: string | null;
  lastFetched: number | null;
}
