import { describe, expect, it } from "vitest";
import { applyDiscount, shipping, tax, total } from "../src/pricing.js";

const tenOff = { code: "TEN", percent: 10, minSubtotal: 20 };

describe("pricing", () => {
  it("applies a discount only above the minimum subtotal", () => {
    expect(applyDiscount(100, tenOff)).toBe(90);
    expect(applyDiscount(10, tenOff)).toBe(10);
    expect(applyDiscount(100)).toBe(100);
  });

  it("rounds tax to pence", () => {
    expect(tax(10)).toBe(2);
    expect(tax(9.99)).toBe(2);
  });

  it("charges shipping under 50 only", () => {
    expect(shipping(0)).toBe(0);
    expect(shipping(49.99)).toBe(4.99);
    expect(shipping(50)).toBe(0);
  });

  it("computes the order total", () => {
    expect(total(100, tenOff)).toBe(108);
    expect(total(10)).toBe(16.99);
  });
});
