import type { CartItem, Product } from '../types';

// ─── État partagé du panier ───────────────────────────────────────────────────
let cart: CartItem[] = [];

// ─── Lecture ──────────────────────────────────────────────────────────────────
export function getCart(): CartItem[] {
  return cart;
}

export function getCartCount(): number {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

export function getCartTotal(): number {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// ─── Mutations ────────────────────────────────────────────────────────────────
export function addToCart(product: Product): void {
  const existing = cart.find((i) => i.id === product.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
}

export function removeFromCart(id: string): void {
  cart = cart.filter((i) => i.id !== id);
}

export function changeQty(id: string, delta: number): void {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
}