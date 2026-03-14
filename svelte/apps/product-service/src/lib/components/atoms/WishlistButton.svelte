<script lang="ts">
  import { isAuthenticated } from 'shared';
  import { EventBus } from 'shared';

  export let productId: string;
  export let wishlisted: boolean = false;

  function handleClick() {
    if (!isAuthenticated()) {
      alert('Sign in to save');
      EventBus.emit('navigate', { path: '/login' });
      return;
    }
    wishlisted = !wishlisted;
  }
</script>

<button
  class="absolute top-2 left-2 w-8 h-8 rounded-full border-none cursor-pointer text-lg flex items-center justify-center transition-all duration-200 z-10 {wishlisted ? 'bg-[#e94560] text-white' : 'bg-white/80 text-[#e94560] hover:bg-white hover:scale-110'}"
  on:click|stopPropagation={handleClick}
  title={isAuthenticated() ? (wishlisted ? 'Remove from wishlist' : 'Add to wishlist') : 'Sign in to save'}
>
  {wishlisted ? '♥' : '♡'}
</button>
