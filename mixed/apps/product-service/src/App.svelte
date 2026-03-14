<script lang="ts">
  import ProductCatalog from "./components/ProductCatalog.svelte";
  import ProductDetail from "./components/ProductDetail.svelte";

  let showDetail = $state(false);
  let detailId = $state(1);
</script>

<div style="padding: 2rem;">
  <h1>Product Service (Svelte) - Standalone</h1>
  <div style="margin: 1rem 0;">
    <button onclick={() => { showDetail = false; }}>Catalog</button>
    <button onclick={() => { showDetail = true; }}>Detail (ID: {detailId})</button>
    <input type="number" bind:value={detailId} min="1" max="8" style="width: 60px; margin-left: 8px;" />
  </div>
  {#if showDetail}
    <ProductDetail productId={detailId} />
  {:else}
    <ProductCatalog />
  {/if}
</div>
