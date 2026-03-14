import { EventBus, getUser } from "shared";
import type { CartItem, Product } from "shared";

const CART_KEY = "__mfe_cart_items__" as const;

interface MfeWindow { [CART_KEY]?: CartItem[] }

function getCartItems(): CartItem[] {
  return (window as unknown as MfeWindow)[CART_KEY] ?? [];
}
function setCartItems(items: CartItem[]) {
  (window as unknown as MfeWindow)[CART_KEY] = items;
}

let container: HTMLElement | null = null;
let cleanups: (() => void)[] = [];

export function mount(el: HTMLElement) {
  container = el;

  cleanups.push(
    EventBus.on("cart:add", ({ product }) => {
      addToCart(product);
    }),
    EventBus.on("cart:cleared", () => {
      setCartItems([]);
      render();
    }),
    EventBus.on("cart:count-changed", () => {
      render();
    })
  );

  render();
}

export function unmount() {
  if (container) container.innerHTML = "";
  container = null;
  cleanups.forEach((fn) => fn());
  cleanups = [];
}

function addToCart(product: Product) {
  const items = getCartItems();
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ product, quantity: 1 });
  }
  setCartItems(items);
  emitCount();
  render();
}

function updateQuantity(productId: number, quantity: number) {
  let items = getCartItems();
  if (quantity <= 0) {
    items = items.filter((item) => item.product.id !== productId);
  } else {
    const item = items.find((item) => item.product.id === productId);
    if (item) item.quantity = quantity;
  }
  setCartItems(items);
  emitCount();
  render();
}

function removeItem(productId: number) {
  setCartItems(getCartItems().filter((item) => item.product.id !== productId));
  emitCount();
  render();
}

function clearCart() {
  setCartItems([]);
  EventBus.emit("cart:cleared", {});
  emitCount();
  render();
}

function emitCount() {
  const count = getCartItems().reduce((sum, item) => sum + item.quantity, 0);
  EventBus.emit("cart:count-changed", { count });
}

function render() {
  if (!container) return;
  const cartItems = getCartItems();

  if (cartItems.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-xl border border-gray-200 p-12 text-center">
        <div class="text-5xl mb-4">\u{1F6D2}</div>
        <h2 class="text-xl font-bold text-[#1a1a2e] mb-2">Your cart is empty</h2>
        <p class="text-gray-500 mb-6">Add some products to get started!</p>
        <button id="cart-shop-btn"
          class="bg-[#e94560] text-white py-2.5 px-6 rounded-lg font-semibold hover:bg-[#d63b56] transition-colors cursor-pointer border-none text-sm">
          Browse Products
        </button>
      </div>
    `;
    container.querySelector("#cart-shop-btn")?.addEventListener("click", () => {
      EventBus.emit("navigate", { path: "/products" });
    });
    return;
  }

  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  container.innerHTML = `
    <div>
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-[#1a1a2e]">Shopping Cart</h2>
        <button id="cart-clear-btn"
          class="text-sm text-red-500 hover:text-red-700 bg-transparent border-none cursor-pointer">
          Clear Cart
        </button>
      </div>

      <div class="flex gap-8 items-start flex-wrap">
        <div class="flex-1 min-w-[300px] space-y-4">
          ${cartItems
            .map(
              (item) => `
            <div class="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
              <div class="text-3xl">${item.product.image}</div>
              <div class="flex-1">
                <h3 class="font-semibold text-[#1a1a2e]">${item.product.name}</h3>
                <p class="text-[#e94560] font-bold">$${item.product.price.toFixed(2)}</p>
              </div>
              <div class="flex items-center gap-2">
                <button class="qty-btn w-8 h-8 rounded-lg border border-gray-200 bg-white text-[#1a1a2e] font-bold cursor-pointer hover:bg-gray-100 flex items-center justify-center"
                  data-product-id="${item.product.id}" data-action="decrease">-</button>
                <span class="w-8 text-center font-semibold">${item.quantity}</span>
                <button class="qty-btn w-8 h-8 rounded-lg border border-gray-200 bg-white text-[#1a1a2e] font-bold cursor-pointer hover:bg-gray-100 flex items-center justify-center"
                  data-product-id="${item.product.id}" data-action="increase">+</button>
              </div>
              <div class="w-20 text-right font-bold text-[#1a1a2e]">
                $${(item.product.price * item.quantity).toFixed(2)}
              </div>
              <button class="remove-btn text-gray-400 hover:text-red-500 bg-transparent border-none cursor-pointer text-lg"
                data-product-id="${item.product.id}">\u2715</button>
            </div>`
            )
            .join("")}
        </div>

        <div class="w-80 sticky top-4">
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h3 class="font-bold text-[#1a1a2e] mb-4">Order Summary</h3>
            <div class="flex justify-between items-center mb-2">
              <span class="text-gray-500">Items (${totalItems})</span>
              <span class="font-medium text-[#1a1a2e]">$${total.toFixed(2)}</span>
            </div>
            <div class="flex justify-between items-center mb-4">
              <span class="text-gray-500">Shipping</span>
              <span class="font-medium text-green-600">Free</span>
            </div>
            <div class="border-t border-gray-200 pt-4 mb-4">
              <div class="flex justify-between items-center">
                <span class="font-bold text-[#1a1a2e]">Total</span>
                <span class="font-bold text-lg text-[#1a1a2e]">$${total.toFixed(2)}</span>
              </div>
            </div>
            <button id="cart-checkout-btn"
              class="w-full bg-[#e94560] text-white py-3 rounded-lg font-semibold hover:bg-[#d63b56] transition-colors cursor-pointer border-none text-sm mb-3">
              ${getUser() ? "Proceed to Checkout" : "Sign in to Checkout"}
            </button>
            <button id="cart-continue-btn"
              class="w-full text-center text-sm text-gray-500 hover:text-[#e94560] bg-transparent border-none cursor-pointer py-2">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  container.querySelector("#cart-clear-btn")?.addEventListener("click", () => clearCart());

  container.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const el = btn as HTMLElement;
      const productId = parseInt(el.dataset.productId || "0", 10);
      const action = el.dataset.action;
      const item = cartItems.find((i) => i.product.id === productId);
      if (!item) return;
      if (action === "increase") updateQuantity(productId, item.quantity + 1);
      else updateQuantity(productId, item.quantity - 1);
    });
  });

  container.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const productId = parseInt((btn as HTMLElement).dataset.productId || "0", 10);
      removeItem(productId);
    });
  });

  container.querySelector("#cart-checkout-btn")?.addEventListener("click", () => {
    if (!getUser()) {
      EventBus.emit("navigate", { path: "/login" });
    } else {
      EventBus.emit("navigate", { path: "/checkout" });
    }
  });

  container.querySelector("#cart-continue-btn")?.addEventListener("click", () => {
    EventBus.emit("navigate", { path: "/products" });
  });
}
