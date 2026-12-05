/** The shop's catalogue. A real app would load it from its own backend. */
export type Product = {
  id: string;
  name: string;
  price: number;
  emoji: string;
  tint: string;
  description: string;
};

export const CURRENCY = 'USD';

export const products: Product[] = [
  {
    id: 'mug-amber',
    name: 'Amber mug',
    price: 18,
    emoji: '☕',
    tint: '#fdf3e7',
    description: 'Stoneware, 350 ml, glazed in the colour of a late afternoon.',
  },
  {
    id: 'tote-canvas',
    name: 'Canvas tote',
    price: 24,
    emoji: '👜',
    tint: '#eef4ea',
    description: 'Heavy cotton canvas with an inside pocket for the things you always lose.',
  },
  {
    id: 'notebook-dot',
    name: 'Dot-grid notebook',
    price: 12,
    emoji: '📓',
    tint: '#eaf0fa',
    description: '160 pages of 100 gsm paper that lies flat and takes a fountain pen.',
  },
  {
    id: 'candle-cedar',
    name: 'Cedar candle',
    price: 22,
    emoji: '🕯️',
    tint: '#f6efe8',
    description: 'Soy wax, cedar and a little smoke. Forty hours of burn.',
  },
  {
    id: 'plant-pothos',
    name: 'Golden pothos',
    price: 16,
    emoji: '🪴',
    tint: '#ecf6ee',
    description: 'The plant that forgives you. In a 12 cm nursery pot.',
  },
  {
    id: 'socks-wool',
    name: 'Wool socks',
    price: 14,
    emoji: '🧦',
    tint: '#f8ecee',
    description: 'Merino blend, reinforced heel, one pair.',
  },
];

export function findProduct(id: string | undefined): Product | undefined {
  return products.find((product) => product.id === id);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: CURRENCY }).format(amount);
}
