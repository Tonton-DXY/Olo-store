import { getCart, getCartTotal, removeFromCart, changeQty } from '../store/cart';
import { updateCartBadge } from './navbar';
import { showToast } from './toast';
import { toFCFA } from '../utils/currency';

export function openCart(): void {
  renderCartItems();
  document.getElementById('cart-overlay')?.classList.add('open');
  document.getElementById('cart-drawer')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

export function closeCart(): void {
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartItems(): void {
  const list    = document.getElementById('cart-items-list');
  const footer  = document.getElementById('cart-footer');
  const totalEl = document.getElementById('cart-total');
  const cart    = getCart();

  if (!list || !footer || !totalEl) return;

  if (!cart.length) {
    list.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p class="cart-empty-title">Votre panier est vide</p>
        <p class="cart-empty-sub">Ajoutez des produits pour commencer !</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  totalEl.textContent = toFCFA(getCartTotal());

  list.innerHTML = cart.map((item) => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-img">
        <img src="${item.img}" alt="${item.name}">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${toFCFA(item.price * item.qty)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          <button class="btn-remove-item" data-id="${item.id}" aria-label="Supprimer">🗑</button>
        </div>
      </div>
    </div>`
  ).join('');

  list.querySelectorAll<HTMLButtonElement>('.qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id    = btn.dataset.id ?? '';
      const delta = btn.dataset.action === 'inc' ? 1 : -1;
      changeQty(id, delta);
      updateCartBadge();
      renderCartItems();
    });
  });

  list.querySelectorAll<HTMLButtonElement>('.btn-remove-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.dataset.id ?? '');
      updateCartBadge();
      renderCartItems();
      showToast('🗑 Article retiré du panier');
    });
  });
}

export function initCartDrawer(): void {
  document.getElementById('btn-open-cart')?.addEventListener('click', openCart);
  document.getElementById('btn-close-cart')?.addEventListener('click', closeCart);
  document.getElementById('cart-overlay')?.addEventListener('click', closeCart);
  document.getElementById('btn-checkout')?.addEventListener('click', () => {
    showToast('✅ Commande — intégrez votre API de paiement ici !');
  });
}