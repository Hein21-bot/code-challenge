import { CheckCircle, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import type { ConversionSuccess } from "../hooks/useExchange";
import { formatAmount, formatRate } from "../../../shared/utils/format";
import { Button } from "../../../shared/components/Button";

interface ConversionSuccessCardProps {
  data: ConversionSuccess;
  onNewConversion: () => void;
}

export function ConversionSuccessCard({
  data,
  onNewConversion,
}: ConversionSuccessCardProps) {
  const date = new Date(data.timestamp);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const timeStr = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-6">
      {/* Success header */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-green-500" />
        </div>
        <p className="text-lg font-semibold text-green-600 dark:text-green-400">
          Conversion Successful
        </p>
      </div>

      {/* Conversion details */}
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-5 space-y-4">
        {/* From */}
        <div className="text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">
            From
          </p>
          <p className="text-xl font-bold">
            {formatAmount(data.fromAmount, 4)} {data.fromCurrency}
          </p>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <ArrowDown className="w-5 h-5 text-gray-300 dark:text-gray-600" />
        </div>

        {/* To */}
        <div className="text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">
            Converted Amount
          </p>
          <p className="text-xl font-bold text-primary">
            {formatAmount(data.convertedAmount, 4)} {data.toCurrency}
          </p>
        </div>

        {/* Rate */}
        <div className="pt-3 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">
            Exchange Rate
          </p>
          <p className="text-sm font-medium">
            {formatRate(data.fromCurrency, data.toCurrency, data.exchangeRate)}
          </p>
        </div>

        {/* Date & Time */}
        <div className="text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            {dateStr} at {timeStr}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={onNewConversion} className="flex-1">
          New Conversion
        </Button>
        <Link to="/history" className="flex-1">
          <Button variant="ghost" className="w-full">
            View History
          </Button>
        </Link>
      </div>
    </div>
  );
}
