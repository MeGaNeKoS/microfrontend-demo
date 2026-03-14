export function createStockBadge(inStock: boolean): HTMLElement {
  const badge = document.createElement("span");
  badge.className = inStock
    ? "inline-block text-xs font-medium px-2 py-0.5 rounded mb-3 text-green-700 bg-green-100"
    : "inline-block text-xs font-medium px-2 py-0.5 rounded mb-3 text-red-700 bg-red-100";
  badge.textContent = inStock ? "In Stock" : "Out of Stock";
  return badge;
}
