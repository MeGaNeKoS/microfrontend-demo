<script lang="ts">
  import type { Product } from 'shared';
  import ProductImage from '../atoms/ProductImage.svelte';
  import CategoryBadge from '../atoms/CategoryBadge.svelte';
  import PriceTag from '../atoms/PriceTag.svelte';
  import StarRating from '../atoms/StarRating.svelte';
  import StockBadge from '../atoms/StockBadge.svelte';
  import WishlistButton from '../atoms/WishlistButton.svelte';

  export let product: Product;

  import { createEventDispatcher } from 'svelte';
  const dispatch = createEventDispatcher<{
    addToCart: Product;
    viewProduct: Product;
  }>();
</script>

<div class="bg-white rounded-xl overflow-hidden border border-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
  <button class="w-full bg-transparent border-none p-0 cursor-pointer relative" on:click={() => dispatch('viewProduct', product)}>
    <WishlistButton productId={product.id} />
    <StockBadge inStock={product.inStock} variant="overlay" />
    <ProductImage src={product.image} alt={product.name} />
  </button>
  <div class="p-4">
    <CategoryBadge category={product.category} />
    <button
      class="bg-transparent border-none p-0 text-[#1a1a2e] text-[1.0625rem] font-semibold cursor-pointer text-left block mb-1.5 mt-1 hover:text-[#e94560]"
      on:click={() => dispatch('viewProduct', product)}
    >
      {product.name}
    </button>
    <div class="mb-2">
      <StarRating rating={product.rating} />
    </div>
    <p class="text-slate-500 text-sm leading-snug m-0 mb-3 line-clamp-2">{product.description}</p>
    <div class="mb-3">
      <PriceTag price={product.price} />
    </div>
    <button
      class="py-2 px-4 bg-[#e94560] text-white border-none rounded-md cursor-pointer text-[0.8125rem] font-medium transition-colors duration-200 {product.inStock ? 'hover:bg-[#d63851]' : 'opacity-50 cursor-not-allowed'}"
      on:click={() => { if (product.inStock) dispatch('addToCart', product); }}
      disabled={!product.inStock}
    >
      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
    </button>
  </div>
</div>
