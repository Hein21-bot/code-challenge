# Messy React — Code Review & Refactoring

## Computational Inefficiencies and Anti-Patterns

### 1. Undefined Variable (`lhsPriority`)

```ts
const balancePriority = getPriority(balance.blockchain);
if (lhsPriority > -99) { // ❌ `lhsPriority` is never defined
```

The variable `balancePriority` is computed but never used. Instead, `lhsPriority` (which doesn't exist) is referenced. This is a **runtime bug** — it will throw a `ReferenceError` or always be `undefined`, causing the filter to never return `true`.

**Fix:** Use `balancePriority` in the condition.

---

### 2. Wrong Filter Logic (Keeps Balances ≤ 0)

```ts
if (balance.amount <= 0) {
  return true;
}
```

The filter keeps balances with amount ≤ 0 and discards those with positive amounts. This is almost certainly inverted — you'd want to display balances **greater than** 0.

**Fix:** Change the condition to `balance.amount > 0`.

---

### 3. `blockchain` Property Missing from `WalletBalance` Interface

```ts
interface WalletBalance {
  currency: string;
  amount: number;
}
```

The code accesses `balance.blockchain` but the `WalletBalance` interface has no `blockchain` property. This is a **TypeScript type error**.

**Fix:** Add `blockchain: string` to the interface.

---

### 4. `getPriority` Uses `any` Type

```ts
const getPriority = (blockchain: any): number => {
```

Using `any` defeats TypeScript's type safety. A union type or enum should be used instead.

**Fix:** Use a proper type like `blockchain: string` or a union type of valid blockchain names.

---

### 5. `getPriority` Recreated on Every Render

`getPriority` is defined inside the component body without memoization. It gets recreated on every render, and since it's referenced inside `useMemo`, it should either be:
- Moved **outside** the component (it has no dependencies on props/state), or
- Wrapped in `useCallback`.

Moving it outside is the best approach since it's a pure function.

---

### 6. `useMemo` Has `prices` in Its Dependency Array Unnecessarily

```ts
}, [balances, prices]);
```

`prices` is not used inside the `useMemo` callback. Including it causes unnecessary recomputation of `sortedBalances` whenever prices change.

**Fix:** Remove `prices` from the dependency array.

---

### 7. `.sort()` Comparator Doesn't Handle Equal Case

```ts
if (leftPriority > rightPriority) {
  return -1;
} else if (rightPriority > leftPriority) {
  return 1;
}
// returns `undefined` when equal
```

When priorities are equal, the comparator returns `undefined` instead of `0`. This leads to **non-deterministic sorting** behavior across different JS engines.

**Fix:** Return `0` for the equal case, or simplify to `return rightPriority - leftPriority`.

---

### 8. `formattedBalances` Is Computed but Never Used in Rendering

```ts
const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
  return { ...balance, formatted: balance.amount.toFixed() }
})

const rows = sortedBalances.map((balance: FormattedWalletBalance, index: number) => {
```

`formattedBalances` is created but then `rows` maps over `sortedBalances` (not `formattedBalances`). This means:
- `formattedBalances` is **wasted computation** on every render.
- `balance.formatted` in the `rows` map will be `undefined` since `sortedBalances` elements don't have the `formatted` property.

**Fix:** Use `formattedBalances` in the `rows` mapping, or combine the two maps into one.

---

### 9. Using Array Index as React `key`

```tsx
key={index}
```

Using index as key is an anti-pattern when list items can be reordered, added, or removed. It can cause incorrect UI updates and state retention bugs.

**Fix:** Use a unique identifier like `balance.currency`.

---

### 10. `formattedBalances` Not Memoized

The mapping to create `formattedBalances` runs on every render regardless of whether `sortedBalances` changed. It should be inside a `useMemo` or combined with the existing one.

---

### 11. `FormattedWalletBalance` Duplicates Fields

```ts
interface FormattedWalletBalance {
  currency: string;
  amount: number;
  formatted: string;
}
```

This interface duplicates all fields from `WalletBalance` instead of extending it.

**Fix:** `interface FormattedWalletBalance extends WalletBalance { formatted: string; }`

---

### 12. Empty `Props` Interface Extension

```ts
interface Props extends BoxProps {}
```

An empty interface extending another is unnecessary boilerplate.

**Fix:** Use `type Props = BoxProps` or use `BoxProps` directly.

---

### 13. `children` Destructured but Never Used

```ts
const { children, ...rest } = props;
```

`children` is extracted from props but never rendered or passed anywhere. This is dead code.

---

### 14. `classes.row` Referenced but Never Defined

```tsx
className={classes.row}
```

There's no `useStyles()` or CSS modules import that would define `classes`. This would cause a runtime error.

---

## Summary Table

| # | Issue | Category |
|---|-------|----------|
| 1 | Undefined `lhsPriority` variable | Bug |
| 2 | Inverted filter logic (keeps ≤ 0 amounts) | Logic Error |
| 3 | Missing `blockchain` in interface | Type Error |
| 4 | `any` type usage | Anti-pattern |
| 5 | `getPriority` recreated every render | Inefficiency |
| 6 | Unnecessary `prices` in useMemo deps | Inefficiency |
| 7 | Sort comparator missing return for equal | Bug |
| 8 | `formattedBalances` computed but unused | Inefficiency |
| 9 | Array index as React key | Anti-pattern |
| 10 | `formattedBalances` not memoized | Inefficiency |
| 11 | Interface field duplication | Anti-pattern |
| 12 | Empty interface extension | Anti-pattern |
| 13 | Unused `children` destructuring | Dead Code |
| 14 | Undefined `classes.row` | Bug |

---

## Refactored Code

See [`WalletPage.tsx`](./WalletPage.tsx) for the clean, corrected implementation.
