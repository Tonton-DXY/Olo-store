import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { observeFadeIn } from '../utils/animations';
import { renderProducts } from './products';
import { setCategory, getActiveQuery } from '../store/filter';
import { searchProducts } from '../utils/search';

let activeCatSlug = 'all';

export function renderCategories(): void {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  const allCat = { slug: 'all', name: 'Tous', icon: '🛍️', count: PRODUCTS.length };
  const cats = [allCat, ...CATEGORIES];

  grid.innerHTML = cats.map((c) => `
    <button class="cat-card fade-in ${c.slug === activeCatSlug ? 'active-cat' : ''}" data-slug="${c.slug}">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count} produit${c.count > 1 ? 's' : ''}</div>
    </button>
  `).join('');

  grid.querySelectorAll<HTMLButtonElement>('.cat-card').forEach((card) => {
    card.addEventListener('click', () => {
      activeCatSlug = card.dataset.slug ?? 'all';
      (window as any).__activeCatSlug = activeCatSlug;
      setCategory(activeCatSlug);

      grid.querySelectorAll('.cat-card').forEach((c) => c.classList.remove('active-cat'));
      card.classList.add('active-cat');

      applyFilters();
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  observeFadeIn();
}

export function applyFilters(): void {
  const query = getActiveQuery();
  const slug = activeCatSlug;

  let result = PRODUCTS;
  if (slug !== 'all') result = result.filter((p) => p.category === slug);
  if (query) result = searchProducts(result, query);

  const label = document.getElementById('catalogue-filter-label');
  if (label) {
    if (slug === 'all' && !query) {
      label.textContent = 'Tous les produits';
    } else {
      const catName = CATEGORIES.find((c) => c.slug === slug)?.name ?? 'Tous';
      label.textContent = query
        ? `"${query}"${slug !== 'all' ? ` dans ${catName}` : ''} — ${result.length} résultat${result.length > 1 ? 's' : ''}`
        : `${catName} — ${result.length} produit${result.length > 1 ? 's' : ''}`;
    }
  }

  renderProducts(result);
}
