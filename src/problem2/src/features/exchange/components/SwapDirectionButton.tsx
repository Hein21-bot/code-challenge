import { ArrowLeftRight } from "lucide-react";

interface SwapDirectionButtonProps {
  onClick: () => void;
}

export function SwapDirectionButton({ onClick }: SwapDirectionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Swap currencies"
      className="p-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-primary/50 shadow-sm transition-all cursor-pointer active:scale-90 focus:outline-none focus:ring-2 focus:ring-primary/50"
    >
      <ArrowLeftRight className="w-4 h-4 text-primary" />
    </button>
  );
}
