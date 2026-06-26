import { getCartCount } from '../store/cart';
import { showToast } from './toast';

// ─── Met à jour le badge panier dans la navbar ────────────────────────────────
export function updateCartBadge(): void {
  const badge = document.getElementById('cart-count');
  if (badge) badge.textContent = String(getCartCount());
}

// ─── Initialise les boutons navbar (recherche, wishlist nav) ──────────────────
export function initNavbar(): void {
  document.getElementById('btn-search')?.addEventListener('click', () => {
    showToast('🔍 Recherche bientôt disponible');
  });

  document.getElementById('btn-wishlist-nav')?.addEventListener('click', () => {
    showToast('❤️ Wishlist bientôt disponible');
  });
}