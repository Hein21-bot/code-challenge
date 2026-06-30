import { RefreshCw } from "lucide-react";
import { useCurrencies } from "../currency/hooks/useCurrencies";
import { Button } from "../../shared/components/Button";
import { Skeleton } from "../../shared/components/Skeleton";
import { getRelativeTime } from "../../shared/utils/time";
import { ExchangeCard } from "./components/ExchangeCard";
import { ExchangeForm } from "./components/ExchangeForm";

function ExchangeSkeleton() {
  return (
    <ExchangeCard>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-16" />
        </div>

        <div className="space-y-1.5">
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-5 w-full" />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex-1 w-full space-y-1.5">
            <Skeleton className="h-4 w-10" />
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-5 w-full" />
          </div>
          <Skeleton className="h-10 w-10 rounded-full shrink-0" />
          <div className="flex-1 w-full space-y-1.5">
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-5 w-full" />
          </div>
        </div>

        <Skeleton className="h-20 w-full rounded-xl" />

        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
    </ExchangeCard>
  );
}

export function ExchangePage() {
  const { loading, error, refresh, lastFetched } = useCurrencies();

  if (loading && !lastFetched) {
    return <ExchangeSkeleton />;
  }

  if (error && !lastFetched) {
    return (
      <ExchangeCard>
        <div className="flex flex-col items-center justify-center py-10 gap-4">
          <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
            <span className="text-2xl">⚠️</span>
          </div>
          <p className="text-red-500 font-medium text-center">{error}</p>
          <Button onClick={refresh} variant="ghost">
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>
        </div>
      </ExchangeCard>
    );
  }

  return (
    <ExchangeCard>
      <div className="flex items-center justify-between mb-4 text-xs text-gray-400 dark:text-gray-500">
        <span>Last updated: {getRelativeTime(lastFetched)}</span>
        <button
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer disabled:opacity-50"
          aria-label="Refresh exchange rates"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      <ExchangeForm />
    </ExchangeCard>
  );
}
