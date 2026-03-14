import { EventBus, isAuthenticated } from "shared";
import { getItems, getTotal, getCount, clearCart } from "../../store/cart-store";

let containerRef: HTMLElement | null = null;
let unsubCountChanged: (() => void) | null = null;

function render(container: HTMLElement): void {
  container.replaceChildren();

  // Auth guard
  if (!isAuthenticated()) {
    EventBus.emit("navigate", { path: "/login" });
    return;
  }

  const items = getItems();

  // If cart is empty, redirect to cart page
  if (items.length === 0) {
    EventBus.emit("navigate", { path: "/cart" });
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.className = "max-w-[1100px] mx-auto py-6 px-4 font-sans";

  // Heading
  const heading = document.createElement("h2");
  heading.className = "text-2xl font-bold text-gray-800 mb-6";
  heading.textContent = "Checkout";
  wrapper.appendChild(heading);

  // Two-column layout
  const layout = document.createElement("div");
  layout.className = "grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 items-start";

  // Left column: Forms
  const leftCol = document.createElement("div");

  // --- Shipping Form ---
  const shippingSection = document.createElement("div");
  shippingSection.className = "bg-white border border-gray-200 rounded-xl p-6 mb-6";

  const shippingTitle = document.createElement("h3");
  shippingTitle.className = "m-0 mb-4 text-lg font-bold text-gray-800";
  shippingTitle.textContent = "Shipping Information";
  shippingSection.appendChild(shippingTitle);

  const shippingFields = [
    { id: "ship-name", label: "Full Name", type: "text", placeholder: "John Doe" },
    { id: "ship-address", label: "Address", type: "text", placeholder: "123 Main St" },
    { id: "ship-city", label: "City", type: "text", placeholder: "New York" },
    { id: "ship-state", label: "State", type: "text", placeholder: "NY" },
    { id: "ship-zip", label: "ZIP Code", type: "text", placeholder: "10001" },
    { id: "ship-country", label: "Country", type: "text", placeholder: "United States" },
  ];

  const shippingGrid = document.createElement("div");
  shippingGrid.className = "grid grid-cols-1 md:grid-cols-2 gap-4";

  for (const field of shippingFields) {
    const group = createFormGroup(field.id, field.label, field.type, field.placeholder);
    shippingGrid.appendChild(group);
  }
  shippingSection.appendChild(shippingGrid);
  leftCol.appendChild(shippingSection);

  // --- Payment Form ---
  const paymentSection = document.createElement("div");
  paymentSection.className = "bg-white border border-gray-200 rounded-xl p-6 mb-6";

  const paymentTitle = document.createElement("h3");
  paymentTitle.className = "m-0 mb-4 text-lg font-bold text-gray-800";
  paymentTitle.textContent = "Payment Information";
  paymentSection.appendChild(paymentTitle);

  const paymentGrid = document.createElement("div");
  paymentGrid.className = "grid grid-cols-1 md:grid-cols-2 gap-4";

  const cardGroup = createFormGroup("pay-card", "Card Number", "text", "4242 4242 4242 4242");
  cardGroup.className = "md:col-span-2";
  paymentGrid.appendChild(cardGroup);

  paymentGrid.appendChild(createFormGroup("pay-expiry", "Expiry Date", "text", "MM/YY"));
  paymentGrid.appendChild(createFormGroup("pay-cvv", "CVV", "text", "123"));

  paymentSection.appendChild(paymentGrid);
  leftCol.appendChild(paymentSection);

  // Place Order button
  const placeOrderBtn = document.createElement("button");
  placeOrderBtn.type = "button";
  placeOrderBtn.className = "w-full py-3 border-none rounded-lg cursor-pointer text-base font-semibold bg-[#e94560] text-white transition-colors duration-200 hover:bg-[#d63d56]";
  placeOrderBtn.textContent = "Place Order";
  placeOrderBtn.addEventListener("click", () => {
    showSuccessView(container);
    clearCart();
  });
  leftCol.appendChild(placeOrderBtn);

  layout.appendChild(leftCol);

  // Right column: Order Summary (sticky)
  const rightCol = document.createElement("div");
  rightCol.className = "sticky top-6";

  const summaryCard = document.createElement("div");
  summaryCard.className = "bg-white border border-gray-200 rounded-xl p-6";

  const summaryHeading = document.createElement("h3");
  summaryHeading.className = "m-0 mb-4 text-lg font-bold text-gray-800";
  summaryHeading.textContent = "Order Summary";
  summaryCard.appendChild(summaryHeading);

  // Item list
  for (const item of items) {
    const itemRow = document.createElement("div");
    itemRow.className = "flex justify-between text-sm text-gray-600 mb-2";

    const itemName = document.createElement("span");
    itemName.textContent = `${item.product.name} x${item.quantity}`;
    itemRow.appendChild(itemName);

    const itemPrice = document.createElement("span");
    itemPrice.textContent = `$${(item.product.price * item.quantity).toFixed(2)}`;
    itemRow.appendChild(itemPrice);

    summaryCard.appendChild(itemRow);
  }

  // Divider
  const divider1 = document.createElement("div");
  divider1.className = "h-px bg-gray-200 my-4";
  summaryCard.appendChild(divider1);

  // Subtotal
  const subtotalLine = document.createElement("div");
  subtotalLine.className = "flex justify-between text-sm text-gray-600 mb-2";
  const subtotalLabel = document.createElement("span");
  subtotalLabel.textContent = `Subtotal (${getCount()} items)`;
  subtotalLine.appendChild(subtotalLabel);
  const subtotalValue = document.createElement("span");
  subtotalValue.textContent = `$${getTotal().toFixed(2)}`;
  subtotalLine.appendChild(subtotalValue);
  summaryCard.appendChild(subtotalLine);

  // Shipping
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
  const divider2 = document.createElement("div");
  divider2.className = "h-px bg-gray-200 mb-4";
  summaryCard.appendChild(divider2);

  // Total
  const totalLine = document.createElement("div");
  totalLine.className = "flex justify-between";
  const totalLabel = document.createElement("span");
  totalLabel.className = "text-lg font-bold text-gray-800";
  totalLabel.textContent = "Total";
  totalLine.appendChild(totalLabel);
  const totalValue = document.createElement("span");
  totalValue.className = "text-lg font-bold text-gray-800";
  totalValue.textContent = `$${getTotal().toFixed(2)}`;
  totalLine.appendChild(totalValue);
  summaryCard.appendChild(totalLine);

  rightCol.appendChild(summaryCard);
  layout.appendChild(rightCol);

  wrapper.appendChild(layout);
  container.appendChild(wrapper);
}

function createFormGroup(id: string, label: string, type: string, placeholder: string): HTMLElement {
  const group = document.createElement("div");
  group.className = "flex flex-col gap-1";

  const lbl = document.createElement("label");
  lbl.htmlFor = id;
  lbl.className = "text-sm font-medium text-gray-700";
  lbl.textContent = label;
  group.appendChild(lbl);

  const input = document.createElement("input");
  input.type = type;
  input.id = id;
  input.placeholder = placeholder;
  input.className = "py-2 px-3 border border-gray-300 rounded-lg text-sm outline-none transition-colors duration-200 focus:border-[#e94560] focus:ring-1 focus:ring-[#e94560]";
  group.appendChild(input);

  return group;
}

function showSuccessView(container: HTMLElement): void {
  container.replaceChildren();

  const wrapper = document.createElement("div");
  wrapper.className = "max-w-[600px] mx-auto py-16 px-4 text-center font-sans";

  const checkmark = document.createElement("div");
  checkmark.className = "text-6xl mb-4";
  checkmark.textContent = "\u2705";
  wrapper.appendChild(checkmark);

  const title = document.createElement("h2");
  title.className = "text-2xl font-bold text-gray-800 mb-2";
  title.textContent = "Order Confirmed!";
  wrapper.appendChild(title);

  const orderNum = document.createElement("p");
  orderNum.className = "text-gray-500 mb-8";
  const num = "ORD-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  orderNum.textContent = `Order number: ${num}`;
  wrapper.appendChild(orderNum);

  const continueBtn = document.createElement("button");
  continueBtn.type = "button";
  continueBtn.className = "py-3 px-8 bg-[#e94560] text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-colors duration-200 hover:bg-[#d63d56]";
  continueBtn.textContent = "Continue Shopping";
  continueBtn.addEventListener("click", () => {
    EventBus.emit("navigate", { path: "/products" });
  });
  wrapper.appendChild(continueBtn);

  container.appendChild(wrapper);
}

export function mount(container: HTMLElement): void {
  containerRef = container;
  render(container);

  unsubCountChanged = EventBus.on("cart:count-changed", () => {
    // Don't re-render on cart clear from successful order
  });
}

export function unmount(): void {
  if (unsubCountChanged) {
    unsubCountChanged();
    unsubCountChanged = null;
  }
  containerRef = null;
}
