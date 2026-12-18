export interface Item {
  sku: string;
  price: number;
  qty: number;
}

export interface Cart {
  items: Item[];
}

export function addItem(cart: Cart, item: Item): Cart {
  const existing = cart.items.find((i) => i.sku === item.sku);
  if (existing) {
    return {
      items: cart.items.map((i) => (i.sku === item.sku ? { ...i, qty: i.qty + item.qty } : i)),
    };
  }
  return { items: [...cart.items, item] };
}

export function removeItem(cart: Cart, sku: string): Cart {
  const before = cart.items.length;
  return { items: cart.items.filter((i) => i.sku !== sku) };
}

export function lineTotals(items: Item[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i]!;
    out.push(item.price * item.qty);
  }
  return out;
}

export function subtotal(cart: Cart): number {
  return lineTotals(cart.items).reduce((sum, n) => sum + n, 0);
}

export function itemCount(cart: Cart): number {
  return cart.items.reduce((sum, i) => sum + i.qty, 0);
}
