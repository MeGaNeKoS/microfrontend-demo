<script lang="ts">
  export let price: number;
  export let size: 'sm' | 'md' | 'lg' = 'md';

  const sizes = {
    sm: 'text-sm',
    md: 'text-xl',
    lg: 'text-[1.75rem]',
  };
</script>

<div class="{sizes[size]} font-bold text-[#e94560]">${price.toFixed(2)}</div>
