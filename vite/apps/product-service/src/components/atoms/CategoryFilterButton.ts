interface CategoryFilterButtonProps {
  label: string;
  active?: boolean;
  onClick: () => void;
}

const ACTIVE_CLASS = "py-1.5 px-4 border-2 border-[#e94560] rounded-full bg-[#e94560] text-white cursor-pointer text-sm transition-all duration-200";
const INACTIVE_CLASS = "py-1.5 px-4 border-2 border-gray-200 rounded-full bg-white cursor-pointer text-sm transition-all duration-200 hover:border-[#e94560]";

export function createCategoryFilterButton({ label, active = false, onClick }: CategoryFilterButtonProps): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.className = active ? ACTIVE_CLASS : INACTIVE_CLASS;
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  return btn;
}

export function setFilterActive(btn: HTMLButtonElement, active: boolean): void {
  btn.className = active ? ACTIVE_CLASS : INACTIVE_CLASS;
}
