import type { Product, CartItem } from "shared";
import { EventBus } from "shared";

const CART_KEY = "__mfe_cart_items__" as const;

interface MfeWindow { [CART_KEY]?: CartItem[] }

function getItems(): CartItem[] {
  return (window as unknown as MfeWindow)[CART_KEY] ?? [];
}

function setItems(items: CartItem[]): void {
  (window as unknown as MfeWindow)[CART_KEY] = items;
  EventBus.emit("cart:count-changed", { count: getCount() });
}

export function addItem(product: Product): void {
  const items = getItems();
  const existing = items.find((i) => i.product.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ product, quantity: 1 });
  }
  setItems(items);
}

export function removeItem(productId: number): void {
  setItems(getItems().filter((i) => i.product.id !== productId));
}

export function updateQuantity(productId: number, quantity: number): void {
  const items = getItems();
  const item = items.find((i) => i.product.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    item.quantity = quantity;
    setItems(items);
  }
}

export function clearCart(): void {
  setItems([]);
  EventBus.emit("cart:cleared", {});
}

export function getCount(): number {
  return getItems().reduce((sum, i) => sum + i.quantity, 0);
}

export function getTotal(): number {
  return getItems().reduce((sum, i) => sum + i.product.price * i.quantity, 0);
}

export function initCartListeners(): () => void {
  return EventBus.on("cart:add", ({ product }) => {
    addItem(product);
  });
}

export { getItems };
