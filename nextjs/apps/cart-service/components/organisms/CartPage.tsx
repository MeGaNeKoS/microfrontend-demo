import React, { useState, useEffect, useCallback } from "react";
import type { CartItem } from "@microshop/shared";
import { EventBus, getUser } from "@microshop/shared";
import CartItemRow from "../molecules/CartItemRow";
import Button from "../atoms/Button";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = typeof window !== "undefined" ? getUser()?.id : undefined;

  const fetchCart = useCallback(async () => {
    try {
      const params = userId ? `?userId=${userId}` : "";
      const res = await fetch(
        `http://127.0.0.1:3003/api/cart${params}`,
      );
      const data = await res.json();
      setItems(data);
    } catch {
      // Service might be down
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Re-fetch cart when count changes (item added from another page)
  useEffect(() => {
    const offCountChanged = EventBus.on("cart:count-changed", () => {
      fetchCart();
    });

    return () => {
      offCountChanged();
    };
  }, [fetchCart]);

  const handleUpdateQuantity = async (
    productId: number,
    quantity: number
  ) => {
    if (quantity <= 0) {
      handleRemove(productId);
      return;
    }
    try {
      const params = userId ? `?userId=${userId}` : "";
      const res = await fetch(
        `http://127.0.0.1:3003/api/cart${params}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ productId, quantity }),
        }
      );
      const data = await res.json();
      setItems(data);
      const count = data.reduce(
        (s: number, i: CartItem) => s + i.quantity,
        0
      );
      EventBus.emit("cart:count-changed", { count });
    } catch {
      setItems((prev) =>
        prev.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        )
      );
    }
  };

  const handleRemove = async (productId: number) => {
    try {
      const params = userId ? `?userId=${userId}` : "";
      const res = await fetch(
        `http://127.0.0.1:3003/api/cart${params}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ productId }),
        }
      );
      const data = await res.json();
      setItems(data);
      const count = data.reduce(
        (s: number, i: CartItem) => s + i.quantity,
        0
      );
      EventBus.emit("cart:count-changed", { count });
    } catch {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
    }
  };

  const handleClear = async () => {
    try {
      const params = userId ? `?userId=${userId}` : "";
      await fetch(`http://127.0.0.1:3003/api/cart${params}`, {
        method: "DELETE",
              });
      setItems([]);
      EventBus.emit("cart:count-changed", { count: 0 });
      EventBus.emit("cart:cleared", {});
    } catch {
      setItems([]);
    }
  };

  const total = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400 text-lg">Loading cart...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
        {items.length > 0 && (
          <button
            onClick={handleClear}
            className="text-red-600 hover:text-red-800 text-sm font-medium cursor-pointer bg-transparent border-none"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
          <div className="text-5xl mb-4">{"\uD83D\uDED2"}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Your cart is empty
          </h3>
          <p className="text-gray-500 mb-4">
            Browse our products and add items to your cart.
          </p>
          <Button
            variant="primary"
            onClick={() =>
              EventBus.emit("navigate", { path: "/products" })
            }
          >
            Browse Products
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          </div>
          <div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Items ({totalCount})</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 mb-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  const user = getUser();
                  if (!user) {
                    EventBus.emit("navigate", { path: "/login" });
                  } else {
                    EventBus.emit("navigate", { path: "/checkout" });
                  }
                }}
              >
                Checkout
              </Button>
              <button
                onClick={() =>
                  EventBus.emit("navigate", { path: "/products" })
                }
                className="w-full text-center text-sm text-[#e94560] hover:underline cursor-pointer bg-transparent border-none mt-3"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
