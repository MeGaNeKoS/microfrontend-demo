import { EventBus } from "shared";
import { getCount, initCartListeners } from "../../store/cart-store";
import { createCartIcon } from "../atoms/CartIcon";
import { createCartBadge, updateCartBadge } from "../atoms/CartBadge";

let unsubCountChanged: (() => void) | null = null;
let unsubCartListeners: (() => void) | null = null;
let badgeEl: HTMLSpanElement | null = null;

function refreshBadge(): void {
  if (badgeEl) {
    updateCartBadge(badgeEl, getCount());
  }
}

export function mount(container: HTMLElement): void {
  // Button
  const btn = document.createElement("button");
  btn.className = "relative bg-transparent border-none cursor-pointer text-xl py-1 px-2 text-white flex items-center gap-0.5 hover:opacity-80";
  btn.type = "button";

  const icon = createCartIcon();
  btn.appendChild(icon);

  badgeEl = createCartBadge();
  btn.appendChild(badgeEl);

  refreshBadge();

  btn.addEventListener("click", () => {
    EventBus.emit("navigate", { path: "/cart" });
  });

  container.appendChild(btn);

  // Subscribe to count changes
  unsubCountChanged = EventBus.on("cart:count-changed", () => {
    refreshBadge();
  });

  // Listen for cart:add events
  unsubCartListeners = initCartListeners();
}

export function unmount(): void {
  if (unsubCountChanged) {
    unsubCountChanged();
    unsubCountChanged = null;
  }
  if (unsubCartListeners) {
    unsubCartListeners();
    unsubCartListeners = null;
  }
  badgeEl = null;
}
