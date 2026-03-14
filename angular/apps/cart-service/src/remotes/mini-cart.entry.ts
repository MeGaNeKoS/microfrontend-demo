import { EventBus } from "shared";
import type { CartItem } from "shared";

const CART_KEY = "__mfe_cart_items__" as const;

interface MfeWindow { [CART_KEY]?: CartItem[] }

function getCartItems(): CartItem[] {
  return (window as unknown as MfeWindow)[CART_KEY] ?? [];
}

let container: HTMLElement | null = null;
let count = 0;
let cleanups: (() => void)[] = [];

export function mount(el: HTMLElement) {
  container = el;
  count = getCartItems().reduce((sum, item) => sum + item.quantity, 0);

  cleanups.push(
    EventBus.on("cart:count-changed", ({ count: c }) => {
      count = c;
      render();
    }),
    EventBus.on("cart:cleared", () => {
      count = 0;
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

function render() {
  if (!container) return;

  container.innerHTML = `
    <button id="mini-cart-btn"
      class="relative bg-transparent border-none cursor-pointer text-white flex items-center gap-1 p-1">
      <span class="text-xl">\u{1F6D2}</span>
      ${
        count > 0
          ? `<span class="absolute -top-1 -right-1 bg-[#e94560] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">${count > 99 ? "99+" : count}</span>`
          : ""
      }
    </button>
  `;

  container.querySelector("#mini-cart-btn")?.addEventListener("click", () => {
    EventBus.emit("navigate", { path: "/cart" });
  });
}
