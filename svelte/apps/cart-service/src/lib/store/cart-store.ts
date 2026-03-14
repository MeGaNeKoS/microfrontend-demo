import type { Product, CartItem } from 'shared';
import { EventBus } from 'shared';

const CART_KEY = '__mfe_cart_items__' as const;

interface MfeWindow { [CART_KEY]?: CartItem[] }

function getItems(): CartItem[] {
  return (window as unknown as MfeWindow)[CART_KEY] || [];
}

function setItems(items: CartItem[]): void {
  (window as unknown as MfeWindow)[CART_KEY] = items;
  EventBus.emit('cart:count-changed', { count: getCount() });
}

export function addItem(product: Product, quantity: number = 1): void {
  const items = getItems();
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    items.push({ product, quantity });
  }
  setItems(items);
}

export function removeItem(productId: string): void {
  const items = getItems().filter((item) => item.product.id !== productId);
  setItems(items);
}

export function updateQuantity(productId: string, quantity: number): void {
  const items = getItems();
  const item = items.find((i) => i.product.id === productId);
  if (item) {
    item.quantity = Math.max(0, quantity);
    if (item.quantity === 0) {
      removeItem(productId);
      return;
    }
  }
  setItems(items);
}

export function clearCart(): void {
  setItems([]);
  EventBus.emit('cart:cleared', {});
}

export function getCount(): number {
  return getItems().reduce((sum, item) => sum + item.quantity, 0);
}

export function getTotal(): number {
  return getItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export { getItems };

let listenersInitialized = false;

export function initCartListeners(): void {
  if (listenersInitialized) return;
  listenersInitialized = true;
  EventBus.on('cart:add', ({ product, quantity }) => {
    addItem(product, quantity || 1);
  });
  EventBus.on('cart:remove', ({ productId }) => {
    removeItem(productId);
  });
  EventBus.on('cart:update', ({ productId, quantity }) => {
    updateQuantity(productId, quantity);
  });
}

initCartListeners();
