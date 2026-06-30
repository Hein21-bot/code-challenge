export function formatAmount(value: number, decimals = 6): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatRate(from: string, to: string, rate: number): string {
  return `1 ${from} = ${formatAmount(rate)} ${to}`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
