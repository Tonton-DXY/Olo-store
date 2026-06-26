let activeCategory: string = 'all';
let activeQuery: string = '';

export function getActiveCategory(): string { return activeCategory; }
export function getActiveQuery(): string { return activeQuery; }
export function setCategory(slug: string): void { activeCategory = slug; }
export function setQuery(q: string): void { activeQuery = q; }
