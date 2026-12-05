import Harkstar from '@harkstar/react-native';

import type { CartLine } from './cart';
import { CURRENCY, type Product } from './products';
import type { User } from './session';

/**
 * Every Harkstar call this app makes, in one place. Copy the parts you need into your own app.
 *
 * The events are what an abandoned-cart campaign is built from: someone who did `add_to_cart` and
 * then no `purchase` within, say, two hours. Name events after what the person did, in one style
 * (snake_case here), and keep the names stable: campaigns and segments refer to them.
 *
 * Every call returns at once and never throws. Events are sent in batches, every 10 seconds or once
 * 20 are queued, and when the app goes to the background.
 */
export const analytics = {
  /** Expo Router's path, on every navigation (see app/_layout.tsx). */
  screen(path: string) {
    Harkstar.screen(path);
  },

  productViewed(product: Product) {
    Harkstar.track('product_viewed', {
      product_id: product.id,
      name: product.name,
      price: product.price,
      currency: CURRENCY,
    });
  },

  addedToCart(product: Product, quantity: number) {
    Harkstar.track('add_to_cart', {
      product_id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      currency: CURRENCY,
    });
  },

  removedFromCart(product: Product) {
    Harkstar.track('remove_from_cart', { product_id: product.id, name: product.name });
  },

  checkoutStarted(lines: CartLine[], value: number) {
    Harkstar.track('checkout_started', { item_count: count(lines), value, currency: CURRENCY });
  },

  /** The event a campaign's results count as a conversion: give it the order's value. */
  purchased(orderId: string, lines: CartLine[], amount: number) {
    Harkstar.track('purchase', {
      order_id: orderId,
      amount,
      currency: CURRENCY,
      item_count: count(lines),
      product_ids: lines.map((line) => line.product.id),
    });
  },

  /**
   * On sign-in, and at every launch while someone is signed in. What they did before signing in
   * on this install becomes theirs: a guest's cart, then the person's purchase, is one journey.
   */
  signedIn(user: User) {
    Harkstar.identify(user.id, { name: user.name, email: user.email });
  },

  /** On sign-out: this install is no one's until the next sign-in, and their pushes stop here. */
  signedOut() {
    Harkstar.reset();
  },
};

function count(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}
