// Implementation A: Using the mathematical formula n*(n+1)/2
var sum_to_n_a = function (n) {
  if (typeof n !== "number" || isNaN(n)) throw new TypeError("Input must be a valid number");
  if (!Number.isInteger(n)) throw new RangeError("Input must be an integer");

  return (n * (n + 1)) / 2;
};

// Implementation B: Using a for loop to iteratively sum
var sum_to_n_b = function (n) {
  if (typeof n !== "number" || isNaN(n)) throw new TypeError("Input must be a valid number");
  if (!Number.isInteger(n)) throw new RangeError("Input must be an integer");

  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

// Implementation C: Using recursion
var sum_to_n_c = function (n) {
  if (typeof n !== "number" || isNaN(n)) throw new TypeError("Input must be a valid number");
  if (!Number.isInteger(n)) throw new RangeError("Input must be an integer");

  if (n <= 0) return 0;
  return n + sum_to_n_c(n - 1);
};

// Quick verification
console.log(sum_to_n_a(5)); // 15
console.log(sum_to_n_b(5)); // 15
console.log(sum_to_n_c(5)); // 15

console.log(sum_to_n_a(10)); // 55
console.log(sum_to_n_b(10)); // 55
console.log(sum_to_n_c(10)); // 55

console.log(sum_to_n_a(100)); // 5050
console.log(sum_to_n_b(100)); // 5050
console.log(sum_to_n_c(100)); // 5050

