import { products, getCategories } from "../../data/products";
import type { Product } from "shared";
import { createSearchInput } from "../atoms/SearchInput";
import { createCategoryFilters } from "../molecules/CategoryFilters";
import { createProductCard } from "../molecules/ProductCard";

let root: HTMLElement | null = null;

function renderGrid(container: HTMLElement, filteredProducts: Product[]): void {
  const grid = container.querySelector(".pc-grid") as HTMLElement;
  if (!grid) return;

  const children: HTMLElement[] = [];
  for (const p of filteredProducts) {
    children.push(createProductCard({ product: p }));
  }
  grid.replaceChildren(...children);
}

export function mount(container: HTMLElement): void {
  root = container;

  const wrapper = document.createElement("div");
  wrapper.className = "font-sans max-w-[1200px] mx-auto";

  let activeCategory = "All";
  let searchQuery = "";

  function applyFilters(): void {
    const filtered = products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.description.toLowerCase().includes(searchQuery);
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
    renderGrid(container, filtered);
  }

  // Search input
  const searchInput = createSearchInput({
    onInput: (value) => {
      searchQuery = value.toLowerCase();
      applyFilters();
    },
  });
  wrapper.appendChild(searchInput);

  // Category filters
  const categories = getCategories();
  const filtersRow = createCategoryFilters({
    categories,
    onSelect: (category) => {
      activeCategory = category;
      applyFilters();
    },
  });
  wrapper.appendChild(filtersRow);

  // Product grid
  const grid = document.createElement("div");
  grid.className = "pc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5";
  wrapper.appendChild(grid);

  container.appendChild(wrapper);

  // Initial render
  applyFilters();
}

export function unmount(): void {
  if (root) {
    root.replaceChildren();
    root = null;
  }
}
