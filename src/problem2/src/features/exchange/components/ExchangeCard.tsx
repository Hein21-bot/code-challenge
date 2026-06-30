import type { ReactNode } from "react";

interface ExchangeCardProps {
  children: ReactNode;
}

export function ExchangeCard({ children }: ExchangeCardProps) {
  return (
    <div className="w-full max-w-lg mx-auto bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg p-4 sm:p-6">
      <h1 className="text-xl font-bold mb-4 sm:mb-6 text-center">
        Currency Exchange
      </h1>
      {children}
    </div>
  );
}
