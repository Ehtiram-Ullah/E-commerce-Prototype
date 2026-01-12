
import { Product, Category } from './types';

export const WHATSAPP_NUMBER = "1234567890"; // Mock number

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics', icon: '📱' },
  { id: '2', name: 'Fashion', icon: '👕' },
  { id: '3', name: 'Home & Living', icon: '🏠' },
  { id: '4', name: 'Beauty', icon: '💄' },
  { id: '5', name: 'Sports', icon: '⚽' },
  { id: '6', name: 'Automotive', icon: '🚗' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'NeoStream Wireless Headphones',
    price: 45.99,
    category: 'Electronics',
    description: 'High-fidelity audio with active noise cancellation and 40-hour battery life.',
    image: 'https://picsum.photos/seed/hp1/600/600',
    stock: 15,
    isFeatured: true
  },
  {
    id: 'p2',
    name: 'Luxe Minimalist Watch',
    price: 89.00,
    category: 'Fashion',
    description: 'A timeless piece with a genuine leather strap and scratch-resistant sapphire glass.',
    image: 'https://picsum.photos/seed/wt1/600/600',
    stock: 8,
    isFeatured: true
  },
  {
    id: 'p3',
    name: 'Smart Kitchen Blender',
    price: 120.50,
    category: 'Home & Living',
    description: 'Pulse technology with multiple speed settings for the perfect smoothie every time.',
    image: 'https://picsum.photos/seed/bl1/600/600',
    stock: 20,
    isFeatured: false
  },
  {
    id: 'p4',
    name: 'Ultra Glow Skincare Set',
    price: 34.00,
    category: 'Beauty',
    description: 'Dermatologist-tested formula for a radiant and healthy skin complexion.',
    image: 'https://picsum.photos/seed/sk1/600/600',
    stock: 50,
    isFeatured: false
  },
  {
    id: 'p5',
    name: 'Ergonomic Gaming Chair',
    price: 199.99,
    category: 'Sports',
    description: 'Superior comfort for long gaming sessions with adjustable lumbar support.',
    image: 'https://picsum.photos/seed/ch1/600/600',
    stock: 5,
    isFeatured: true
  }
];
