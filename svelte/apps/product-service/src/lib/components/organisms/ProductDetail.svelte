<script lang="ts">
  import { EventBus } from 'shared';
  import type { Product } from 'shared';
  import { products } from '../../data/products';
  import ProductImage from '../atoms/ProductImage.svelte';
  import CategoryBadge from '../atoms/CategoryBadge.svelte';
  import PriceTag from '../atoms/PriceTag.svelte';
  import QuantitySelector from '../atoms/QuantitySelector.svelte';
  import StarRating from '../atoms/StarRating.svelte';
  import StockBadge from '../atoms/StockBadge.svelte';
  import WishlistButton from '../atoms/WishlistButton.svelte';

  export let productId: string = '';

  let quantity = 1;

  $: product = products.find((p) => p.id === productId) || null;
  $: relatedProducts = product
    ? products.filter((p) => p.category === product!.category && p.id !== product!.id).slice(0, 3)
    : [];

  function addToCart(p: Product) {
    EventBus.emit('cart:add', { product: p, quantity });
  }

  function buyNow(p: Product) {
    EventBus.emit('cart:add', { product: p, quantity });
    EventBus.emit('navigate', { path: '/cart' });
  }

  function goBack() {
    EventBus.emit('navigate', { path: '/products' });
  }

  function viewProduct(p: Product) {
    EventBus.emit('navigate', { path: `/product/${p.id}` });
  }
</script>

<div class="max-w-[900px] mx-auto">
  <button class="bg-transparent border-none text-[#e94560] cursor-pointer text-[0.9375rem] p-0 mb-6 inline-block hover:underline" on:click={goBack}>
    &larr; Back to Products
  </button>

  {#if product}
    <div class="grid grid-cols-2 gap-8 bg-white rounded-xl overflow-hidden border border-slate-200">
      <div class="relative">
        <WishlistButton productId={product.id} />
        <ProductImage src={product.image} alt={product.name} height="h-[400px]" />
      </div>
      <div class="p-8 flex flex-col">
        <CategoryBadge category={product.category} />
        <h1 class="my-2 text-[#1a1a2e] text-2xl font-bold">{product.name}</h1>
        <div class="mb-2">
          <StarRating rating={product.rating} />
        </div>
        <div class="mb-3">
          <StockBadge inStock={product.inStock} variant="inline" />
        </div>
        <p class="text-slate-600 leading-relaxed mb-4">{product.description}</p>
        <PriceTag price={product.price} size="lg" />
        <div class="flex gap-4 items-center mt-6 mb-4">
          <QuantitySelector bind:quantity />
        </div>
        <button
          class="w-full py-3 px-6 bg-[#e94560] text-white border-none rounded-lg cursor-pointer text-base font-semibold transition-colors duration-200 {product.inStock ? 'hover:bg-[#d63851]' : 'opacity-50 cursor-not-allowed'}"
          on:click={() => addToCart(product)}
          disabled={!product.inStock}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
        {#if product.inStock}
          <button
            class="w-full py-3 px-6 bg-white text-[#e94560] border-2 border-[#e94560] rounded-lg cursor-pointer text-base font-semibold transition-colors duration-200 mt-3 hover:bg-[#fff0f3]"
            on:click={() => buyNow(product)}
          >
            Buy Now
          </button>
        {/if}
      </div>
    </div>

    {#if relatedProducts.length > 0}
      <div class="mt-10">
        <h2 class="text-[#1a1a2e] text-xl font-bold m-0 mb-4">Related Products</h2>
        <div class="grid grid-cols-3 gap-4">
          {#each relatedProducts as related (related.id)}
            <button
              class="bg-white rounded-xl border border-slate-200 p-4 cursor-pointer text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col items-center gap-2"
              on:click={() => viewProduct(related)}
            >
              <div class="text-4xl">{related.image}</div>
              <div class="font-semibold text-[#1a1a2e] text-sm">{related.name}</div>
              <div class="font-bold text-[#e94560] text-sm">${related.price.toFixed(2)}</div>
            </button>
          {/each}
        </div>
      </div>
    {/if}
  {:else}
    <div class="text-center p-12 bg-white rounded-xl border border-slate-200">
      <h3 class="text-[#1a1a2e]">Product Not Found</h3>
      <p class="text-slate-500">The product you are looking for does not exist.</p>
    </div>
  {/if}
</div>
