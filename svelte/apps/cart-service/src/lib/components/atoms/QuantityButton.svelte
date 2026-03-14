<script lang="ts">
  export let direction: 'increment' | 'decrement';
  export let size: 'sm' | 'md' = 'sm';

  const sizes = {
    sm: 'py-1.5 px-2.5 text-sm',
    md: 'py-2 px-3 text-base',
  };
</script>

<button
  class="{sizes[size]} bg-slate-50 border-none cursor-pointer text-slate-700 hover:bg-slate-200"
  on:click
>
  {direction === 'increment' ? '+' : '-'}
</button>
