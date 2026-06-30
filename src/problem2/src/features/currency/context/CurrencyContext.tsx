import {
  createContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Currency, CurrencyState } from "../types";
import { getCurrencies } from "../services/currencyService";
import { toastSuccess, toastError } from "../../../shared/utils/toast";

const CACHE_KEY = "currency-exchange-prices";
const CACHE_TTL_MS = 5 * 60 * 1000;

interface CurrencyContextValue extends CurrencyState {
  refresh: () => Promise<void>;
}

export const CurrencyContext = createContext<CurrencyContextValue | undefined>(
  undefined
);

function loadCache(): { currencies: Currency[]; lastFetched: number } | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.lastFetched < CACHE_TTL_MS) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function saveCache(currencies: Currency[]) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ currencies, lastFetched: Date.now() })
    );
  } catch {
  }
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CurrencyState>(() => {
    const cached = loadCache();
    return {
      currencies: cached?.currencies ?? [],
      loading: !cached,
      error: null,
      lastFetched: cached?.lastFetched ?? null,
    };
  });

  const fetchData = useCallback(async (showToast = false) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const currencies = await getCurrencies();
      if (currencies.length === 0) {
        throw new Error("No currency data available");
      }
      saveCache(currencies);
      setState({
        currencies,
        loading: false,
        error: null,
        lastFetched: Date.now(),
      });
      if (showToast) toastSuccess("Exchange rates updated");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch currencies";
      setState((prev) => ({
        ...prev,
        loading: false,
        error: message,
      }));
      if (showToast) toastError(message);
    }
  }, []);

  useEffect(() => {
    const cached = loadCache();
    if (cached) {
      setState({
        currencies: cached.currencies,
        loading: false,
        error: null,
        lastFetched: cached.lastFetched,
      });
    } else {
      fetchData(false);
    }
  }, [fetchData]);

  const refresh = useCallback(() => fetchData(true), [fetchData]);

  return (
    <CurrencyContext.Provider value={{ ...state, refresh }}>
      {children}
    </CurrencyContext.Provider>
  );
}
