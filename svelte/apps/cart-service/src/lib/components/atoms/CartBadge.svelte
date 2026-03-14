<script lang="ts">
  export let count: number;
</script>

{#if count > 0}
  <span class="absolute -top-1 -right-2 bg-[#e94560] text-white text-[0.6875rem] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 leading-none">
    {count > 99 ? '99+' : count}
  </span>
{/if}
