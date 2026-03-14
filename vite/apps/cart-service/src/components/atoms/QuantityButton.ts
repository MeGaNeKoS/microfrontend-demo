interface QuantityButtonProps {
  direction: "increment" | "decrement";
  onClick: () => void;
}

export function createQuantityButton({ direction, onClick }: QuantityButtonProps): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = direction === "increment" ? "+" : "\u2212";
  btn.className = "w-7 h-7 border border-gray-300 rounded bg-white cursor-pointer text-base flex items-center justify-center text-gray-600 hover:bg-gray-50";
  btn.addEventListener("click", onClick);
  return btn;
}
