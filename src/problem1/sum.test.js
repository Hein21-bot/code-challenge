const { sum_to_n_a, sum_to_n_b, sum_to_n_c } = require("./sum");

describe("Sum to N Implementation Tests", () => {
    const implementations = [
        { name: "Approach A (Math)", fn: sum_to_n_a },
        { name: "Approach B (Loop)", fn: sum_to_n_b },
        { name: "Approach C (Recursion)", fn: sum_to_n_c },
    ];

    implementations.forEach(({ name, fn }) => {
        describe(`${name}`, () => {

            test("should correctly sum up numbers up to N", () => {
                expect(fn(5)).toBe(15);
                expect(fn(10)).toBe(55);
                expect(fn(100)).toBe(5050);
            });

            test("should return 0 for zero or negative inputs", () => {
                expect(fn(0)).toBe(0);
                expect(fn(-5)).toBe(0);
            });

            test("should throw TypeError for non-number inputs", () => {
                expect(() => fn("5")).toThrow(TypeError);
                expect(() => fn(null)).toThrow(TypeError);
                expect(() => fn(undefined)).toThrow(TypeError);
                expect(() => fn(NaN)).toThrow(TypeError);
            });

            test("should throw RangeError for floating-point values", () => {
                expect(() => fn(5.5)).toThrow(RangeError);
            });
        });
    });
});