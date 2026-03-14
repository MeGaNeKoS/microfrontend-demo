const VISIBLE_CLASS = "absolute -top-1 -right-1 bg-red-500 text-white text-[0.65rem] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 leading-none";
const HIDDEN_CLASS = "absolute -top-1 -right-1 bg-red-500 text-white text-[0.65rem] font-bold min-w-[18px] h-[18px] rounded-full items-center justify-center px-1 leading-none hidden";

export function createCartBadge(): HTMLSpanElement {
  const badge = document.createElement("span");
  badge.className = HIDDEN_CLASS;
  return badge;
}

export function updateCartBadge(badge: HTMLSpanElement, count: number): void {
  badge.textContent = count > 99 ? "99+" : String(count);
  badge.className = count > 0 ? VISIBLE_CLASS : HIDDEN_CLASS;
}
