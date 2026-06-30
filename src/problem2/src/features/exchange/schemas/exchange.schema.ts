import { z } from "zod";

export const exchangeSchema = z
  .object({
    amount: z
      .string()
      .min(1, "Amount is required")
      .refine((val) => /^\d*\.?\d*$/.test(val), "Must be a valid number")
      .refine((val) => parseFloat(val) > 0, "Amount must be greater than 0")
      .refine(
        (val) => parseFloat(val) <= 1_000_000,
        "Maximum amount is 1,000,000"
      )
      .refine(
        (val) => {
          const parts = val.split(".");
          return !parts[1] || parts[1].length <= 6;
        },
        "Maximum 6 decimal places"
      ),
    fromCurrency: z.string().min(1, "Select a source currency"),
    toCurrency: z.string().min(1, "Select a target currency"),
  })
  .refine((data) => data.fromCurrency !== data.toCurrency, {
    message: "Currencies must be different",
    path: ["toCurrency"],
  });

export type ExchangeFormValues = z.infer<typeof exchangeSchema>;
