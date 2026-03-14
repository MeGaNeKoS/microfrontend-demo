<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { EventBus, isAuthenticated } from 'shared';
  import type { CartItem } from 'shared';
  import { getItems, getTotal, getCount, clearCart } from '../../store/cart-store';

  let items: CartItem[] = [];
  let total = 0;
  let count = 0;
  let orderPlaced = false;
  let orderNumber = '';

  // Form fields
  let name = '';
  let address = '';
  let city = '';
  let state = '';
  let zip = '';
  let country = '';
  let cardNumber = '';
  let expiry = '';
  let cvv = '';

  let cleanup: (() => void) | undefined;

  function refresh() {
    items = [...getItems()];
    total = getTotal();
    count = getCount();
  }

  onMount(() => {
    if (!isAuthenticated()) {
      EventBus.emit('navigate', { path: '/login' });
      return;
    }
    refresh();
    cleanup = EventBus.on('cart:count-changed', () => {
      refresh();
    });
  });

  onDestroy(() => {
    cleanup?.();
  });

  function generateOrderNumber(): string {
    return 'ORD-' + Math.random().toString(36).substring(2, 8).toUpperCase() + '-' + Date.now().toString(36).toUpperCase();
  }

  function handlePlaceOrder() {
    orderNumber = generateOrderNumber();
    clearCart();
    orderPlaced = true;
  }

  function continueShopping() {
    EventBus.emit('navigate', { path: '/products' });
  }
</script>

<div class="max-w-[1000px] mx-auto">
  {#if orderPlaced}
    <div class="text-center p-16 bg-white rounded-xl border border-slate-200">
      <div class="text-6xl mb-4">&#10004;</div>
      <h2 class="text-[#1a1a2e] text-2xl font-bold m-0 mb-2">Order Confirmed!</h2>
      <p class="text-slate-500 text-lg m-0 mb-2">Thank you for your purchase.</p>
      <p class="text-slate-400 text-sm m-0 mb-8">Order number: <span class="font-mono font-semibold text-[#1a1a2e]">{orderNumber}</span></p>
      <button
        class="py-3 px-6 bg-[#e94560] text-white border-none rounded-lg cursor-pointer text-[0.9375rem] font-semibold hover:bg-[#d63851] transition-colors duration-200"
        on:click={continueShopping}
      >
        Continue Shopping
      </button>
    </div>
  {:else}
    <h2 class="m-0 mb-6 text-[#1a1a2e] text-2xl font-bold">Checkout</h2>

    {#if items.length === 0}
      <div class="text-center p-12 bg-white rounded-xl border border-slate-200">
        <h3 class="text-[#1a1a2e] m-0 mb-2">Your cart is empty</h3>
        <p class="text-slate-500 m-0 mb-6">Add some products before checking out.</p>
        <button class="py-3 px-6 bg-[#e94560] text-white border-none rounded-lg cursor-pointer text-[0.9375rem] font-semibold hover:bg-[#d63851]" on:click={continueShopping}>
          Browse Products
        </button>
      </div>
    {:else}
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <!-- Left: Forms -->
        <div class="lg:col-span-2 flex flex-col gap-6">
          <!-- Shipping Form -->
          <div class="bg-white rounded-xl p-6 border border-slate-200">
            <h3 class="m-0 mb-4 text-[#1a1a2e] text-lg font-bold">Shipping Information</h3>
            <div class="flex flex-col gap-3">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1" for="name">Full Name</label>
                <input id="name" type="text" bind:value={name} placeholder="John Doe"
                  class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1" for="address">Address</label>
                <input id="address" type="text" bind:value={address} placeholder="123 Main St"
                  class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1" for="city">City</label>
                  <input id="city" type="text" bind:value={city} placeholder="New York"
                    class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1" for="state">State</label>
                  <input id="state" type="text" bind:value={state} placeholder="NY"
                    class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1" for="zip">ZIP Code</label>
                  <input id="zip" type="text" bind:value={zip} placeholder="10001"
                    class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1" for="country">Country</label>
                  <input id="country" type="text" bind:value={country} placeholder="United States"
                    class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
                </div>
              </div>
            </div>
          </div>

          <!-- Payment Form -->
          <div class="bg-white rounded-xl p-6 border border-slate-200">
            <h3 class="m-0 mb-4 text-[#1a1a2e] text-lg font-bold">Payment Information</h3>
            <div class="flex flex-col gap-3">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1" for="card">Card Number</label>
                <input id="card" type="text" bind:value={cardNumber} placeholder="1234 5678 9012 3456"
                  class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1" for="expiry">Expiry Date</label>
                  <input id="expiry" type="text" bind:value={expiry} placeholder="MM/YY"
                    class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1" for="cvv">CVV</label>
                  <input id="cvv" type="text" bind:value={cvv} placeholder="123"
                    class="w-full py-2.5 px-4 border border-gray-300 rounded-lg text-[0.9375rem] box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Order Summary -->
        <div>
          <div class="bg-white rounded-xl p-6 border border-slate-200 sticky top-20">
            <h3 class="m-0 mb-4 text-[#1a1a2e] text-lg font-bold">Order Summary</h3>

            <div class="flex flex-col gap-3 mb-4">
              {#each items as item (item.product.id)}
                <div class="flex justify-between items-center text-sm">
                  <div class="flex items-center gap-2">
                    <span>{item.product.image}</span>
                    <span class="text-slate-700">{item.product.name} x{item.quantity}</span>
                  </div>
                  <span class="font-medium text-[#1a1a2e]">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              {/each}
            </div>

            <div class="h-px bg-slate-200 my-3"></div>

            <div class="flex justify-between mb-3 text-slate-600 text-[0.9375rem]">
              <span>Subtotal ({count} items)</span>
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

            <button
              class="w-full py-3 bg-[#e94560] text-white border-none rounded-lg cursor-pointer text-base font-semibold mt-4 transition-colors duration-200 hover:bg-[#d63851]"
              on:click={handlePlaceOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    {/if}
  {/if}
</div>
