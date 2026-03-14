import { getProductById } from "../data/products";
import { EventBus } from "shared";

let root: HTMLElement | null = null;

export function mount(container: HTMLElement, productId: number): void {
  root = container;

  const wrapper = document.createElement("div");
  wrapper.className = "font-sans max-w-[720px] mx-auto p-6";

  const product = getProductById(productId);

  // Back link
  const backLink = document.createElement("a");
  backLink.href = "/products";
  backLink.textContent = "\u2190 Back to Products";
  backLink.className =
    "inline-block mb-6 text-gray-500 no-underline text-sm hover:text-[#e94560] transition-colors";
  backLink.addEventListener("click", (e) => {
    e.preventDefault();
    EventBus.emit("navigate", { path: "/products" });
  });
  wrapper.appendChild(backLink);

  if (!product) {
    const msg = document.createElement("div");
    msg.className = "text-center py-12 text-gray-400 text-lg";
    msg.textContent = "Product not found";
    wrapper.appendChild(msg);
    container.appendChild(wrapper);
    return;
  }

  // Large emoji
  const image = document.createElement("div");
  image.textContent = product.image;
  image.className = "text-7xl mb-4 text-center";
  wrapper.appendChild(image);

  // Name
  const name = document.createElement("h1");
  name.className = "text-3xl font-bold text-gray-800 m-0 mb-3";
  name.textContent = product.name;
  wrapper.appendChild(name);

  // Category badge
  const badge = document.createElement("span");
  badge.textContent = product.category;
  badge.className =
    "inline-block bg-blue-50 text-blue-600 py-1 px-3 rounded-full text-sm font-medium mb-3";
  wrapper.appendChild(badge);

  // Price
  const price = document.createElement("div");
  price.textContent = `$${product.price.toFixed(2)}`;
  price.className = "text-[#e94560] text-2xl font-bold mb-4";
  wrapper.appendChild(price);

  // Description
  const desc = document.createElement("p");
  desc.className = "text-base leading-relaxed text-gray-500 mb-6";
  desc.textContent = product.description;
  wrapper.appendChild(desc);

  // Add to Cart button
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.textContent = "Add to Cart";
  addBtn.className =
    "py-3 px-8 bg-[#e94560] text-white border-none rounded-lg text-base font-semibold cursor-pointer transition-colors hover:bg-[#d63851]";
  addBtn.addEventListener("click", () => {
    EventBus.emit("cart:add", { product });

    const origText = addBtn.textContent;
    addBtn.textContent = "Added!";
    addBtn.classList.add("bg-green-600");
    addBtn.classList.remove("bg-[#e94560]");
    setTimeout(() => {
      addBtn.textContent = origText;
      addBtn.classList.remove("bg-green-600");
      addBtn.classList.add("bg-[#e94560]");
    }, 1000);
  });
  wrapper.appendChild(addBtn);

  container.appendChild(wrapper);
}

export function unmount(): void {
  if (root) {
    root.replaceChildren();
    root = null;
  }
}
