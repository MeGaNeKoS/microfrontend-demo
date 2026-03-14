<script lang="ts">
  export let src: string;
  export let alt: string;
  export let height: string = 'h-[180px]';

  $: isEmoji = !src.startsWith('http');
</script>

<div class="relative {height} overflow-hidden bg-slate-100 flex items-center justify-center">
  {#if isEmoji}
    <span class="text-6xl">{src}</span>
  {:else}
    <img {src} {alt} class="w-full h-full object-cover" />
  {/if}
  <slot />
</div>
