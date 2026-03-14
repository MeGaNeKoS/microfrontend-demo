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

export function mount(el: HTMLElement, productId?: number) {
  container = el;
  render(productId);
}

export function unmount() {
  if (container) container.innerHTML = "";
  container = null;
}

function render(productId?: number) {
  if (!container) return;

  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    container.innerHTML = `
      <div class="text-center py-12">
        <div class="text-5xl mb-4">\u{1F50D}</div>
        <h2 class="text-xl font-bold text-[#1a1a2e] mb-2">Product Not Found</h2>
        <p class="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
        <button id="detail-back-btn"
          class="bg-[#e94560] text-white py-2 px-6 rounded-lg font-semibold hover:bg-[#d63b56] transition-colors cursor-pointer border-none text-sm">
          Back to Products
        </button>
      </div>
    `;
    container.querySelector("#detail-back-btn")?.addEventListener("click", () => {
      EventBus.emit("navigate", { path: "/products" });
    });
    return;
  }

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  container.innerHTML = `
    <div>
      <button id="detail-back-btn"
        class="flex items-center gap-2 text-gray-500 hover:text-[#e94560] mb-6 bg-transparent border-none cursor-pointer text-sm">
        \u2190 Back to Products
      </button>
      <div class="bg-white rounded-xl border border-gray-200 p-8">
        <div class="flex gap-8 flex-wrap">
          <div class="text-[80px] leading-none">${product.image}</div>
          <div class="flex-1 min-w-[300px]">
            <span class="text-xs font-medium text-gray-400 uppercase tracking-wide">${product.category}</span>
            <h1 class="text-2xl font-bold text-[#1a1a2e] mt-1 mb-2">${product.name}</h1>
            <div class="flex items-center gap-2 mb-2">
              ${renderStars(product.rating)}
              <span class="text-sm text-gray-500">${product.rating}</span>
            </div>
            <p class="text-gray-500 mb-4">${product.description}</p>
            <div class="flex items-center gap-3 mb-4">
              <div class="text-2xl font-bold text-[#e94560]">$${product.price.toFixed(2)}</div>
              ${product.inStock
                ? '<span class="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">In Stock</span>'
                : '<span class="bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded">Out of Stock</span>'}
            </div>
            <div class="flex items-center gap-3 mb-4">
              <button id="detail-qty-decrease"
                class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-[#1a1a2e] font-bold cursor-pointer hover:bg-gray-100 flex items-center justify-center text-lg" ${!product.inStock ? 'disabled' : ''}>&minus;</button>
              <span id="detail-qty-value" class="w-10 text-center font-semibold text-lg">1</span>
              <button id="detail-qty-increase"
                class="w-9 h-9 rounded-lg border border-gray-200 bg-white text-[#1a1a2e] font-bold cursor-pointer hover:bg-gray-100 flex items-center justify-center text-lg" ${!product.inStock ? 'disabled' : ''}>+</button>
              <button id="detail-wishlist-btn"
                class="ml-auto text-2xl bg-transparent border-none cursor-pointer"
                style="color: ${getWishlist().includes(product.id) && getUser() ? '#e94560' : '#ccc'}"
                title="${getUser() ? (getWishlist().includes(product.id) ? 'Remove from wishlist' : 'Add to wishlist') : 'Sign in to save'}">
                ${getWishlist().includes(product.id) && getUser() ? '\u2665' : '\u2661'}
              </button>
            </div>
            <div class="flex gap-3">
              <button id="detail-add-cart"
                class="flex-1 bg-[#e94560] text-white py-2.5 px-6 rounded-lg font-semibold hover:bg-[#d63b56] transition-colors cursor-pointer border-none text-sm ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}"
                ${!product.inStock ? 'disabled' : ''}>
                ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button id="detail-buy-now"
                class="flex-1 py-2.5 px-6 rounded-lg font-semibold transition-colors cursor-pointer text-sm ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}"
                style="border: 2px solid #e94560; background: white; color: #e94560;"
                ${!product.inStock ? 'disabled' : ''}>
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      ${
        related.length > 0
          ? `
        <h3 class="text-lg font-bold text-[#1a1a2e] mt-8 mb-4">Related Products</h3>
        <div class="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          ${related
            .map(
              (p) => `
            <div class="related-card bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
              data-product-id="${p.id}">
              <div class="text-3xl mb-2">${p.image}</div>
              <h4 class="font-semibold text-[#1a1a2e] text-sm">${p.name}</h4>
              <span class="text-[#e94560] font-bold text-sm">$${p.price.toFixed(2)}</span>
            </div>`
            )
            .join("")}
        </div>`
          : ""
      }
    </div>
  `;

  container.querySelector("#detail-back-btn")?.addEventListener("click", () => {
    EventBus.emit("navigate", { path: "/products" });
  });

  let quantity = 1;
  const qtyValue = container.querySelector("#detail-qty-value");

  container.querySelector("#detail-qty-decrease")?.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      if (qtyValue) qtyValue.textContent = String(quantity);
    }
  });

  container.querySelector("#detail-qty-increase")?.addEventListener("click", () => {
    quantity++;
    if (qtyValue) qtyValue.textContent = String(quantity);
  });

  container.querySelector("#detail-add-cart")?.addEventListener("click", () => {
    if (!product.inStock) return;
    for (let i = 0; i < quantity; i++) {
      EventBus.emit("cart:add", { product });
    }
  });

  container.querySelector("#detail-buy-now")?.addEventListener("click", () => {
    if (!product.inStock) return;
    for (let i = 0; i < quantity; i++) {
      EventBus.emit("cart:add", { product });
    }
    EventBus.emit("navigate", { path: "/cart" });
  });

  container.querySelector("#detail-wishlist-btn")?.addEventListener("click", () => {
    if (!getUser()) {
      const btn = container!.querySelector("#detail-wishlist-btn") as HTMLElement;
      const tooltip = document.createElement("div");
      tooltip.className = "absolute bg-gray-800 text-white text-xs px-3 py-1.5 rounded shadow-lg whitespace-nowrap z-10";
      tooltip.style.cssText = "top: -30px; left: 50%; transform: translateX(-50%);";
      tooltip.textContent = "Sign in to save";
      btn.style.position = "relative";
      btn.appendChild(tooltip);
      setTimeout(() => tooltip.remove(), 2000);
      return;
    }
    toggleWishlist(product.id);
    render(productId);
  });

  container.querySelectorAll(".related-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = parseInt((card as HTMLElement).dataset.productId || "0", 10);
      EventBus.emit("navigate", { path: `/product/${id}` });
    });
  });
}
