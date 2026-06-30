import { createContext, useState, useCallback, type ReactNode } from "react";
import type { HistoryRecord, CreateHistoryPayload } from "../types";
import {
  loadHistory,
  saveHistory,
  createRecord,
  addToHistory,
  removeFromHistory,
} from "../services/historyService";
import { toastSuccess } from "../../../shared/utils/toast";

interface HistoryContextValue {
  records: HistoryRecord[];
  totalCount: number;
  addConversion: (payload: CreateHistoryPayload) => void;
  deleteRecord: (id: string) => void;
  clearAll: () => void;
}

export const HistoryContext = createContext<HistoryContextValue | undefined>(
  undefined
);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<HistoryRecord[]>(loadHistory);

  const persist = useCallback((updated: HistoryRecord[]) => {
    setRecords(updated);
    saveHistory(updated);
  }, []);

  const addConversion = useCallback(
    (payload: CreateHistoryPayload) => {
      const record = createRecord(payload);
      persist(addToHistory(records, record));
    },
    [records, persist]
  );

  const deleteRecord = useCallback(
    (id: string) => {
      persist(removeFromHistory(records, id));
      toastSuccess("Record deleted");
    },
    [records, persist]
  );

  const clearAll = useCallback(() => {
    persist([]);
    toastSuccess("History cleared");
  }, [persist]);

  return (
    <HistoryContext.Provider
      value={{
        records,
        totalCount: records.length,
        addConversion,
        deleteRecord,
        clearAll,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}
