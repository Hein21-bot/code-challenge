import { formatAmount, formatRate } from "../../../shared/utils/format";

interface ExchangeResultProps {
  convertedAmount: number;
  rate: number;
  fromCurrency: string;
  toCurrency: string;
}

export function ExchangeResult({
  convertedAmount,
  rate,
  fromCurrency,
  toCurrency,
}: ExchangeResultProps) {
  const hasResult = convertedAmount > 0 && rate > 0;

  return (
    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800">
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
        You receive
      </p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">
        {hasResult
          ? `${formatAmount(convertedAmount)} ${toCurrency}`
          : "—"}
      </p>
      {hasResult && (
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
          {formatRate(fromCurrency, toCurrency, rate)}
        </p>
      )}
    </div>
  );
}
