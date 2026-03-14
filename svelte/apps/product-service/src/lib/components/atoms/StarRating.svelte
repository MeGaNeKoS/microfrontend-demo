<script lang="ts">
  export let rating: number;
  export let showValue: boolean = true;

  function renderStars(r: number): string {
    const full = Math.floor(r);
    const half = r % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '\u2605'.repeat(full) + (half ? '\u00BD' : '') + '\u2606'.repeat(empty);
  }
</script>

<div class="flex items-center gap-1.5">
  <span class="text-amber-500 text-sm">{renderStars(rating)}</span>
  {#if showValue}
    <span class="text-slate-500 text-[0.8125rem]">{rating}</span>
  {/if}
</div>
