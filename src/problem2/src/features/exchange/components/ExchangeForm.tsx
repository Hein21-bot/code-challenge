import { Controller } from "react-hook-form";
import { useCurrencies } from "../../currency/hooks/useCurrencies";
import { useExchange } from "../hooks/useExchange";
import { AmountInput } from "./AmountInput";
import { CurrencySelect } from "./CurrencySelect";
import { SwapDirectionButton } from "./SwapDirectionButton";
import { ExchangeResult } from "./ExchangeResult";
import { ConversionSuccessCard } from "./ConversionSuccessCard";
import { Button } from "../../../shared/components/Button";

export function ExchangeForm() {
  const { currencies } = useCurrencies();
  const {
    form,
    convertedAmount,
    rate,
    submitting,
    success,
    swapCurrencies,
    onSubmit,
    resetSuccess,
  } = useExchange();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = form;

  const fromCurrency = watch("fromCurrency");
  const toCurrency = watch("toCurrency");

  if (success) {
    return (
      <ConversionSuccessCard data={success} onNewConversion={resetSuccess} />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Controller
        name="amount"
        control={control}
        render={({ field }) => (
          <AmountInput
            label="Amount"
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            placeholder="Enter amount"
            error={errors.amount?.message}
          />
        )}
      />

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="flex-1 min-w-0 w-full">
          <Controller
            name="fromCurrency"
            control={control}
            render={({ field }) => (
              <CurrencySelect
                label="From"
                value={field.value}
                onChange={field.onChange}
                currencies={currencies}
                error={errors.fromCurrency?.message}
              />
            )}
          />
        </div>

        <div className="">
          <SwapDirectionButton onClick={swapCurrencies} />
        </div>

        <div className="flex-1 min-w-0 w-full">
          <Controller
            name="toCurrency"
            control={control}
            render={({ field }) => (
              <CurrencySelect
                label="To"
                value={field.value}
                onChange={field.onChange}
                currencies={currencies}
                error={errors.toCurrency?.message}
              />
            )}
          />
        </div>
      </div>

      <ExchangeResult
        convertedAmount={convertedAmount}
        rate={rate}
        fromCurrency={fromCurrency}
        toCurrency={toCurrency}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={!isValid || submitting}
        loading={submitting}
      >
        {submitting ? "Converting..." : "Convert"}
      </Button>
    </form>
  );
}
