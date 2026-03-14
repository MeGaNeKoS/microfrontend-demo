import { EventBus, isAuthenticated, getUser } from "shared";
import {
  getItems,
  getTotal,
  updateQuantity,
  removeItem,
  clearCart,
} from "../store/cart-store";

let unsubCountChanged: (() => void) | null = null;
let containerRef: HTMLElement | null = null;

function createCartItemRow(
  item: { product: { id: number; name: string; price: number; image: string }; quantity: number },
  onUpdateQuantity: (id: number, qty: number) => void,
  onRemove: (id: number) => void
): HTMLElement {
  const row = document.createElement("div");
  row.className =
    "flex items-center gap-4 py-4 px-2 border-b border-gray-100 last:border-b-0";

  // Image
  const img = document.createElement("span");
  img.textContent = item.product.image;
  img.className = "text-3xl";
  row.appendChild(img);

  // Info
  const info = document.createElement("div");
  info.className = "flex-1";

  const name = document.createElement("div");
  name.textContent = item.product.name;
  name.className = "font-semibold text-gray-800";
  info.appendChild(name);

  const price = document.createElement("div");
  price.textContent = `$${item.product.price.toFixed(2)}`;
  price.className = "text-sm text-gray-500";
  info.appendChild(price);

  row.appendChild(info);

  // Quantity controls
  const qtyControls = document.createElement("div");
  qtyControls.className = "flex items-center gap-2";

  const minusBtn = document.createElement("button");
  minusBtn.type = "button";
  minusBtn.textContent = "-";
  minusBtn.className =
    "w-8 h-8 rounded-md border border-gray-300 bg-white text-gray-600 cursor-pointer text-base font-bold hover:bg-gray-50";
  minusBtn.addEventListener("click", () => {
    onUpdateQuantity(item.product.id, item.quantity - 1);
  });
  qtyControls.appendChild(minusBtn);

  const qtyDisplay = document.createElement("span");
  qtyDisplay.textContent = String(item.quantity);
  qtyDisplay.className = "w-8 text-center font-medium text-gray-800";
  qtyControls.appendChild(qtyDisplay);

  const plusBtn = document.createElement("button");
  plusBtn.type = "button";
  plusBtn.textContent = "+";
  plusBtn.className =
    "w-8 h-8 rounded-md border border-gray-300 bg-white text-gray-600 cursor-pointer text-base font-bold hover:bg-gray-50";
  plusBtn.addEventListener("click", () => {
    onUpdateQuantity(item.product.id, item.quantity + 1);
  });
  qtyControls.appendChild(plusBtn);

  row.appendChild(qtyControls);

  // Subtotal
  const subtotal = document.createElement("div");
  subtotal.textContent = `$${(item.product.price * item.quantity).toFixed(2)}`;
  subtotal.className = "w-20 text-right font-semibold text-gray-800";
  row.appendChild(subtotal);

  // Remove button
  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "\u2715";
  removeBtn.className =
    "w-8 h-8 rounded-md border-none bg-transparent text-gray-400 cursor-pointer text-base hover:text-red-500 hover:bg-red-50";
  removeBtn.addEventListener("click", () => {
    onRemove(item.product.id);
  });
  row.appendChild(removeBtn);

  return row;
}

