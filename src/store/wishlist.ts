// ─── État partagé de la wishlist ──────────────────────────────────────────────
const wishlist = new Set<string>();

export function toggleWishlist(id: string): boolean {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    return false; // retiré
  } else {
    wishlist.add(id);
    return true; // ajouté
  }
}

export function isWishlisted(id: string): boolean {
  return wishlist.has(id);
}