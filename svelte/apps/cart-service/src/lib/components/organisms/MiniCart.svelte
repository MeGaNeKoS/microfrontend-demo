<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { EventBus } from 'shared';
  import { getCount } from '../../store/cart-store';
  import CartIcon from '../atoms/CartIcon.svelte';
  import CartBadge from '../atoms/CartBadge.svelte';

  let count = getCount();

  let cleanup: (() => void) | undefined;

  onMount(() => {
    cleanup = EventBus.on('cart:count-changed', (detail) => {
      count = detail.count;
    });
  });

  onDestroy(() => {
    cleanup?.();
  });

  function goToCart() {
    EventBus.emit('navigate', { path: '/cart' });
  }
</script>

<button class="relative bg-transparent border-none cursor-pointer p-1.5 flex items-center text-slate-200 text-xl transition-colors duration-200 hover:text-[#e94560]" on:click={goToCart}>
  <CartIcon />
  <CartBadge {count} />
</button>
