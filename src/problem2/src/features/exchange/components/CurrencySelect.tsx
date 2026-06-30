import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { Currency } from "../../currency/types";

interface CurrencySelectProps {
  label: string;
  value: string;
  onChange: (symbol: string) => void;
  currencies: Currency[];
  error?: string;
}

const TOKEN_ICON_URL = import.meta.env.VITE_TOKEN_ICONS_BASE_URL as string

export function CurrencySelect({
  label,
  value,
  onChange,
  currencies,
  error,
}: CurrencySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = currencies.filter((c) =>
    c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const selected = currencies.find((c) => c.symbol === value);
  const errorId = `${label}-error`;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (symbol: string) => {
      onChange(symbol);
      setOpen(false);
      setSearch("");
    },
    [onChange]
  );

  return (
    <div
      className="relative flex flex-col gap-1.5"
      ref={containerRef}
    >
      <label
        id={`${label}-label`}
        className="text-sm font-medium text-gray-600 dark:text-gray-400"
      >
        {label}
      </label>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-labelledby={`${label}-label`}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border font-medium transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50 ${error
          ? "border-red-400"
          : "border-gray-200 dark:border-gray-700 hover:border-primary/50"
          }`}
      >
        <div className="flex items-center gap-3">
          {selected ? (
            <>
              <img
                src={`${TOKEN_ICON_URL}/${selected.symbol}.svg`}
                alt=""
                className="w-6 h-6 rounded-full"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <span>{selected.symbol}</span>
            </>
          ) : (
            <span className="text-gray-400">Select currency</span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""
            }`}
        />
      </button>

      {open && (
        <div
          className="absolute top-full left-0 right-0 z-50 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl max-h-64 overflow-hidden flex flex-col"
          role="listbox"
          aria-labelledby={`${label}-label`}
        >
          <div className="p-2 border-b border-gray-100 dark:border-gray-700">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg outline-none text-sm border border-transparent focus:border-primary/50"
                aria-label="Search currencies"
                autoFocus
              />
            </div>
          </div>

          <div className="overflow-y-auto flex-1 p-1">
            {filtered.length === 0 ? (
              <p className="p-4 text-center text-sm text-gray-400">
                No currencies found
              </p>
            ) : (
              filtered.map((currency) => (
                <button
                  key={currency.symbol}
                  type="button"
                  role="option"
                  aria-selected={value === currency.symbol}
                  onClick={() => handleSelect(currency.symbol)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${value === currency.symbol
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-gray-50 dark:hover:bg-gray-700/50"
                    }`}
                >
                  <img
                    src={`${TOKEN_ICON_URL}/${currency.symbol}.svg`}
                    alt=""
                    className="w-5 h-5 rounded-full"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <span className="font-medium text-sm">
                    {currency.symbol}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      <div className="h-5">
        {error && (
          <span id={errorId} className="text-xs text-red-500" role="alert">
            {error}
          </span>
        )}
      </div>
    </div>
  );
}
