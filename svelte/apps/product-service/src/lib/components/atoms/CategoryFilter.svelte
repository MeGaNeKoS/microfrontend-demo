<script lang="ts">
  export let categories: string[];
  export let selected: string;
</script>

<div class="flex gap-2 flex-wrap">
  {#each categories as category}
    <button
      class="py-1.5 px-3.5 border rounded-full cursor-pointer text-[0.8125rem] transition-all duration-200
        {selected === category
          ? 'bg-[#e94560] text-white border-[#e94560]'
          : 'bg-white text-slate-600 border-gray-300 hover:border-[#e94560] hover:text-[#e94560]'}"
      on:click={() => { selected = category; }}
    >
      {category}
    </button>
  {/each}
</div>
