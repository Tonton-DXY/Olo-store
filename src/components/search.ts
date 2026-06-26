import { setQuery, setCategory } from '../store/filter';
import { PRODUCTS } from '../data/products';
import { searchProducts } from '../utils/search';
import { toFCFA } from '../utils/currency';
import { renderProducts } from './products';
import { CATEGORIES } from '../data/categories';

export function initSearch(): void {
  initCatalogueSearch();
  initHeaderSearch();
}

function applyFromSearch(q: string, slug: string): void {
  let result = PRODUCTS;
  if (slug !== 'all') result = result.filter((p) => p.category === slug);
  if (q) result = searchProducts(result, q);

  const label = document.getElementById('catalogue-filter-label');
  if (label) {
    if (slug === 'all' && !q) {
      label.textContent = 'Tous les produits';
    } else {
      const catName = CATEGORIES.find((c) => c.slug === slug)?.name ?? 'Tous';
      label.textContent = q
        ? `"${q}"${slug !== 'all' ? ` dans ${catName}` : ''} — ${result.length} résultat${result.length > 1 ? 's' : ''}`
        : `${catName} — ${result.length} produit${result.length > 1 ? 's' : ''}`;
    }
  }
  renderProducts(result);
}

function initCatalogueSearch(): void {
  const input = document.getElementById('catalogue-search-input') as HTMLInputElement | null;
  const clear = document.getElementById('catalogue-search-clear');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value;
    setQuery(q);
    const slug = (window as any).__activeCatSlug ?? 'all';
    applyFromSearch(q, slug);
    if (clear) clear.style.display = q ? 'flex' : 'none';
  });

  clear?.addEventListener('click', () => {
    input.value = '';
    setQuery('');
    applyFromSearch('', (window as any).__activeCatSlug ?? 'all');
    clear.style.display = 'none';
    input.focus();
  });
}

function highlight(text: string, query: string): string {
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(re, '<mark>$1</mark>');
}

function initHeaderSearch(): void {
  const btnSearch = document.getElementById('btn-search');
  const modal     = document.getElementById('search-modal');
  const overlay   = document.getElementById('search-overlay');
  const input     = document.getElementById('header-search-input') as HTMLInputElement | null;
  const closeBtn  = document.getElementById('btn-close-search');
  const results   = document.getElementById('header-search-results');

  if (!modal || !input || !results) return;

  function openModal(): void {
    modal!.classList.add('open');
    overlay!.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input!.focus(), 100);
  }

  function closeModal(): void {
    modal!.classList.remove('open');
    overlay!.classList.remove('open');
    document.body.style.overflow = '';
    input!.value = '';
    results!.innerHTML = '';
  }

  btnSearch?.addEventListener('click', openModal);
  overlay?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal!.classList.contains('open')) closeModal();
  });

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (!q) { results.innerHTML = ''; return; }

    const found = searchProducts(PRODUCTS, q).slice(0, 6);
    if (!found.length) {
      results.innerHTML = `<div class="sr-no-result">Aucun résultat pour "<strong>${q}</strong>"</div>`;
      return;
    }

    results.innerHTML = found.map((p) => `
      <div class="sr-item" data-category="${p.category}">
        <div class="sr-img"><img src="${p.img}" alt="${p.name}"></div>
        <div class="sr-info">
          <div class="sr-name">${highlight(p.name, q)}</div>
          <div class="sr-brand">${p.brand}</div>
        </div>
        <div class="sr-price">${toFCFA(p.price)}</div>
      </div>
    `).join('');

    results.querySelectorAll<HTMLElement>('.sr-item').forEach((item) => {
      item.addEventListener('click', () => {
        const cat = item.dataset.category ?? 'all';
        setCategory(cat);
        setQuery(q);
        (window as any).__activeCatSlug = cat;
        applyFromSearch(q, cat);
        closeModal();
        document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  });
}
