import { findProduct } from './products';

/**
 * Where a notification's link may take someone. A campaign's deeplink is whatever it was given, so
 * treat it as untrusted input: accept the screens you expect, ignore everything else, and never
 * hand a link to Linking.openURL or a web view.
 *
 *   harkstarshop://cart                  the cart (an abandoned-cart campaign's link)
 *   harkstarshop://product/mug-amber     one product
 *   harkstarshop://shop                  the shop
 *   harkstarshop://account               the account screen
 */
export function openDeeplink(url: string, navigate: (path: string) => void): void {
  const match = /^harkstarshop:\/\/([a-z]+)(?:\/([a-z0-9-]+))?\/?(?:[?#].*)?$/.exec(url);
  if (!match) return;
  const [, screen, id] = match;

  if (screen === 'cart') navigate('/cart');
  else if (screen === 'shop') navigate('/');
  else if (screen === 'account') navigate('/account');
  else if (screen === 'product' && findProduct(id)) navigate(`/product/${id}`);
}
