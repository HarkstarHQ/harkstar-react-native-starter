import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { analytics } from './analytics';
import { askToNotify } from './notifications';
import type { Product } from './products';

export type CartLine = { product: Product; quantity: number };

type Cart = {
  lines: CartLine[];
  count: number;
  total: number;
  add(product: Product): void;
  remove(product: Product): void;
  clear(): void;
};

const CartContext = createContext<Cart | null>(null);

/** The cart, in memory. A real app would keep it on its server, or on the device. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const cart = useMemo<Cart>(() => {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    const total = lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0);
    return {
      lines,
      count,
      total,
      add(product) {
        const quantity = (lines.find((line) => line.product.id === product.id)?.quantity ?? 0) + 1;
        setLines((current) =>
          current.some((line) => line.product.id === product.id)
            ? current.map((line) => (line.product.id === product.id ? { ...line, quantity } : line))
            : [...current, { product, quantity }],
        );
        analytics.addedToCart(product, quantity);
        // The moment a reminder is worth something to them: ask now, not at the first launch.
        void askToNotify();
      },
      remove(product) {
        setLines((current) => current.filter((line) => line.product.id !== product.id));
        analytics.removedFromCart(product);
      },
      clear() {
        setLines([]);
      },
    };
  }, [lines]);

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}

export function useCart(): Cart {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside <CartProvider>');
  return cart;
}
