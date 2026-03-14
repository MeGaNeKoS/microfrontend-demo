import { EventBus, isAuthenticated } from "shared";
import {
  getItems,
  getTotal,
  getCount,
  updateQuantity,
  removeItem,
  clearCart,
} from "../../store/cart-store";
import { createCartItemRow } from "../molecules/CartItemRow";

let unsubCountChanged: (() => void) | null = null;
let containerRef: HTMLElement | null = null;

function render(container: HTMLElement): void {
  container.replaceChildren();

  // Wrapper
  const wrapper = document.createElement("div");
  wrapper.className = "cart-page max-w-[1000px] mx-auto py-6 px-4 font-sans";

  const items = getItems();

  // Header row
  const headerRow = document.createElement("div");
  headerRow.className = "flex justify-between items-center mb-6";

  const heading = document.createElement("h2");
  heading.textContent = "Shopping Cart";
  heading.className = "m-0 text-2xl font-bold text-gray-800";
  headerRow.appendChild(heading);

  if (items.length > 0) {
    const clearLink = document.createElement("a");
    clearLink.href = "#";
    clearLink.className = "text-[#e94560] text-sm font-medium no-underline cursor-pointer hover:underline";
    clearLink.textContent = "Clear Cart";
    clearLink.addEventListener("click", (e) => {
      e.preventDefault();
      clearCart();
    });
    headerRow.appendChild(clearLink);
  }

  wrapper.appendChild(headerRow);

  // Empty state
  if (items.length === 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "text-center py-16 px-4";

    const emptyEmoji = document.createElement("div");
    emptyEmoji.className = "text-6xl mb-4";
    emptyEmoji.textContent = "\uD83D\uDED2";
    emptyDiv.appendChild(emptyEmoji);

    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "Your cart is empty";
    emptyMsg.className = "text-lg text-gray-500 mb-6";
    emptyDiv.appendChild(emptyMsg);

    const browseBtn = document.createElement("button");
    browseBtn.type = "button";
    browseBtn.className = "py-3 px-8 bg-[#e94560] text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-colors duration-200 hover:bg-[#d63d56]";
    browseBtn.textContent = "Browse Products";
    browseBtn.addEventListener("click", () => {
      EventBus.emit("navigate", { path: "/products" });
    });
    emptyDiv.appendChild(browseBtn);

    wrapper.appendChild(emptyDiv);
    container.appendChild(wrapper);
    return;
  }

  // Two-column layout
  const layout = document.createElement("div");
  layout.className = "grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start";

  // Left: cart item list
  const leftCol = document.createElement("div");
  for (const item of items) {
    const row = createCartItemRow({
      item,
      onUpdateQuantity: (productId, quantity) => updateQuantity(productId, quantity),
      onRemove: (productId) => removeItem(productId),
    });
    leftCol.appendChild(row);
  }
  layout.appendChild(leftCol);

  // Right: Order Summary (sticky)
  const rightCol = document.createElement("div");
  rightCol.className = "sticky top-6";

  const summaryCard = document.createElement("div");
  summaryCard.className = "bg-white border border-gray-200 rounded-xl p-6";

  const summaryHeading = document.createElement("h3");
  summaryHeading.className = "m-0 mb-4 text-lg font-bold text-gray-800";
  summaryHeading.textContent = "Order Summary";
  summaryCard.appendChild(summaryHeading);

  // Items line
  const itemCount = getCount();
  const itemsLine = document.createElement("div");
  itemsLine.className = "flex justify-between text-sm text-gray-600 mb-2";
  const itemsLabel = document.createElement("span");
  itemsLabel.textContent = `Items (${itemCount})`;
  itemsLine.appendChild(itemsLabel);
  const itemsPrice = document.createElement("span");
  itemsPrice.textContent = `$${getTotal().toFixed(2)}`;
  itemsLine.appendChild(itemsPrice);
  summaryCard.appendChild(itemsLine);

  // Shipping line
  const shippingLine = document.createElement("div");
  shippingLine.className = "flex justify-between text-sm text-gray-600 mb-4";
  const shippingLabel = document.createElement("span");
  shippingLabel.textContent = "Shipping";
  shippingLine.appendChild(shippingLabel);
  const shippingValue = document.createElement("span");
  shippingValue.className = "text-green-600 font-medium";
  shippingValue.textContent = "Free";
  shippingLine.appendChild(shippingValue);
  summaryCard.appendChild(shippingLine);

  // Divider
  const divider = document.createElement("div");
  divider.className = "h-px bg-gray-200 mb-4";
  summaryCard.appendChild(divider);

  // Total
  const totalLine = document.createElement("div");
  totalLine.className = "flex justify-between mb-6";
  const totalLabel = document.createElement("span");
  totalLabel.className = "text-lg font-bold text-gray-800";
  totalLabel.textContent = "Total";
  totalLine.appendChild(totalLabel);
  const totalValue = document.createElement("span");
  totalValue.className = "text-lg font-bold text-gray-800";
  totalValue.textContent = `$${getTotal().toFixed(2)}`;
  totalLine.appendChild(totalValue);
  summaryCard.appendChild(totalLine);

  // Checkout button
  const checkoutBtn = document.createElement("button");
  checkoutBtn.type = "button";
  checkoutBtn.className = "w-full py-3 border-none rounded-lg bg-[#e94560] text-white cursor-pointer text-base font-semibold transition-colors duration-200 hover:bg-[#d63d56] mb-3";
  checkoutBtn.textContent = "Checkout";
  checkoutBtn.addEventListener("click", () => {
    if (!isAuthenticated()) {
      EventBus.emit("navigate", { path: "/login" });
    } else {
      EventBus.emit("navigate", { path: "/checkout" });
    }
  });
  summaryCard.appendChild(checkoutBtn);

  // Continue Shopping link
  const continueLink = document.createElement("a");
  continueLink.href = "/products";
  continueLink.className = "block text-center text-sm text-[#e94560] no-underline font-medium cursor-pointer hover:underline";
  continueLink.textContent = "Continue Shopping";
  continueLink.addEventListener("click", (e) => {
    e.preventDefault();
    EventBus.emit("navigate", { path: "/products" });
  });
  summaryCard.appendChild(continueLink);

  rightCol.appendChild(summaryCard);
  layout.appendChild(rightCol);

  wrapper.appendChild(layout);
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
