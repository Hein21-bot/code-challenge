import { ClockIcon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function HistoryEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
        <ClockIcon className="w-8 h-8 text-gray-400" />
      </div>
      <p className="text-lg font-medium text-gray-600 dark:text-gray-300">
        No conversion history yet
      </p>
      <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 mb-6">
        Your completed conversions will appear here.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        Make your first conversion
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
