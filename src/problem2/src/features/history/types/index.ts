export interface HistoryRecord {
  id: string;
  timestamp: string;
  fromCurrency: string;
  toCurrency: string;
  fromAmount: number;
  convertedAmount: number;
  exchangeRate: number;
}

export interface CreateHistoryPayload {
  fromCurrency: string;
  toCurrency: string;
  fromAmount: number;
  convertedAmount: number;
  exchangeRate: number;
}