function render(container: HTMLElement): void {
  container.replaceChildren();

  const wrapper = document.createElement("div");
  wrapper.className = "cart-page max-w-[800px] mx-auto py-6 px-4 font-sans";

  const heading = document.createElement("h2");
  heading.textContent = "Your Cart";
  heading.className = "m-0 mb-6 text-2xl font-bold text-gray-800";
  wrapper.appendChild(heading);

  const items = getItems();

  if (items.length === 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "text-center py-12 px-4 text-gray-500";

    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "Your cart is empty";
    emptyMsg.className = "text-lg mb-4";
    emptyDiv.appendChild(emptyMsg);

    const browseLink = document.createElement("a");
    browseLink.href = "/products";
    browseLink.textContent = "Browse products";
    browseLink.className =
      "text-blue-600 no-underline font-semibold hover:underline";
    browseLink.addEventListener("click", (e) => {
      e.preventDefault();
      EventBus.emit("navigate", { path: "/products" });
    });
    emptyDiv.appendChild(browseLink);

    wrapper.appendChild(emptyDiv);
    container.appendChild(wrapper);
    return;
  }

  // Cart items
  for (const item of items) {
    const row = createCartItemRow(
      item,
      (productId, quantity) => updateQuantity(productId, quantity),
      (productId) => removeItem(productId)
    );
    wrapper.appendChild(row);
  }

  // Footer
  const footer = document.createElement("div");
  footer.className = "flex justify-between items-center py-6 mt-2";

  const totalLabel = document.createElement("div");
  totalLabel.className = "text-xl font-bold text-gray-800";
  totalLabel.textContent = "Total: $" + getTotal().toFixed(2);
  footer.appendChild(totalLabel);

  const actions = document.createElement("div");
  actions.className = "flex gap-3";

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className =
    "py-2.5 px-5 border border-gray-300 rounded-md bg-white text-gray-600 cursor-pointer text-sm font-medium hover:bg-gray-50";
  clearBtn.textContent = "Clear Cart";
  clearBtn.addEventListener("click", () => {
    clearCart();
  });
  actions.appendChild(clearBtn);

  const checkoutBtn = document.createElement("button");
  checkoutBtn.type = "button";
  checkoutBtn.className =
    "py-2.5 px-6 border-none rounded-md bg-green-600 text-white cursor-pointer text-sm font-semibold hover:bg-green-700";
  checkoutBtn.textContent = "Checkout";
  checkoutBtn.addEventListener("click", () => {
    if (!isAuthenticated()) {
      const msgDiv = document.createElement("div");
      msgDiv.className =
        "cart-message text-center p-6 rounded-lg mt-4 text-base bg-orange-50 text-orange-700 border border-orange-200";

      const msgText = document.createElement("span");
      msgText.textContent = "Please sign in to checkout. ";
      msgDiv.appendChild(msgText);

      const loginLink = document.createElement("a");
      loginLink.href = "/login";
      loginLink.textContent = "Sign in";
      loginLink.className =
        "text-blue-600 no-underline font-semibold hover:underline";
      loginLink.addEventListener("click", (e) => {
        e.preventDefault();
        EventBus.emit("navigate", { path: "/login" });
      });
      msgDiv.appendChild(loginLink);

      const existing = wrapper.querySelector(".cart-message");
      if (existing) existing.remove();
      wrapper.appendChild(msgDiv);
    } else {
      const user = getUser();
      clearCart();

      const msgDiv = document.createElement("div");
      msgDiv.className =
        "cart-message text-center p-6 rounded-lg mt-4 text-base bg-green-50 text-green-800 border border-green-200";
      msgDiv.textContent =
        "Order placed! Thank you, " + (user?.name ?? "Guest") + "!";

      container.replaceChildren();
      const successWrapper = document.createElement("div");
      successWrapper.className =
        "cart-page max-w-[800px] mx-auto py-6 px-4 font-sans";

      const successHeading = document.createElement("h2");
      successHeading.textContent = "Your Cart";
      successHeading.className = "m-0 mb-6 text-2xl font-bold text-gray-800";
      successWrapper.appendChild(successHeading);
      successWrapper.appendChild(msgDiv);
      container.appendChild(successWrapper);
    }
  });
  actions.appendChild(checkoutBtn);

  footer.appendChild(actions);
  wrapper.appendChild(footer);

  container.appendChild(wrapper);
}

export function mount(container: HTMLElement): void {
  containerRef = container;
  render(container);

  unsubCountChanged = EventBus.on("cart:count-changed", () => {
    if (containerRef) {
      render(containerRef);
    }
  });
}

export function unmount(): void {
  if (unsubCountChanged) {
    unsubCountChanged();
    unsubCountChanged = null;
  }
  containerRef = null;
}
