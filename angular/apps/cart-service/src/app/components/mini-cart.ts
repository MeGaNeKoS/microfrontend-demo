import { EventBus } from "shared";
import { getCount, initCartListeners } from "../store/cart-store";

let unsubCountChanged: (() => void) | null = null;
let unsubCartListeners: (() => void) | null = null;
let badgeEl: HTMLSpanElement | null = null;

function refreshBadge(): void {
  if (badgeEl) {
    const count = getCount();
    badgeEl.textContent = String(count);
    badgeEl.style.display = count > 0 ? "flex" : "none";
  }
}

export function mount(container: HTMLElement): void {
  // Button
  const btn = document.createElement("button");
  btn.className =
    "relative bg-transparent border-none cursor-pointer text-xl py-1 px-2 text-white flex items-center gap-0.5 hover:opacity-80";
  btn.type = "button";

  // Cart icon
  const icon = document.createElement("span");
  icon.textContent = "\u{1F6D2}";
  btn.appendChild(icon);

  // Badge
  badgeEl = document.createElement("span");
  badgeEl.className =
    "absolute -top-1 -right-1 bg-[#e94560] text-white text-[10px] font-bold rounded-full w-[18px] h-[18px] items-center justify-center";
  badgeEl.style.display = "none";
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
