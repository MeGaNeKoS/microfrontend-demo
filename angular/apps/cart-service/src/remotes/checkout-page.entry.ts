import { EventBus, getUser } from "shared";
import type { CartItem } from "shared";

const CART_KEY = "__mfe_cart_items__" as const;

interface MfeWindow { [CART_KEY]?: CartItem[] }

function getCartItems(): CartItem[] {
  return (window as unknown as MfeWindow)[CART_KEY] ?? [];
}
function setCartItems(items: CartItem[]) {
  (window as unknown as MfeWindow)[CART_KEY] = items;
}

let container: HTMLElement | null = null;

export function mount(el: HTMLElement) {
  container = el;

  // Redirect to login if not authenticated
  if (!getUser()) {
    EventBus.emit("navigate", { path: "/login" });
    return;
  }

  render();
}

export function unmount() {
  if (container) container.innerHTML = "";
  container = null;
}

function render() {
  if (!container) return;

  const user = getUser();
  if (!user) {
    EventBus.emit("navigate", { path: "/login" });
    return;
  }

  const cartItems = getCartItems();
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const total = subtotal;

  container.innerHTML = `
    <div>
      <h2 class="text-xl font-bold text-[#1a1a2e] mb-6">Checkout</h2>
      <div class="flex gap-8 items-start flex-wrap">
        <!-- Left: Forms (2/3) -->
        <div class="flex-[2] min-w-[400px] space-y-6">
          <!-- Shipping Form -->
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h3 class="font-bold text-[#1a1a2e] mb-4">Shipping Information</h3>
            <form id="checkout-form" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input id="checkout-name" type="text" required value="${user.name}"
                  class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input id="checkout-address" type="text" required placeholder="123 Main St"
                  class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input id="checkout-city" type="text" required placeholder="City"
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <input id="checkout-state" type="text" required placeholder="State"
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                  <input id="checkout-zip" type="text" required placeholder="12345"
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <input id="checkout-country" type="text" required placeholder="United States" value="United States"
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
                </div>
              </div>
            </form>
          </div>

          <!-- Payment Form -->
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h3 class="font-bold text-[#1a1a2e] mb-4">Payment Information</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input id="checkout-card" type="text" required placeholder="1234 5678 9012 3456" maxlength="19"
                  class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                  <input id="checkout-expiry" type="text" required placeholder="MM/YY" maxlength="5"
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                  <input id="checkout-cvv" type="text" required placeholder="123" maxlength="4"
                    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Order Summary (1/3) -->
        <div class="flex-1 min-w-[280px] sticky top-[80px]">
          <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h3 class="font-bold text-[#1a1a2e] mb-4">Order Summary</h3>
            <div class="space-y-3 mb-4">
              ${cartItems.map((item) => `
                <div class="flex items-center justify-between text-sm">
                  <div class="flex items-center gap-2">
                    <span>${item.product.image}</span>
                    <span class="text-[#1a1a2e]">${item.product.name}</span>
                    <span class="text-gray-400">x${item.quantity}</span>
                  </div>
                  <span class="font-medium text-[#1a1a2e]">$${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              `).join("")}
            </div>
            <div class="border-t border-gray-200 pt-3 space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">Subtotal</span>
                <span class="font-medium text-[#1a1a2e]">$${subtotal.toFixed(2)}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">Shipping</span>
                <span class="font-medium text-green-600">Free</span>
              </div>
              <div class="border-t border-gray-200 pt-2 flex justify-between">
                <span class="font-bold text-[#1a1a2e]">Total</span>
                <span class="font-bold text-lg text-[#1a1a2e]">$${total.toFixed(2)}</span>
              </div>
            </div>
            <button id="checkout-place-order"
              class="w-full mt-4 bg-[#e94560] text-white py-3 rounded-lg font-semibold hover:bg-[#d63b56] transition-colors cursor-pointer border-none text-sm">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Place Order handler
  container.querySelector("#checkout-place-order")?.addEventListener("click", () => {
    // Validate required fields
    const name = (container!.querySelector("#checkout-name") as HTMLInputElement)?.value.trim();
    const address = (container!.querySelector("#checkout-address") as HTMLInputElement)?.value.trim();
    const city = (container!.querySelector("#checkout-city") as HTMLInputElement)?.value.trim();
    const state = (container!.querySelector("#checkout-state") as HTMLInputElement)?.value.trim();
    const zip = (container!.querySelector("#checkout-zip") as HTMLInputElement)?.value.trim();
    const card = (container!.querySelector("#checkout-card") as HTMLInputElement)?.value.trim();
    const expiry = (container!.querySelector("#checkout-expiry") as HTMLInputElement)?.value.trim();
    const cvv = (container!.querySelector("#checkout-cvv") as HTMLInputElement)?.value.trim();

    if (!name || !address || !city || !state || !zip || !card || !expiry || !cvv) {
      alert("Please fill in all required fields.");
      return;
    }

    // Generate random order number
    const orderNumber = "ORD-" + Math.random().toString(36).substring(2, 10).toUpperCase();

    // Clear cart
    setCartItems([]);
    EventBus.emit("cart:cleared", {});
    EventBus.emit("cart:count-changed", { count: 0 });

    // Show success view
    renderSuccess(orderNumber);
  });
}

function renderSuccess(orderNumber: string) {
  if (!container) return;

  container.innerHTML = `
    <div class="max-w-lg mx-auto text-center py-12">
      <div class="bg-white rounded-xl border border-gray-200 p-8">
        <div class="text-6xl mb-4">\u2705</div>
        <h2 class="text-2xl font-bold text-[#1a1a2e] mb-2">Order Confirmed!</h2>
        <p class="text-gray-500 mb-2">Thank you for your purchase.</p>
        <p class="text-sm text-gray-400 mb-6">Order number: <span class="font-semibold text-[#1a1a2e]">${orderNumber}</span></p>
        <button id="checkout-continue-btn"
          class="bg-[#e94560] text-white py-2.5 px-6 rounded-lg font-semibold hover:bg-[#d63b56] transition-colors cursor-pointer border-none text-sm">
          Continue Shopping
        </button>
      </div>
    </div>
  `;

  container.querySelector("#checkout-continue-btn")?.addEventListener("click", () => {
    EventBus.emit("navigate", { path: "/products" });
  });
}
