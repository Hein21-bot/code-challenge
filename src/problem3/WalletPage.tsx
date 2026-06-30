import React, { useMemo } from "react";

// --- Interfaces ---

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string; // Fix #3: Added missing property
}

// Fix #11: Extend WalletBalance instead of duplicating fields
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

// Fix #12: Use BoxProps directly or a type alias
type Props = BoxProps;

// Fix #5: Moved outside component — pure function with no dependency on props/state
const BLOCKCHAIN_PRIORITY: Record<string, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
};

// Fix #4: Proper typing instead of `any`
const getPriority = (blockchain: string): number => {
  return BLOCKCHAIN_PRIORITY[blockchain] ?? -99;
};

const WalletPage: React.FC<Props> = (props: Props) => {
  // Fix #13: Removed unused `children` destructuring
  const { ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  // Fix #6: Removed `prices` from dependency array (not used in computation)
  // Fix #8 & #10: Combined filter, sort, and format into a single memoized computation
  const formattedBalances = useMemo(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const priority = getPriority(balance.blockchain); // Fix #1: Use the correct variable
        return priority > -99 && balance.amount > 0; // Fix #2: Keep positive balances
      })
      .sort((lhs: WalletBalance, rhs: WalletBalance) => {
        // Fix #7: Simplified comparator that always returns a number
        return getPriority(rhs.blockchain) - getPriority(lhs.blockchain);
      })
      .map((balance: WalletBalance): FormattedWalletBalance => ({
        ...balance,
        formatted: balance.amount.toFixed(2),
      }));
  }, [balances]);

  return (
    <div {...rest}>
      {formattedBalances.map((balance: FormattedWalletBalance) => {
        const usdValue = prices[balance.currency] * balance.amount;
        return (
          <WalletRow
            // Fix #9: Use a stable unique key instead of array index
            key={balance.currency}
            amount={balance.amount}
            usdValue={usdValue}
            formattedAmount={balance.formatted}
          />
        );
      })}
    </div>
  );
};

export default WalletPage;
