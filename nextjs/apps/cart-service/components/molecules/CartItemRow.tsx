import React from "react";
import type { CartItem } from "@microshop/shared";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export default function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  const { product, quantity } = item;
  const subtotal = product.price * quantity;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-b-0">
      <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center text-3xl shrink-0">
        {product.image}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-gray-900 truncate">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center border border-gray-300 rounded-lg">
        <button
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          className="px-2 py-1 text-gray-600 hover:bg-gray-100 cursor-pointer bg-transparent border-none text-sm"
        >
          -
        </button>
        <span className="px-3 py-1 text-sm font-medium">{quantity}</span>
        <button
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          className="px-2 py-1 text-gray-600 hover:bg-gray-100 cursor-pointer bg-transparent border-none text-sm"
        >
          +
        </button>
      </div>
      <div className="w-20 text-right">
        <p className="text-sm font-semibold text-gray-900">
          ${subtotal.toFixed(2)}
        </p>
      </div>
      <button
        onClick={() => onRemove(product.id)}
        className="text-gray-400 hover:text-red-500 cursor-pointer bg-transparent border-none text-lg"
        title="Remove"
      >
        &times;
      </button>
    </div>
  );
}
