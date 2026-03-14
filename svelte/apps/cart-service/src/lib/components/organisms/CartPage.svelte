<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { EventBus, isAuthenticated } from 'shared';
  import type { CartItem } from 'shared';
  import { getItems, getTotal, getCount, removeItem, updateQuantity, clearCart } from '../../store/cart-store';
  import CartItemRow from '../molecules/CartItemRow.svelte';

  let items: CartItem[] = getItems();
  let total = getTotal();

  let cleanup: (() => void) | undefined;

  function refresh() {
    items = [...getItems()];
    total = getTotal();
  }

  onMount(() => {
    refresh();
    cleanup = EventBus.on('cart:count-changed', () => {
      refresh();
    });
  });

  onDestroy(() => {
    cleanup?.();
  });

  function handleRemove(productId: string) {
    removeItem(productId);
    EventBus.emit('cart:remove', { productId });
    refresh();
  }

  function handleUpdateQty(productId: string, newQty: number) {
    if (newQty < 1) {
      handleRemove(productId);
      return;
    }
    updateQuantity(productId, newQty);
    refresh();
  }

  function handleClear() {
    clearCart();
    refresh();
  }

  function handleCheckout() {
    if (!isAuthenticated()) {
      EventBus.emit('navigate', { path: '/login' });
      return;
    }
    EventBus.emit('navigate', { path: '/checkout' });
  }

  function continueShopping() {
    EventBus.emit('navigate', { path: '/products' });
  }
</script>

<div class="max-w-[1000px] mx-auto">
  <div class="flex items-center justify-between mb-6">
    <h2 class="m-0 text-[#1a1a2e] text-2xl font-bold">Shopping Cart</h2>
    {#if items.length > 0}
      <button class="bg-transparent border-none text-red-500 cursor-pointer text-sm font-medium p-0 hover:text-red-700 hover:underline" on:click={handleClear}>
        Clear Cart
      </button>
    {/if}
  </div>

  {#if items.length === 0}
    <div class="text-center p-12 bg-white rounded-xl border border-slate-200">
      <div class="text-6xl mb-4">&#128722;</div>
      <h3 class="text-[#1a1a2e] m-0 mb-2">Your cart is empty</h3>
      <p class="text-slate-500 m-0 mb-6">Add some products to get started!</p>
      <button class="py-3 px-6 bg-[#e94560] text-white border-none rounded-lg cursor-pointer text-[0.9375rem] font-semibold hover:bg-[#d63851]" on:click={continueShopping}>
        Browse Products
      </button>
    </div>
  {:else}
    <div class="grid grid-cols-[1fr_320px] gap-6 items-start">
      <div class="flex flex-col gap-3">
        {#each items as item (item.product.id)}
          <CartItemRow
            {item}
            on:updateQuantity={(e) => handleUpdateQty(e.detail.productId, e.detail.quantity)}
            on:remove={(e) => handleRemove(e.detail.productId)}
          />
        {/each}
      </div>

      <div>
        <div class="bg-white rounded-xl p-6 border border-slate-200 sticky top-20">
          <h3 class="m-0 mb-4 text-[#1a1a2e] text-lg font-bold">Order Summary</h3>
          <div class="flex justify-between mb-3 text-slate-600 text-[0.9375rem]">
            <span>Items ({getCount()})</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div class="flex justify-between mb-3 text-slate-600 text-[0.9375rem]">
            <span>Shipping</span>
            <span class="text-green-500 font-medium">FREE</span>
          </div>
          <div class="h-px bg-slate-200 my-3"></div>
          <div class="flex justify-between mb-3 font-bold text-[#1a1a2e] text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button class="w-full py-3 bg-[#e94560] text-white border-none rounded-lg cursor-pointer text-base font-semibold mt-4 transition-colors duration-200 hover:bg-[#d63851]" on:click={handleCheckout}>
            Proceed to Checkout
          </button>
          <button class="w-full py-2.5 bg-white text-slate-600 border border-gray-300 rounded-lg cursor-pointer text-sm mt-2 transition-all duration-200 hover:bg-slate-50" on:click={continueShopping}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  {/if}
</div>
