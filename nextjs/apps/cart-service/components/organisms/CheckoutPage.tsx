import React, { useState, useEffect, useCallback } from "react";
import type { CartItem } from "@microshop/shared";
import { EventBus, getUser } from "@microshop/shared";
import Button from "../atoms/Button";

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const user = typeof window !== "undefined" ? getUser() : null;
  const userId = user?.id;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (typeof window !== "undefined" && !getUser()) {
      EventBus.emit("navigate", { path: "/login" });
    }
  }, []);

  const fetchCart = useCallback(async () => {
    try {
      const params = userId ? `?userId=${userId}` : "";
      const res = await fetch(`http://127.0.0.1:3003/api/cart${params}`);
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

  const [form, setForm] = useState({
    name: user?.name || "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  // Update name when user loads
  useEffect(() => {
    if (user?.name && !form.name) {
      setForm((prev) => ({ ...prev, name: user.name }));
    }
  }, [user?.name]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClearCart = async () => {
    try {
      const params = userId ? `?userId=${userId}` : "";
      await fetch(`http://127.0.0.1:3003/api/cart${params}`, {
        method: "DELETE",
      });
      EventBus.emit("cart:count-changed", { count: 0 });
      EventBus.emit("cart:cleared", {});
    } catch {
      // Best effort
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = "ORD-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    setOrderNumber(num);
    await handleClearCart();
    setOrderPlaced(true);
  };

  const subtotal = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400 text-lg">Loading checkout...</div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center max-w-md">
          <div className="text-6xl mb-4 text-green-500">&#10004;</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Order Confirmed!
          </h2>
          <p className="text-gray-500 mb-1">Thank you for your purchase.</p>
          <p className="text-gray-700 font-medium mb-6">
            Order Number: <span className="font-bold">{orderNumber}</span>
          </p>
          <Button
            variant="primary"
            onClick={() => EventBus.emit("navigate", { path: "/products" })}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
        <div className="text-5xl mb-4">{"\uD83D\uDED2"}</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Your cart is empty
        </h3>
        <p className="text-gray-500 mb-4">
          Add items to your cart before checking out.
        </p>
        <Button
          variant="primary"
          onClick={() => EventBus.emit("navigate", { path: "/products" })}
        >
          Browse Products
        </Button>
      </div>
    );
  }

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#e94560]";

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Shipping Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State/Province
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Payment Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleChange}
                    required
                    placeholder="1234 5678 9012 3456"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="expiry"
                    value={form.expiry}
                    onChange={handleChange}
                    required
                    placeholder="MM/YY"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CVV
                  </label>
                  <input
                    type="text"
                    name="cvv"
                    value={form.cvv}
                    onChange={handleChange}
                    required
                    placeholder="123"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Order Summary */}
          <div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-gray-600">
                      {item.product.image} {item.product.name} x{item.quantity}
                    </span>
                    <span className="text-gray-900 font-medium">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 space-y-2 mb-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-3 mb-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <Button variant="primary" type="submit" className="w-full">
                Place Order
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
