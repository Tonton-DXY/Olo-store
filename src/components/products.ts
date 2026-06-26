import type { Product } from '../types';
import { addToCart } from '../store/cart';
import { toggleWishlist, isWishlisted } from '../store/wishlist';
import { updateCartBadge } from './navbar';
import { showToast } from './toast';
import { observeFadeIn } from '../utils/animations';
import { toFCFA } from '../utils/currency';

// ─── Rendu de la grille de produits ──────────────────────────────────────────
export function renderProducts(list: Product[]): void {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  if (!list.length) {
    grid.innerHTML = `
      <div class="products-empty">
        <div class="empty-icon">🔍</div>
        <p class="empty-title">Aucun produit trouvé</p>
        <p class="empty-sub">Essayez un autre mot-clé ou catégorie.</p>
      </div>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const wished = isWishlisted(p.id);
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
    const ratingK = (p.ratingCount / 1000).toFixed(1);

    return `
    <div class="product-card fade-in" id="card-${p.id}">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="product-badges">
          ${p.badge ? `<span class="badge badge-${p.badge}">${p.badgeLabel}</span>` : ''}
        </div>
        <button
          class="btn-wishlist ${wished ? 'active' : ''}"
          data-id="${p.id}"
          aria-label="${wished ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
        >${wished ? '❤️' : '🤍'}</button>
      </div>
      <div class="product-body">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-num">${p.rating}</span>
          <span class="rating-count">(${ratingK}k)</span>
        </div>
        <div class="product-footer">
          <div class="price-wrap">
            <span class="price-current">${toFCFA(p.price)}</span>
            ${p.priceOld ? `<span class="price-old">${toFCFA(p.priceOld)}</span>` : ''}
          </div>
          <button class="btn-add" data-id="${p.id}">+ Panier</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Listeners panier
  grid.querySelectorAll<HTMLButtonElement>('.btn-add').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id ?? '';
      const product = list.find((p) => p.id === id);
      if (!product) return;
      addToCart(product);
      updateCartBadge();
      showToast(`✅ ${product.name} ajouté au panier`);
      // Animation feedback sur le bouton
      btn.textContent = '✓ Ajouté !';
      btn.classList.add('added');
      setTimeout(() => {
        btn.textContent = '+ Panier';
        btn.classList.remove('added');
      }, 1500);
    });
  });

  // Listeners wishlist
  grid.querySelectorAll<HTMLButtonElement>('.btn-wishlist').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id ?? '';
      const added = toggleWishlist(id);
      btn.classList.toggle('active', added);
      btn.innerHTML = added ? '❤️' : '🤍';
      btn.setAttribute('aria-label', added ? 'Retirer des favoris' : 'Ajouter aux favoris');
      showToast(added ? '❤️ Ajouté à votre wishlist' : '💔 Retiré de la wishlist');
    });
  });

  observeFadeIn();
}