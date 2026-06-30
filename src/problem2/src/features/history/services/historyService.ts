import type { HistoryRecord, CreateHistoryPayload } from "../types";
import { generateId } from "../../../shared/utils/format";

const STORAGE_KEY = "currency-exchange-history";
const MAX_RECORDS = 50;

export function loadHistory(): HistoryRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveHistory(records: HistoryRecord[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

export function createRecord(payload: CreateHistoryPayload): HistoryRecord {
  return {
    id: generateId(),
    timestamp: new Date().toISOString(),
    ...payload,
  };
}

export function addToHistory(
  records: HistoryRecord[],
  record: HistoryRecord
): HistoryRecord[] {
  return [record, ...records].slice(0, MAX_RECORDS);
}

export function removeFromHistory(
  records: HistoryRecord[],
  id: string
): HistoryRecord[] {
  return records.filter((r) => r.id !== id);
}
