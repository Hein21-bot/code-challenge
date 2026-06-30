import { useId } from "react";

interface AmountInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
}

export function AmountInput({
  label,
  value,
  onChange,
  onBlur,
  placeholder = "0.00",
  error,
}: AmountInputProps) {
  const id = useId();
  const errorId = `${id}-error`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "" || raw === "0" || raw === "0.") {
      onChange(raw);
      return;
    }
    if (!/^\d*\.?\d*$/.test(raw)) return;
    if (raw.length > 1 && raw[0] === "0" && raw[1] !== ".") return;
    onChange(raw);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-gray-600 dark:text-gray-400"
      >
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        autoComplete="off"
        className={`w-full py-3 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 border text-xl font-semibold focus:outline-none focus:ring-2 transition-all placeholder:text-gray-300 dark:placeholder:text-gray-600 ${
          error
            ? "border-red-400 focus:ring-red-400/50"
            : "border-gray-200 dark:border-gray-700 focus:ring-primary/50"
        }`}
      />
      <div className="h-5">
        {error && (
          <span id={errorId} className="text-xs text-red-500" role="alert">
            {error}
          </span>
        )}
      </div>
    </div>
  );
}
