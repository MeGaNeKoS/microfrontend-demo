<script lang="ts">
  import { EventBus } from 'shared';
  import type { Product } from 'shared';
  import { products } from '../../data/products';
  import ProductCard from '../molecules/ProductCard.svelte';
  import CategoryFilter from '../atoms/CategoryFilter.svelte';

  let searchQuery = '';
  let selectedCategory = 'All';

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  $: filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  function addToCart(product: Product) {
    EventBus.emit('cart:add', { product, quantity: 1 });
  }

  function viewProduct(product: Product) {
    EventBus.emit('navigate', { path: `/product/${product.id}` });
  }
</script>

<div>
  <div class="mb-6">
    <h2 class="m-0 mb-4 text-[#1a1a2e] text-2xl font-bold">Product Catalog</h2>
    <div class="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Search products..."
        bind:value={searchQuery}
        class="py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] w-full max-w-[400px] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]"
      />
      <CategoryFilter {categories} bind:selected={selectedCategory} />
    </div>
  </div>

  <div class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
    {#each filteredProducts as product (product.id)}
      <ProductCard
        {product}
        on:addToCart={(e) => addToCart(e.detail)}
        on:viewProduct={(e) => viewProduct(e.detail)}
      />
    {/each}
  </div>

  {#if filteredProducts.length === 0}
    <div class="text-center p-12 text-slate-500">
      <p>No products found matching your criteria.</p>
    </div>
  {/if}
</div>
