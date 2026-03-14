import type { CartItem, Product } from "@microshop/shared";

// In-memory cart storage keyed by userId (simulates a database)
const carts = new Map<string, CartItem[]>();

const GUEST_KEY = "guest";

function getKey(userId?: string): string {
  return userId || GUEST_KEY;
}

export function getCart(userId?: string): CartItem[] {
  return carts.get(getKey(userId)) || [];
}

export function addToCart(product: Product, userId?: string): CartItem[] {
  const key = getKey(userId);
  const items = carts.get(key) || [];
  const existing = items.find((i) => i.product.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ product, quantity: 1 });
  }
  carts.set(key, items);
  return items;
}

export function removeFromCart(productId: number, userId?: string): CartItem[] {
  const key = getKey(userId);
  const items = (carts.get(key) || []).filter(
    (i) => i.product.id !== productId
  );
  carts.set(key, items);
  return items;
}

export function updateQuantity(
  productId: number,
  quantity: number,
  userId?: string
): CartItem[] {
  const key = getKey(userId);
  const items = carts.get(key) || [];
  const item = items.find((i) => i.product.id === productId);
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId, userId);
    }
    item.quantity = quantity;
  }
  carts.set(key, items);
  return items;
}

export function clearCart(userId?: string): CartItem[] {
  const key = getKey(userId);
  carts.set(key, []);
  return [];
}

export function getCartCount(userId?: string): number {
  const items = getCart(userId);
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

/**
 * Merge guest cart items into a user's cart, then clear the guest cart.
 * If the user already has the same product, quantities are summed.
 */
export function mergeGuestCart(userId: string): CartItem[] {
  const guestItems = carts.get(GUEST_KEY) || [];
  if (guestItems.length === 0) return getCart(userId);

  const userItems = carts.get(userId) || [];
  for (const guestItem of guestItems) {
    const existing = userItems.find(
      (i) => i.product.id === guestItem.product.id
    );
    if (existing) {
      existing.quantity += guestItem.quantity;
    } else {
      userItems.push({ ...guestItem });
    }
  }
  carts.set(userId, userItems);
  carts.set(GUEST_KEY, []);
  return userItems;
}
