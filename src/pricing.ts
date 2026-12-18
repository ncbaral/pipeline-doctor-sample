export interface Discount {
  code: string;
  percent: number;
  minSubtotal: number;
}

export const TAX_RATE = 0.2;

export function applyDiscount(subtotal: number, discount?: Discount): number {
  if (!discount || subtotal < discount.minSubtotal) {
    return subtotal;
  }
  return subtotal * (1 - discount.percent / 100);
}

export function tax(amount: number, rate: number = TAX_RATE): number {
  return Math.round(amount * rate * 100) / 100;
}

export function shipping(subtotal: number): number {
  if (subtotal === 0) return 0;
  return subtotal >= 50 ? 0 : 4.99;
}

export function total(subtotal: number, discount?: Discount): number {
  const discounted = applyDiscount(subtotal, discount);
  return Math.round((discounted + tax(discounted) + shipping(discounted)) * 100) / 100;
}
