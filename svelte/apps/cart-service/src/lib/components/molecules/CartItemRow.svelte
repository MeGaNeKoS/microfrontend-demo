<script lang="ts">
  import type { CartItem } from 'shared';
  import QuantityButton from '../atoms/QuantityButton.svelte';
  import RemoveButton from '../atoms/RemoveButton.svelte';

  import { createEventDispatcher } from 'svelte';

  export let item: CartItem;

  const dispatch = createEventDispatcher<{
    updateQuantity: { productId: string; quantity: number };
    remove: { productId: string };
  }>();
</script>

<div class="flex items-center gap-4 bg-white p-4 rounded-[10px] border border-slate-200">
  <div class="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100">
    <img src={item.product.image} alt={item.product.name} class="w-full h-full object-cover" />
  </div>
  <div class="flex-1 min-w-0">
    <h4 class="m-0 mb-1 text-[#1a1a2e] text-[0.9375rem] font-semibold">{item.product.name}</h4>
    <p class="m-0 mb-1 text-slate-400 text-xs uppercase">{item.product.category}</p>
    <p class="m-0 text-slate-600 text-sm">${item.product.price.toFixed(2)}</p>
  </div>
  <div class="flex items-center border border-gray-300 rounded-md overflow-hidden">
    <QuantityButton
      direction="decrement"
      on:click={() => dispatch('updateQuantity', { productId: item.product.id, quantity: item.quantity - 1 })}
    />
    <span class="py-1.5 px-2.5 font-medium text-sm min-w-[1.5rem] text-center">{item.quantity}</span>
    <QuantityButton
      direction="increment"
      on:click={() => dispatch('updateQuantity', { productId: item.product.id, quantity: item.quantity + 1 })}
    />
  </div>
  <div class="font-semibold text-[#1a1a2e] min-w-[70px] text-right">
    ${(item.product.price * item.quantity).toFixed(2)}
  </div>
  <RemoveButton on:click={() => dispatch('remove', { productId: item.product.id })} />
</div>
