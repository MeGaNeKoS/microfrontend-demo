import type { CartItem } from "shared";
import { createQuantityButton } from "../atoms/QuantityButton";
import { createRemoveButton } from "../atoms/RemoveButton";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function createCartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps): HTMLElement {
  const row = document.createElement("div");
  row.className = "flex items-center gap-4 py-4 border-b border-gray-200";

  // Product image
  const emoji = document.createElement("div");
  emoji.className = "text-3xl w-12 text-center shrink-0";
  emoji.textContent = item.product.image;
  row.appendChild(emoji);

  // Product info
  const info = document.createElement("div");
  info.className = "flex-1 min-w-0";

  const name = document.createElement("div");
  name.className = "font-semibold text-gray-700 mb-1";
  name.textContent = item.product.name;
  info.appendChild(name);

  const price = document.createElement("div");
  price.className = "text-gray-500 text-sm";
  price.textContent = "$" + item.product.price.toFixed(2);
  info.appendChild(price);

  row.appendChild(info);

  // Quantity controls
  const qtyDiv = document.createElement("div");
  qtyDiv.className = "flex items-center gap-2";

  const minusBtn = createQuantityButton({
    direction: "decrement",
    onClick: () => onUpdateQuantity(item.product.id, item.quantity - 1),
  });
  qtyDiv.appendChild(minusBtn);

  const qtyLabel = document.createElement("span");
  qtyLabel.textContent = String(item.quantity);
  qtyLabel.className = "min-w-[24px] text-center font-semibold";
  qtyDiv.appendChild(qtyLabel);

  const plusBtn = createQuantityButton({
    direction: "increment",
    onClick: () => onUpdateQuantity(item.product.id, item.quantity + 1),
  });
  qtyDiv.appendChild(plusBtn);

  row.appendChild(qtyDiv);

  // Line total
  const lineTotal = document.createElement("div");
  lineTotal.className = "w-20 text-right font-semibold text-gray-700 shrink-0";
  lineTotal.textContent = "$" + (item.product.price * item.quantity).toFixed(2);
  row.appendChild(lineTotal);

  // Remove button
  const removeBtn = createRemoveButton({
    onClick: () => onRemove(item.product.id),
  });
  row.appendChild(removeBtn);

  return row;
}
