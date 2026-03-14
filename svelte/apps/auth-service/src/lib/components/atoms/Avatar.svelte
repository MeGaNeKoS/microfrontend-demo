<script lang="ts">
  export let src: string = '';
  export let initial: string = '';
  export let alt: string = '';
  export let size: 'sm' | 'md' | 'lg' = 'md';

  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-lg',
    lg: 'w-20 h-20 text-3xl',
  };
</script>

{#if src}
  <img {src} {alt} class="{sizes[size]} rounded-full bg-slate-200 object-cover" />
{:else}
  <div class="{sizes[size]} rounded-full bg-[#e94560] text-white flex items-center justify-center font-bold">
    {initial}
  </div>
{/if}
