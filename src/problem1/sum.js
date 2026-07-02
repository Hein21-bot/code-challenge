/*
 * Approach A: Using the mathematical formula 
 * Uses the formula n * (n + 1) / 2 to calculate the sum directly.
 * Time:  O(1) — constant time, no iteration
 * Space: O(1) — no extra memory used
 */
var sum_to_n_a = function (n) {
  if (typeof n !== "number" || isNaN(n)) throw new TypeError("Input must be a valid number");
  if (!Number.isInteger(n)) throw new RangeError("Input must be an integer");

  if (n <= 0) return 0;

  return (n * (n + 1)) / 2;
};

/*
 * Approach B: Using a for loop to iteratively sum
 * Loop from 1 to n and accumulate the total.
 * Time:  O(n) — visits each number once
 * Space: O(1) — only one variable is used
 */
var sum_to_n_b = function (n) {
  if (typeof n !== "number" || isNaN(n)) throw new TypeError("Input must be a valid number");
  if (!Number.isInteger(n)) throw new RangeError("Input must be an integer");

  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

/*
 * Approach C:  Using recursion
 * sum(n) = n + sum(n - 1) until n reaches 0.
 * Time:  O(n) — one recursive call per number
 * Space: O(n) — recursion uses the call stack
 */
var sum_to_n_c = function (n) {
  if (typeof n !== "number" || isNaN(n)) throw new TypeError("Input must be a valid number");
  if (!Number.isInteger(n)) throw new RangeError("Input must be an integer");

  if (n <= 0) return 0;
  return n + sum_to_n_c(n - 1);
};

module.exports = { sum_to_n_a, sum_to_n_b, sum_to_n_c };