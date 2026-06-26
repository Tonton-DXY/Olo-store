# O'lo Store

Boutique e-commerce tech — Vite + TypeScript (vanilla, sans framework).

## Stack

- **Vite 5** — build tool et dev server
- **TypeScript 5** — typage strict
- **CSS modulaire** — partials organisés par composant

## Structure

```
src/
├── main.ts               ← point d'entrée
├── types/index.ts        ← interfaces Product, Category, CartItem
├── data/
│   ├── categories.ts     ← données catégories
│   └── products.ts       ← données produits
├── store/
│   ├── cart.ts           ← état panier (add, remove, changeQty)
│   └── wishlist.ts       ← état wishlist (toggle, has)
├── components/
│   ├── navbar.ts         ← badge panier, boutons nav
│   ├── categories.ts     ← rendu grille catégories
│   ├── products.ts       ← rendu grille produits
│   ├── cartDrawer.ts     ← drawer panier (open/close/render)
│   ├── newsletter.ts     ← formulaire newsletter
│   └── toast.ts          ← notifications toast
├── utils/
│   └── animations.ts     ← IntersectionObserver fade-in
└── styles/
    ├── main.css          ← importe tous les partials
    ├── _tokens.css       ← variables CSS (couleurs, typo, radii)
    ├── _reset.css
    ├── _utils.css        ← container, sections, boutons partagés
    ├── _navbar.css
    ├── _hero.css
    ├── _perks.css
    ├── _categories.css
    ├── _products.css
    ├── _promo.css
    ├── _newsletter.css
    ├── _footer.css
    ├── _cart.css
    ├── _toast.css
    ├── _animations.css
    └── _responsive.css
```

## Démarrage

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
npm run preview
```

## Ajouter un produit

Ouvrez `src/data/products.ts` et ajoutez un objet dans le tableau `PRODUCTS` :

```ts
{
  id: 'mon-produit',
  name: 'Mon Produit',
  brand: "O'lo Brand",
  desc: 'Description courte du produit',
  price: 299,
  priceOld: null,       // null si pas de prix barré
  rating: 4.5,
  ratingCount: 500,
  badge: null,          // 'promo' | 'new' | 'pct' | null
  badgeLabel: null,
  img: 'https://...',
  category: 'audio',   // doit correspondre à un slug dans categories.ts
}
```

## Personnaliser le thème

Toutes les couleurs, polices et rayons se trouvent dans `src/styles/_tokens.css`.
