<script lang="ts">
  import { EventBus, type Product, isAuthenticated } from "shared";

  let { product }: { product: Product } = $props();

  // Wishlist state (in-memory via window)
  const WISHLIST_KEY = "__mfe_wishlist__";
  function getWishlist(): Set<number> {
    return (window as any)[WISHLIST_KEY] ?? new Set<number>();
  }
  function setWishlist(set: Set<number>) {
    (window as any)[WISHLIST_KEY] = set;
  }

  let isWishlisted = $state(getWishlist().has(product.id));

  function toggleWishlist() {
    if (!isAuthenticated()) {
      alert("Sign in to save");
      return;
    }
    const wl = getWishlist();
    if (wl.has(product.id)) {
      wl.delete(product.id);
      isWishlisted = false;
    } else {
      wl.add(product.id);
      isWishlisted = true;
    }
    setWishlist(wl);
  }

  // Star rating helpers
  function renderStars(rating: number): string {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return "\u2605".repeat(full) + (half ? "\u2605" : "") + "\u2606".repeat(empty - (half ? 0 : 0));
  }

  let stars = $derived(() => {
    const r = product.rating ?? 0;
    const full = Math.floor(r);
    const hasHalf = r % 1 >= 0.25;
    const filled = full + (hasHalf ? 1 : 0);
    const empty = 5 - filled;
    return "\u2605".repeat(filled) + "\u2606".repeat(empty);
  });

  let inStock = $derived(product.inStock !== false);

  function addToCart() {
    if (!inStock) return;
    EventBus.emit("cart:add", { product });
  }

  function viewDetail() {
    EventBus.emit("navigate", { path: `/products/${product.id}` });
  }
</script>

<div class="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow relative">
  <!-- Wishlist button -->
  <button
    onclick={toggleWishlist}
    class="absolute top-2 right-2 z-10 bg-white/80 border-none rounded-full w-8 h-8 flex items-center justify-center cursor-pointer text-lg hover:bg-white transition-colors"
    title={isAuthenticated() ? (isWishlisted ? "Remove from wishlist" : "Add to wishlist") : "Sign in to save"}
  >
    {isWishlisted && isAuthenticated() ? "\u2665" : "\u2661"}
  </button>

  <!-- Stock badge -->
  {#if !inStock}
    <span class="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded">Out of Stock</span>
  {/if}

  <button
    onclick={viewDetail}
    class="w-full text-center py-6 bg-gray-50 text-5xl cursor-pointer border-none"
  >{product.image}</button>
  <div class="p-4">
    <span class="text-xs text-gray-400 uppercase tracking-wide">{product.category}</span>
    <button
      onclick={viewDetail}
      class="block text-[#1a1a2e] font-semibold mt-1 mb-1 text-base bg-transparent border-none cursor-pointer p-0 text-left hover:text-[#e94560] transition-colors"
    >{product.name}</button>

    <!-- Star ratings -->
    {#if product.rating}
      <div class="flex items-center gap-1 mb-2">
        <span class="text-yellow-400 text-sm">{stars()}</span>
        <span class="text-gray-400 text-xs">{product.rating.toFixed(1)}</span>
      </div>
    {/if}

    <p class="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
    <div class="flex items-center justify-between">
      <span class="text-lg font-bold text-[#e94560]">${product.price.toFixed(2)}</span>
      <button
        onclick={addToCart}
        disabled={!inStock}
        class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer border-none
          {inStock
            ? 'bg-[#e94560] text-white hover:bg-[#d63851]'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'}"
      >
        {inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  </div>
</div>
