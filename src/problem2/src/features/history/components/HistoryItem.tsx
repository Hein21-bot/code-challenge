import { ArrowRight, Trash2 } from "lucide-react";
import type { HistoryRecord } from "../types";
import { formatAmount } from "../../../shared/utils/format";

interface HistoryItemProps {
  record: HistoryRecord;
  onDelete: (id: string) => void;
}

export function HistoryItem({ record, onDelete }: HistoryItemProps) {
  const date = new Date(record.timestamp);
  const dateStr = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timeStr = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="group flex items-center justify-between py-3 px-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-sm font-medium flex-wrap">
          <span className="whitespace-nowrap">
            {formatAmount(record.fromAmount, 4)} {record.fromCurrency}
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <span className="text-primary whitespace-nowrap">
            {formatAmount(record.convertedAmount, 4)} {record.toCurrency}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-1 text-xs text-gray-400 dark:text-gray-500 flex-wrap">
          <span>
            1 {record.fromCurrency} = {formatAmount(record.exchangeRate, 4)}{" "}
            {record.toCurrency}
          </span>
          <span className="hidden sm:inline">·</span>
          <span>
            {dateStr}, {timeStr}
          </span>
        </div>
      </div>

      <button
        onClick={() => onDelete(record.id)}
        className="ml-2 p-2 rounded-lg sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-all cursor-pointer focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-400/50"
        aria-label={`Delete conversion ${record.fromAmount} ${record.fromCurrency} to ${record.toCurrency}`}
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
