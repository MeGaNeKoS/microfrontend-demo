import { EventBus, getUser } from "shared";
import type { Product } from "shared";

const WISHLIST_KEY = "__mfe_wishlist__" as const;

interface MfeWindow { [WISHLIST_KEY]?: number[] }

function getWishlist(): number[] {
  return (window as unknown as MfeWindow)[WISHLIST_KEY] ?? [];
}
function setWishlist(ids: number[]) {
  (window as unknown as MfeWindow)[WISHLIST_KEY] = ids;
}
function toggleWishlist(id: number) {
  const list = getWishlist();
  const idx = list.indexOf(id);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(id);
  setWishlist(list);
}

function renderStars(rating: number): string {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars += '<span class="text-yellow-400">&#9733;</span>';
    else if (rating >= i - 0.5) stars += '<span class="text-yellow-400">&#9733;</span>';
    else stars += '<span class="text-gray-300">&#9734;</span>';
  }
  return stars;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Wireless Headphones", price: 79.99, image: "\u{1F3A7}", description: "Premium noise-cancelling headphones with 30hr battery.", category: "Audio", rating: 4.5, inStock: true },
  { id: 2, name: "Mechanical Keyboard", price: 129.99, image: "\u2328\uFE0F", description: "RGB mechanical keyboard with Cherry MX switches.", category: "Peripherals", rating: 4.8, inStock: true },
  { id: 3, name: "USB-C Hub", price: 49.99, image: "\u{1F50C}", description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card.", category: "Accessories", rating: 4.2, inStock: true },
  { id: 4, name: "Webcam HD", price: 59.99, image: "\u{1F4F7}", description: "1080p webcam with auto-focus and noise-cancelling mic.", category: "Peripherals", rating: 4.0, inStock: true },
  { id: 5, name: "Bluetooth Speaker", price: 39.99, image: "\u{1F50A}", description: "Portable waterproof Bluetooth speaker.", category: "Audio", rating: 3.8, inStock: false },
  { id: 6, name: "Monitor Stand", price: 29.99, image: "\u{1F5A5}\uFE0F", description: "Adjustable aluminum monitor stand with cable management.", category: "Accessories", rating: 4.3, inStock: true },
  { id: 7, name: "Wireless Mouse", price: 34.99, image: "\u{1F5B1}\uFE0F", description: "Ergonomic wireless mouse with silent clicks.", category: "Peripherals", rating: 4.6, inStock: true },
  { id: 8, name: "Desk Lamp", price: 44.99, image: "\u{1F4A1}", description: "LED desk lamp with adjustable brightness and color temperature.", category: "Accessories", rating: 4.1, inStock: true },
];

let container: HTMLElement | null = null;
let activeCategory = "All";
let searchQuery = "";

export function mount(el: HTMLElement) {
  container = el;
  activeCategory = "All";
  searchQuery = "";
  render();
}

export function unmount() {
  if (container) container.innerHTML = "";
  container = null;
}

