import { products, getCategories } from "../data/products";
import type { Product } from "shared";
import { EventBus } from "shared";

let root: HTMLElement | null = null;

function createProductCard(product: Product): HTMLElement {
  const card = document.createElement("div");
  card.className =
    "bg-white border border-gray-200 rounded-xl p-5 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5";

  // Image
  const image = document.createElement("div");
  image.textContent = product.image;
  image.className = "text-5xl mb-3";
  card.appendChild(image);

  // Name link
  const nameLink = document.createElement("a");
  nameLink.className =
    "block text-lg font-semibold text-gray-700 no-underline mb-2 cursor-pointer hover:text-[#4a90d9]";
  nameLink.textContent = product.name;
  nameLink.href = `/product/${product.id}`;
  nameLink.addEventListener("click", (e) => {
    e.preventDefault();
    EventBus.emit("navigate", { path: `/product/${product.id}` });
  });
  card.appendChild(nameLink);

  // Category badge
  const badge = document.createElement("span");
  badge.textContent = product.category;
  badge.className =
    "inline-block bg-blue-50 text-blue-600 py-0.5 px-2 rounded-full text-xs font-medium mb-2";
  card.appendChild(badge);

  // Price
  const price = document.createElement("div");
  price.textContent = `$${product.price.toFixed(2)}`;
  price.className = "text-[#e94560] text-xl font-bold mb-3";
  card.appendChild(price);

  // Add to cart button
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.textContent = "Add to Cart";
  addBtn.className =
    "py-2 px-4 bg-[#e94560] text-white border-none rounded-lg text-sm font-semibold cursor-pointer transition-colors hover:bg-[#d63851]";
  addBtn.addEventListener("click", () => {
    EventBus.emit("cart:add", { product });

    // Visual feedback
    const origText = addBtn.textContent;
    addBtn.textContent = "Added!";
    addBtn.classList.add("bg-green-600");
    addBtn.classList.remove("bg-[#e94560]");
    setTimeout(() => {
      addBtn.textContent = origText;
      addBtn.classList.remove("bg-green-600");
      addBtn.classList.add("bg-[#e94560]");
    }, 1000);
  });
  card.appendChild(addBtn);

  return card;
}

function renderGrid(container: HTMLElement, filteredProducts: Product[]): void {
  const grid = container.querySelector(".pc-grid") as HTMLElement;
  if (!grid) return;

  const children: HTMLElement[] = [];
  for (const p of filteredProducts) {
    children.push(createProductCard(p));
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
      const matchesSearch = p.name.toLowerCase().includes(searchQuery);
      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
    renderGrid(wrapper, filtered);
  }

  // Search input
  const searchWrapper = document.createElement("div");
  searchWrapper.className = "mb-4";

  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search products...";
  searchInput.className =
    "w-full py-2.5 px-4 border border-gray-300 rounded-lg text-sm outline-none transition-colors focus:border-[#e94560] focus:ring-2 focus:ring-[#e94560]/20";
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.toLowerCase();
    applyFilters();
  });
  searchWrapper.appendChild(searchInput);
  wrapper.appendChild(searchWrapper);

  // Category filters
  const categories = getCategories();
  const filtersRow = document.createElement("div");
  filtersRow.className = "flex gap-2 mb-6 flex-wrap";

  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.textContent = "All";
  allBtn.className =
    "py-1.5 px-3 rounded-full text-sm font-medium cursor-pointer transition-colors border bg-[#e94560] text-white border-[#e94560]";
  allBtn.addEventListener("click", () => {
    activeCategory = "All";
    updateFilterButtons();
    applyFilters();
  });
  filtersRow.appendChild(allBtn);

  for (const cat of categories) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = cat;
    btn.className =
      "py-1.5 px-3 rounded-full text-sm font-medium cursor-pointer transition-colors border border-gray-300 bg-white text-gray-600 hover:bg-gray-50";
    btn.addEventListener("click", () => {
      activeCategory = cat;
      updateFilterButtons();
      applyFilters();
    });
    filtersRow.appendChild(btn);
  }

  function updateFilterButtons(): void {
    const buttons = filtersRow.querySelectorAll("button");
    buttons.forEach((btn) => {
      const isActive =
        btn.textContent === activeCategory ||
        (btn.textContent === "All" && activeCategory === "All");
      if (isActive) {
        btn.className =
          "py-1.5 px-3 rounded-full text-sm font-medium cursor-pointer transition-colors border bg-[#e94560] text-white border-[#e94560]";
      } else {
        btn.className =
          "py-1.5 px-3 rounded-full text-sm font-medium cursor-pointer transition-colors border border-gray-300 bg-white text-gray-600 hover:bg-gray-50";
      }
    });
  }

  wrapper.appendChild(filtersRow);

  // Product grid
  const grid = document.createElement("div");
  grid.className =
    "pc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5";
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
