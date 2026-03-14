import { products, getProductById } from "../../data/products";
import { EventBus } from "shared";
import { createBackLink } from "../atoms/BackLink";
import { createProductImage } from "../atoms/ProductImage";
import { createBadge } from "../atoms/Badge";
import { createPriceTag } from "../atoms/PriceTag";
import { createAddToCartButton } from "../atoms/AddToCartButton";
import { createStarRating } from "../atoms/StarRating";
import { createStockBadge } from "../atoms/StockBadge";

let root: HTMLElement | null = null;

export function mount(container: HTMLElement, productId: number): void {
  root = container;

  const wrapper = document.createElement("div");
  wrapper.className = "font-sans max-w-[900px] mx-auto p-6";

  const product = getProductById(productId);

  if (!product) {
    const backLink = createBackLink();
    wrapper.appendChild(backLink);

    const msg = document.createElement("div");
    msg.className = "text-center py-12 text-gray-400 text-lg";
    msg.textContent = "Product not found";
    wrapper.appendChild(msg);

    container.appendChild(wrapper);
    return;
  }

  // Back link
  const backLink = createBackLink();
  wrapper.appendChild(backLink);

  // Two-column layout
  const layout = document.createElement("div");
  layout.className = "grid grid-cols-1 md:grid-cols-2 gap-8";

  // Left column: large emoji
  const leftCol = document.createElement("div");
  leftCol.className = "flex items-center justify-center";
  const image = createProductImage({ emoji: product.image, size: "lg" });
  leftCol.appendChild(image);
  layout.appendChild(leftCol);

  // Right column: info
  const rightCol = document.createElement("div");

  // Category badge
  const badge = createBadge({ text: product.category, size: "sm" });
  rightCol.appendChild(badge);

  // Stock status
  const stockBadge = createStockBadge(product.inStock);
  stockBadge.style.marginLeft = "8px";
  rightCol.appendChild(stockBadge);

  // Name
  const name = document.createElement("h1");
  name.className = "text-3xl font-bold text-gray-800 m-0 mb-3";
  name.textContent = product.name;
  rightCol.appendChild(name);

  // Star rating
  const stars = createStarRating(product.rating);
  stars.className = "flex items-center gap-1 mb-3";
  rightCol.appendChild(stars);

  // Description
  const desc = document.createElement("p");
  desc.className = "text-base leading-relaxed text-gray-500 mb-6";
  desc.textContent = product.description;
  rightCol.appendChild(desc);

  // Price
  const price = createPriceTag({ price: product.price, size: "lg" });
  rightCol.appendChild(price);

  // Quantity selector (only if in stock)
  let quantity = 1;

  if (product.inStock) {
    const qtyRow = document.createElement("div");
    qtyRow.className = "flex items-center gap-3 mb-6";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "w-9 h-9 rounded-md border border-gray-300 bg-white text-lg font-bold cursor-pointer flex items-center justify-center hover:bg-gray-100";
    minusBtn.textContent = "-";

    const qtyDisplay = document.createElement("span");
    qtyDisplay.className = "text-lg font-semibold min-w-[32px] text-center";
    qtyDisplay.textContent = String(quantity);

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "w-9 h-9 rounded-md border border-gray-300 bg-white text-lg font-bold cursor-pointer flex items-center justify-center hover:bg-gray-100";
    plusBtn.textContent = "+";

    minusBtn.addEventListener("click", () => {
      if (quantity > 1) {
        quantity--;
        qtyDisplay.textContent = String(quantity);
      }
    });

    plusBtn.addEventListener("click", () => {
      quantity++;
      qtyDisplay.textContent = String(quantity);
    });

    qtyRow.appendChild(minusBtn);
    qtyRow.appendChild(qtyDisplay);
    qtyRow.appendChild(plusBtn);
    rightCol.appendChild(qtyRow);
  }

  // Add to Cart button (full width)
  if (product.inStock) {
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "w-full py-3 border-none rounded-lg cursor-pointer text-base font-semibold bg-[#e94560] text-white transition-colors duration-200 hover:bg-[#d63d56] mb-3";
    addBtn.textContent = "Add to Cart";
    addBtn.addEventListener("click", () => {
      for (let i = 0; i < quantity; i++) {
        EventBus.emit("cart:add", { product });
      }
    });
    rightCol.appendChild(addBtn);

    // Buy Now button
    const buyNowBtn = document.createElement("button");
    buyNowBtn.type = "button";
    buyNowBtn.className = "w-full py-3 rounded-lg cursor-pointer text-base font-semibold bg-white text-[#e94560] border-2 border-[#e94560] transition-colors duration-200 hover:bg-[#fef2f4]";
    buyNowBtn.textContent = "Buy Now";
    buyNowBtn.addEventListener("click", () => {
      for (let i = 0; i < quantity; i++) {
        EventBus.emit("cart:add", { product });
      }
      EventBus.emit("navigate", { path: "/cart" });
    });
    rightCol.appendChild(buyNowBtn);
  } else {
    const disabledBtn = document.createElement("button");
    disabledBtn.type = "button";
    disabledBtn.className = "w-full py-3 border-none rounded-lg text-base font-semibold bg-gray-300 text-gray-500 cursor-not-allowed";
    disabledBtn.textContent = "Out of Stock";
    disabledBtn.disabled = true;
    rightCol.appendChild(disabledBtn);
  }

  layout.appendChild(rightCol);
  wrapper.appendChild(layout);

  // Related Products section
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  if (related.length > 0) {
    const relSection = document.createElement("div");
    relSection.className = "mt-12";

    const relHeading = document.createElement("h2");
    relHeading.className = "text-xl font-bold text-gray-800 mb-4";
    relHeading.textContent = "Related Products";
    relSection.appendChild(relHeading);

    const relGrid = document.createElement("div");
    relGrid.className = "grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4";

    for (const rp of related) {
      const rpCard = document.createElement("div");
      rpCard.className = "bg-white border border-gray-200 rounded-lg p-4 text-center cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5";
      rpCard.addEventListener("click", () => {
        EventBus.emit("navigate", { path: `/product/${rp.id}` });
      });

      const rpEmoji = document.createElement("div");
      rpEmoji.className = "text-4xl mb-2";
      rpEmoji.textContent = rp.image;
      rpCard.appendChild(rpEmoji);

      const rpName = document.createElement("div");
      rpName.className = "text-sm font-semibold text-gray-700 mb-1";
      rpName.textContent = rp.name;
      rpCard.appendChild(rpName);

      const rpPrice = document.createElement("div");
      rpPrice.className = "text-sm font-bold text-[#e94560]";
      rpPrice.textContent = `$${rp.price.toFixed(2)}`;
      rpCard.appendChild(rpPrice);

      relGrid.appendChild(rpCard);
    }

    relSection.appendChild(relGrid);
    wrapper.appendChild(relSection);
  }

  container.appendChild(wrapper);
}

export function unmount(): void {
  if (root) {
    root.replaceChildren();
    root = null;
  }
}
