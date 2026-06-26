import './styles/main.css';

import { renderCategories }            from './components/categories';
import { renderProducts }              from './components/products';
import { initCartDrawer }              from './components/cartDrawer';
import { initNavbar, updateCartBadge } from './components/navbar';
import { initNewsletter }              from './components/newsletter';
import { initSearch }                  from './components/search';
import { initChatbot }                 from './components/chatbot';
import { PRODUCTS }                    from './data/products';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderCategories();
  renderProducts(PRODUCTS);
  updateCartBadge();
  initCartDrawer();
  initNewsletter();
  initSearch();
  initChatbot();
});
