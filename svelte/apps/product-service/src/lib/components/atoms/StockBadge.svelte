<script lang="ts">
  export let inStock: boolean;
  export let variant: 'overlay' | 'inline' = 'overlay';
</script>

{#if variant === 'overlay'}
  {#if !inStock}
    <span class="absolute top-2 right-2 bg-red-500 text-white py-1 px-2 rounded text-xs font-semibold">Out of Stock</span>
  {/if}
{:else}
  <div class="text-sm font-medium {inStock ? 'text-green-500' : 'text-red-500'}">
    {inStock ? 'In Stock' : 'Out of Stock'}
  </div>
{/if}
