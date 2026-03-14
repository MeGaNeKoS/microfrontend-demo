<script lang="ts">
  import { products, getCategories } from "../data/products";
  import ProductCard from "./ProductCard.svelte";

  let search = $state("");
  let selectedCategory = $state("All");
  const categories = ["All", ...getCategories()];

  let filtered = $derived(products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "All" || p.category === selectedCategory;
    return matchSearch && matchCat;
  }));
</script>

<div>
  <h1 class="text-2xl font-bold text-[#1a1a2e] mb-1">Product Catalog</h1>
  <p class="text-gray-500 mb-6">
    Built with <span class="text-[#ff3e00] font-semibold">Svelte 5</span> — {products.length} products available
  </p>

  <!-- Filters -->
  <div class="flex flex-wrap gap-4 mb-6">
    <input
      type="text"
      bind:value={search}
      placeholder="Search products..."
      class="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none min-w-[250px]"
    />
    <div class="flex gap-2">
      {#each categories as cat}
        <button
          onclick={() => selectedCategory = cat}
          class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer border-none
            {selectedCategory === cat
              ? 'bg-[#e94560] text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}"
        >
          {cat}
        </button>
      {/each}
    </div>
  </div>

  <!-- Products grid -->
  {#if filtered.length === 0}
    <div class="text-center py-12 text-gray-400">
      <p class="text-4xl mb-2">🔍</p>
      <p>No products found matching your criteria.</p>
    </div>
  {:else}
    <div class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
      {#each filtered as product (product.id)}
        <ProductCard {product} />
      {/each}
    </div>
  {/if}
</div>
