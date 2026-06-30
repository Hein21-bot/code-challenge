import { useMemo, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  exchangeSchema,
  type ExchangeFormValues,
} from "../schemas/exchange.schema";
import { useCurrencies } from "../../currency/hooks/useCurrencies";
import { useHistory } from "../../history/hooks/useHistory";
import { getRate, convert, parseAmount } from "../../../shared/utils/currency";

export interface ConversionSuccess {
  fromCurrency: string;
  toCurrency: string;
  fromAmount: number;
  convertedAmount: number;
  exchangeRate: number;
  timestamp: string;
}

export function useExchange() {
  const { currencies } = useCurrencies();
  const { addConversion } = useHistory();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<ConversionSuccess | null>(null);

  const form = useForm<ExchangeFormValues>({
    resolver: zodResolver(exchangeSchema),
    defaultValues: {
      amount: "",
      fromCurrency: "",
      toCurrency: "",
    },
    mode: "onChange",
  });

  const { watch, setValue, trigger, reset } = form;

  const amount = watch("amount");
  const fromCurrency = watch("fromCurrency");
  const toCurrency = watch("toCurrency");

  const { convertedAmount, rate } = useMemo(() => {
    const parsedAmount = parseAmount(amount);
    if (!parsedAmount || !fromCurrency || !toCurrency || fromCurrency === toCurrency) {
      return { convertedAmount: 0, rate: 0 };
    }
    const r = getRate(currencies, fromCurrency, toCurrency);
    const result = convert(parsedAmount, r);
    return { convertedAmount: result, rate: r };
  }, [amount, fromCurrency, toCurrency, currencies]);

  const swapCurrencies = useCallback(() => {
    const from = fromCurrency;
    const to = toCurrency;
    setValue("fromCurrency", to, { shouldValidate: true });
    setValue("toCurrency", from, { shouldValidate: true });
    trigger();
  }, [fromCurrency, toCurrency, setValue, trigger]);

  const onSubmit = useCallback(
    async (data: ExchangeFormValues) => {
      setSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 400));

      const parsedAmount = parseAmount(data.amount);
      const r = getRate(currencies, data.fromCurrency, data.toCurrency);
      const result = convert(parsedAmount, r);

      if (result > 0) {
        addConversion({
          fromCurrency: data.fromCurrency,
          toCurrency: data.toCurrency,
          fromAmount: parsedAmount,
          convertedAmount: result,
          exchangeRate: r,
        });

        setSuccess({
          fromCurrency: data.fromCurrency,
          toCurrency: data.toCurrency,
          fromAmount: parsedAmount,
          convertedAmount: result,
          exchangeRate: r,
          timestamp: new Date().toISOString(),
        });
      }

      setSubmitting(false);
    },
    [currencies, addConversion]
  );

  const resetSuccess = useCallback(() => {
    setSuccess(null);
    reset();
  }, [reset]);

  return {
    form,
    convertedAmount,
    rate,
    submitting,
    success,
    swapCurrencies,
    onSubmit,
    resetSuccess,
  };
}
