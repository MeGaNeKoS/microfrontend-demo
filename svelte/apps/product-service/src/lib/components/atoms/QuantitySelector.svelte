<script lang="ts">
  export let quantity: number = 1;
  export let min: number = 1;
</script>

<div class="flex items-center border border-gray-300 rounded-lg overflow-hidden">
  <button
    class="py-2 px-3 bg-slate-50 border-none cursor-pointer text-base text-slate-700 hover:bg-slate-200"
    on:click={() => { quantity = Math.max(min, quantity - 1); }}
  >-</button>
  <span class="py-2 px-4 font-medium min-w-[2rem] text-center">{quantity}</span>
  <button
    class="py-2 px-3 bg-slate-50 border-none cursor-pointer text-base text-slate-700 hover:bg-slate-200"
    on:click={() => { quantity = quantity + 1; }}
  >+</button>
</div>
