<script lang="ts">
  import { EventBus, type Product } from "shared";
  import { getProductById, products } from "../data/products";

  let { productId = 0 }: { productId?: number } = $props();
  let product: Product | undefined = $derived(getProductById(productId));
  let quantity = $state(1);

  let relatedProducts = $derived(
    product
      ? products.filter(p => p.category === product!.category && p.id !== product!.id).slice(0, 3)
      : []
  );

  let stars = $derived(() => {
    const r = product?.rating ?? 0;
    const full = Math.floor(r);
    const hasHalf = r % 1 >= 0.25;
    const filled = full + (hasHalf ? 1 : 0);
    const empty = 5 - filled;
    return "\u2605".repeat(filled) + "\u2606".repeat(empty);
  });

  let inStock = $derived(product ? product.inStock !== false : true);

  function goToProduct(id: number) {
    EventBus.emit("navigate", { path: `/products/${id}` });
  }

  function addToCart() {
    if (!product || !inStock) return;
    for (let i = 0; i < quantity; i++) {
      EventBus.emit("cart:add", { product });
    }
  }

  function buyNow() {
    if (!product || !inStock) return;
    for (let i = 0; i < quantity; i++) {
      EventBus.emit("cart:add", { product });
    }
    EventBus.emit("navigate", { path: "/cart" });
  }

  function goBack() {
    EventBus.emit("navigate", { path: "/products" });
  }
</script>

{#if !product}
  <div class="text-center py-20">
    <h2 class="text-xl font-semibold text-gray-900 mb-2">Product Not Found</h2>
    <p class="text-gray-500 mb-4">The product you are looking for does not exist.</p>
    <button
      onclick={goBack}
      class="bg-[#e94560] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#d63851] transition-colors cursor-pointer border-none"
    >
      Back to Products
    </button>
  </div>
{:else}
  <div>
    <button
      onclick={goBack}
      class="flex items-center gap-1 text-gray-500 hover:text-gray-900 mb-6 cursor-pointer bg-transparent border-none text-sm"
    >
      &larr; Back to Products
    </button>

    <div class="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div class="grid grid-cols-1 md:grid-cols-2">
        <div class="h-80 bg-gray-50 flex items-center justify-center text-[120px]">
          {product.image}
        </div>
        <div class="p-8 flex flex-col">
          <div class="text-xs text-gray-400 uppercase tracking-wider mb-2">
            {product.category}
          </div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>

          <!-- Star ratings -->
          {#if product.rating}
            <div class="flex items-center gap-2 mb-4">
              <span class="text-yellow-400 text-lg">{stars()}</span>
              <span class="text-gray-500 text-sm font-medium">{product.rating.toFixed(1)}</span>
            </div>
          {/if}

          <!-- Stock status -->
          {#if inStock}
            <span class="inline-flex items-center gap-1 text-green-600 text-sm font-medium mb-4">
              <span class="w-2 h-2 bg-green-500 rounded-full inline-block"></span> In Stock
            </span>
          {:else}
            <span class="inline-flex items-center gap-1 text-red-500 text-sm font-medium mb-4">
              <span class="w-2 h-2 bg-red-500 rounded-full inline-block"></span> Out of Stock
            </span>
          {/if}

          <p class="text-gray-600 mb-6 flex-1">{product.description}</p>
          <div class="mb-6">
            <span class="text-2xl font-bold text-[#e94560]">${product.price.toFixed(2)}</span>
          </div>
          <div class="flex items-center gap-4">
            <div class="flex items-center border border-gray-300 rounded-lg">
              <button
                onclick={() => quantity = Math.max(1, quantity - 1)}
                class="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer bg-transparent border-none"
              >
                -
              </button>
              <span class="px-4 py-2 text-sm font-medium">{quantity}</span>
              <button
                onclick={() => quantity += 1}
                class="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer bg-transparent border-none"
              >
                +
              </button>
            </div>
            <button
              onclick={addToCart}
              disabled={!inStock}
              class="flex-1 py-2.5 rounded-lg font-semibold transition-colors cursor-pointer border-none
                {inStock
                  ? 'bg-[#e94560] text-white hover:bg-[#d63851]'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'}"
            >
              {inStock ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>
          <!-- Buy Now button -->
          {#if inStock}
            <button
              onclick={buyNow}
              class="w-full mt-3 py-2.5 rounded-lg font-semibold transition-colors cursor-pointer border-2 border-[#e94560] bg-white text-[#e94560] hover:bg-[#fef2f4]"
            >
              Buy Now
            </button>
          {/if}
        </div>
      </div>
    </div>

    {#if relatedProducts.length > 0}
      <div class="mt-10">
        <h2 class="text-xl font-bold text-[#1a1a2e] mb-4">Related Products</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {#each relatedProducts as rp (rp.id)}
            <button
              onclick={() => goToProduct(rp.id)}
              class="bg-white rounded-xl border border-gray-200 p-4 text-left cursor-pointer hover:shadow-md transition-shadow"
            >
              <div class="text-4xl text-center mb-3">{rp.image}</div>
              <h3 class="font-semibold text-sm text-[#1a1a2e] mb-1">{rp.name}</h3>
              <span class="text-sm font-bold text-[#e94560]">${rp.price.toFixed(2)}</span>
            </button>
          {/each}
        </div>
      </div>
    {/if}
  </div>
{/if}
