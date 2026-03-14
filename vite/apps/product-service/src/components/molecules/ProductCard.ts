import { EventBus } from "shared";
import type { Product } from "shared";
import { createProductImage } from "../atoms/ProductImage";
import { createPriceTag } from "../atoms/PriceTag";
import { createBadge } from "../atoms/Badge";
import { createAddToCartButton } from "../atoms/AddToCartButton";
import { createWishlistButton } from "../atoms/WishlistButton";
import { createStarRating } from "../atoms/StarRating";
import { createStockBadge } from "../atoms/StockBadge";

interface ProductCardProps {
  product: Product;
}

export function createProductCard({ product }: ProductCardProps): HTMLElement {
  const card = document.createElement("div");
  card.className = "pc-card bg-white border border-gray-200 rounded-xl p-5 text-center transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 relative";

  // Wishlist button (top-right)
  const { button: wishBtn, message: wishMsg } = createWishlistButton();
  wishBtn.className = "absolute top-3 right-3 bg-transparent border-none cursor-pointer text-xl text-gray-300 hover:text-[#e74c3c] p-1 leading-none";
  wishBtn.style.zIndex = "1";
  card.appendChild(wishBtn);
  wishMsg.className = "absolute top-10 right-2 text-xs text-[#e74c3c] whitespace-nowrap bg-white rounded px-1";
  card.appendChild(wishMsg);

  // Clickable image
  const imageLink = document.createElement("a");
  imageLink.href = `/product/${product.id}`;
  imageLink.className = "block cursor-pointer no-underline";
  imageLink.addEventListener("click", (e) => {
    e.preventDefault();
    EventBus.emit("navigate", { path: `/product/${product.id}` });
  });
  const image = createProductImage({ emoji: product.image, size: "md" });
  imageLink.appendChild(image);
  card.appendChild(imageLink);

  // Category badge
  const badge = createBadge({ text: product.category, size: "sm" });
  card.appendChild(badge);

  // Clickable name
  const nameLink = document.createElement("a");
  nameLink.className = "block text-lg font-semibold text-gray-700 no-underline mb-2 cursor-pointer hover:text-[#e94560]";
  nameLink.textContent = product.name;
  nameLink.href = `/product/${product.id}`;
  nameLink.addEventListener("click", (e) => {
    e.preventDefault();
    EventBus.emit("navigate", { path: `/product/${product.id}` });
  });
  card.appendChild(nameLink);

  // Star rating
  const stars = createStarRating(product.rating);
  card.appendChild(stars);

  // Description (2 lines max, truncated)
  const desc = document.createElement("p");
  desc.className = "text-sm text-gray-500 m-0 mb-3 leading-snug";
  desc.style.display = "-webkit-box";
  desc.style.webkitLineClamp = "2";
  desc.style.webkitBoxOrient = "vertical";
  desc.style.overflow = "hidden";
  desc.textContent = product.description;
  card.appendChild(desc);

  // Price
  const price = createPriceTag({ price: product.price, size: "md" });
  card.appendChild(price);

  // Stock status
  const stockBadge = createStockBadge(product.inStock);
  card.appendChild(stockBadge);

  // Add to Cart button
  if (product.inStock) {
    const addBtn = createAddToCartButton({ product, size: "sm" });
    card.appendChild(addBtn);
  } else {
    const disabledBtn = document.createElement("button");
    disabledBtn.type = "button";
    disabledBtn.className = "py-2 px-5 border-none rounded-lg text-sm font-medium bg-gray-300 text-gray-500 cursor-not-allowed";
    disabledBtn.textContent = "Add to Cart";
    disabledBtn.disabled = true;
    card.appendChild(disabledBtn);
  }

  return card;
}
