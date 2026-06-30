import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "../shared/context/ThemeContext";
import { CurrencyProvider } from "../features/currency";
import { HistoryProvider } from "../features/history";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <HistoryProvider>
          {children}
          <Toaster
            toastOptions={{
              className:
                "!bg-white dark:!bg-gray-800 !text-gray-900 dark:!text-gray-100 !shadow-lg !border !border-gray-200 dark:!border-gray-700 !rounded-xl !text-sm",
            }}
          />
        </HistoryProvider>
      </CurrencyProvider>
    </ThemeProvider>
  );
}
