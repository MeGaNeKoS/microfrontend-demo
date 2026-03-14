import { isAuthenticated } from "shared";

export function createWishlistButton(): { button: HTMLButtonElement; message: HTMLElement } {
  const button = document.createElement("button");
  button.className = "py-2 px-5 rounded-lg cursor-pointer text-sm font-medium transition-colors duration-200 bg-transparent border border-gray-300 text-gray-400 hover:border-[#e74c3c] hover:text-[#e74c3c]";
  let wishlisted = false;
  button.textContent = "\u2661 Wishlist";

  const message = document.createElement("span");
  message.className = "text-xs text-[#e74c3c] min-h-[16px]";

  button.addEventListener("click", () => {
    if (!isAuthenticated()) {
      message.textContent = "Sign in to save";
      setTimeout(() => { message.textContent = ""; }, 2000);
      return;
    }
    wishlisted = !wishlisted;
    button.textContent = wishlisted ? "\u2665 Wishlisted" : "\u2661 Wishlist";
    if (wishlisted) {
      button.className = "py-2 px-5 rounded-lg cursor-pointer text-sm font-medium transition-colors duration-200 bg-transparent border border-[#e74c3c] text-[#e74c3c] hover:border-[#e74c3c] hover:text-[#e74c3c]";
    } else {
      button.className = "py-2 px-5 rounded-lg cursor-pointer text-sm font-medium transition-colors duration-200 bg-transparent border border-gray-300 text-gray-400 hover:border-[#e74c3c] hover:text-[#e74c3c]";
    }
  });

  return { button, message };
}
