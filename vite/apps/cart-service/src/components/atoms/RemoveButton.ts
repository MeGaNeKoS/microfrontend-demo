interface RemoveButtonProps {
  onClick: () => void;
}

export function createRemoveButton({ onClick }: RemoveButtonProps): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bg-transparent border-none text-red-500 cursor-pointer text-sm py-1 px-2 rounded hover:bg-red-50 shrink-0";
  btn.textContent = "Remove";
  btn.addEventListener("click", onClick);
  return btn;
}