function getFilteredProducts(): Product[] {
  return PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function render() {
  if (!container) return;

  const categories = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];
  const filtered = getFilteredProducts();

  container.innerHTML = `
    <div>
      <div class="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h2 class="text-xl font-bold text-[#1a1a2e] m-0">Products</h2>
        <input id="product-search" type="text" placeholder="Search products..."
          value="${searchQuery}"
          class="px-4 py-2 border border-gray-200 rounded-lg text-sm w-64 outline-none focus:border-[#e94560] transition-colors" />
      </div>

      <div class="flex gap-2 mb-6 flex-wrap">
        ${categories
          .map(
            (cat) => `
          <button class="product-cat-btn px-4 py-2 rounded-full text-sm font-medium border-none cursor-pointer transition-colors
            ${cat === activeCategory ? "bg-[#e94560] text-white" : "bg-white text-gray-600 hover:bg-gray-100"}"
            data-category="${cat}">
            ${cat}
          </button>`
          )
          .join("")}
      </div>

      <div class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
        ${filtered
          .map(
            (p) => `
          <div class="product-card bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer relative"
            data-product-id="${p.id}">
            <button class="wishlist-btn absolute top-3 right-3 bg-transparent border-none cursor-pointer text-xl p-1 leading-none"
              data-product-id="${p.id}"
              title="${getUser() ? (getWishlist().includes(p.id) ? 'Remove from wishlist' : 'Add to wishlist') : 'Sign in to save'}"
              style="color: ${getWishlist().includes(p.id) && getUser() ? '#e94560' : '#ccc'}">
              ${getWishlist().includes(p.id) && getUser() ? '\u2665' : '\u2661'}
            </button>
            ${!p.inStock ? '<span class="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">Out of Stock</span>' : '<span class="absolute top-3 left-3 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">In Stock</span>'}
            <div class="text-4xl mb-3 mt-4 product-image" data-product-id="${p.id}">${p.image}</div>
            <span class="text-[10px] font-medium text-gray-400 uppercase tracking-wide">${p.category}</span>
            <h3 class="font-semibold text-[#1a1a2e] mb-1 product-name cursor-pointer hover:text-[#e94560]" data-product-id="${p.id}">${p.name}</h3>
            <div class="flex items-center gap-1 mb-2">
              ${renderStars(p.rating)}
              <span class="text-xs text-gray-400 ml-1">${p.rating}</span>
            </div>
            <p class="text-gray-400 text-sm mb-3 line-clamp-2">${p.description}</p>
            <div class="flex items-center justify-between">
              <span class="text-[#e94560] font-bold">$${p.price.toFixed(2)}</span>
              <button class="add-to-cart-btn bg-[#e94560] text-white py-1.5 px-3 rounded-lg text-xs font-medium hover:bg-[#d63b56] transition-colors cursor-pointer border-none ${!p.inStock ? 'opacity-50 cursor-not-allowed' : ''}"
                data-product-id="${p.id}" ${!p.inStock ? 'disabled' : ''}>
                ${p.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>`
          )
          .join("")}
      </div>

      ${filtered.length === 0 ? '<p class="text-center text-gray-400 py-12">No products found.</p>' : ""}
    </div>
  `;

  // Search
  container.querySelector("#product-search")?.addEventListener("input", (e) => {
    searchQuery = (e.target as HTMLInputElement).value;
    render();
  });

  // Category filters
  container.querySelectorAll(".product-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = (btn as HTMLElement).dataset.category || "All";
      render();
    });
  });

  // Product card click -> navigate to detail
  container.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      // Don't navigate if clicking the add-to-cart or wishlist button
      if ((e.target as HTMLElement).closest(".add-to-cart-btn")) return;
      if ((e.target as HTMLElement).closest(".wishlist-btn")) return;
      const id = (card as HTMLElement).dataset.productId;
      EventBus.emit("navigate", { path: `/product/${id}` });
    });
  });

  // Add to cart buttons
  container.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt((btn as HTMLElement).dataset.productId || "0", 10);
      const product = PRODUCTS.find((p) => p.id === id);
      if (product && product.inStock) {
        EventBus.emit("cart:add", { product });
      }
    });
  });

  // Wishlist buttons
  container.querySelectorAll(".wishlist-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!getUser()) {
        const tooltip = document.createElement("div");
        tooltip.className = "absolute top-10 right-0 bg-gray-800 text-white text-xs px-3 py-1.5 rounded shadow-lg whitespace-nowrap z-10";
        tooltip.textContent = "Sign in to save";
        (btn as HTMLElement).style.position = "relative";
        btn.appendChild(tooltip);
        setTimeout(() => tooltip.remove(), 2000);
        return;
      }
      const id = parseInt((btn as HTMLElement).dataset.productId || "0", 10);
      toggleWishlist(id);
      render();
    });
  });
}
