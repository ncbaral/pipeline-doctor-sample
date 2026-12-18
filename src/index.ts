import { itemCount, subtotal, type Cart } from "./cart.js";
import { total, type Discount } from "./pricing.js";
import { formatMoney, pluralize } from "./format.js";

export * from "./cart.js";
export * from "./pricing.js";
export * from "./dates.js";
export * from "./users.js";
export * from "./format.js";

export function orderSummary(cart: Cart, discount?: Discount): string {
  const count = itemCount(cart);
  return `${pluralize(count, "item")}: ${formatMoney(total(subtotal(cart), discount))}`;
}
