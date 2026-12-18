import { describe, expect, it } from "vitest";
import { addItem, itemCount, lineTotals, removeItem, subtotal, type Cart } from "../src/cart.js";

const empty: Cart = { items: [] };
const pen = { sku: "pen", price: 1.5, qty: 2 };
const book = { sku: "book", price: 12, qty: 1 };

describe("cart", () => {
  it("adds new items and merges quantities", () => {
    const cart = addItem(addItem(addItem(empty, pen), book), { ...pen, qty: 3 });
    expect(cart.items).toHaveLength(2);
    expect(cart.items[0]?.qty).toBe(5);
  });

  it("removes items by sku", () => {
    expect(removeItem({ items: [pen, book] }, "pen").items).toEqual([book]);
  });

  it("computes line totals", () => {
    expect(lineTotals([pen, book])).toEqual([3, 12]);
  });

  it("computes subtotal and item count", () => {
    const cart = { items: [pen, book] };
    expect(subtotal(cart)).toBe(15);
    expect(itemCount(cart)).toBe(3);
    expect(subtotal(empty)).toBe(0);
  });
});
