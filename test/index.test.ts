import { describe, expect, it } from "vitest";
import { orderSummary } from "../src/index.js";

describe("orderSummary", () => {
  it("summarises a cart", () => {
    const cart = { items: [{ sku: "book", price: 12, qty: 2 }] };
    expect(orderSummary(cart)).toBe("2 items: £33.79");
  });
});
