# Sum to N

Three unique implementations of a function that returns the summation from 1 to `n`.

```
sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15
```

## Implementations

### A — Mathematical Formula

Uses the closed-form formula n * (n + 1) / 2 derived from Gauss's summation. It includes a guard clause to safely handle zero and negative inputs before running the equation.

### B — Iterative Loop

Uses a `for` loop to accumulate the sum from 1 to `n`.

### C — Recursion

Recursively adds `n` to the result of `sum_to_n(n - 1)` until the base case is reached.

## Complexity Comparison

| Implementation | Time Complexity | Space Complexity | Notes |
| -------------- | --------------- | ---------------- | ----- |
| A (Formula)    | O(1)            | O(1)             | Most efficient; constant time regardless of input size |
| B (Iterative)  | O(n)            | O(1)             | Linear time; simple and safe for large inputs |
| C (Recursive)  | O(n)            | O(n)             | Linear time & space (call stack); risk of stack overflow for large `n` |

## Error Handling

All three implementations include the following validations:

| Condition | Error Thrown | Message |
| --------- | ------------ | ------- |
| Input is not a number or is `NaN` | `TypeError` | Input must be a valid number |
| Input is not an integer | `RangeError` | Input must be an integer |

If `n <= 0`, the functions return `0`.

## Project Structure

├── sum.js          # Main implementations with Big O documentation
└── sum.test.js     # Comprehensive Jest unit test suite

## Usage

```js
const { sum_to_n_a, sum_to_n_b, sum_to_n_c } = require("./sum");

sum_to_n_a(5);  // 15
sum_to_n_b(10); // 55
sum_to_n_c(100); // 5050
```

Testing & Verification
Instead of manual console.log checks, this project utilizes Jest to run an automated test suite that asserts the validity of all three implementations across happy paths, edge cases, and custom error boundaries.

Installation
Ensure dependencies are installed before running tests:

```bash
npm install
```

Run Tests
Execute the unit tests in your terminal:

```bash
npm test
```

## Which One Should You Use?

- **sum_to_n_a** — Best for production. O(1) performance with no iteration or recursion overhead.
- **sum_to_n_b** — Good general-purpose choice. Easy to read and handles large `n` without stack issues.
- **sum_to_n_c** — Useful for demonstrating recursion concepts but not recommended for large `n` due to potential stack overflow (default call stack limit ~10,000 frames in most JS engines).
