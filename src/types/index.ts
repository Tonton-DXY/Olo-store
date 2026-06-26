// ─── Types de badges produit ──────────────────────────────────────────────────
export type BadgeType = 'promo' | 'new' | 'pct' | null;

// ─── Produit ──────────────────────────────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  brand: string;
  desc: string;
  price: number;
  priceOld: number | null;
  rating: number;
  ratingCount: number;
  badge: BadgeType;
  badgeLabel: string | null;
  img: string;
  category: string;
}

// ─── Catégorie ────────────────────────────────────────────────────────────────
export interface Category {
  slug: string;
  name: string;
  icon: string;
  count: number;
}

// ─── Article dans le panier ───────────────────────────────────────────────────
export interface CartItem extends Product {
  qty: number;
}