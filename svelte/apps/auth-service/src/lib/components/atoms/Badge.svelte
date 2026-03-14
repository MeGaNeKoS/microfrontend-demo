<script lang="ts">
  export let text: string;
  export let variant: 'primary' | 'secondary' | 'outline' = 'primary';

  const variants = {
    primary: 'bg-[#e94560] text-white',
    secondary: 'bg-slate-100 text-slate-600',
    outline: 'bg-transparent border border-[#e94560] text-[#e94560]',
  };
</script>

<span class="inline-flex items-center py-0.5 px-2 rounded-full text-xs font-semibold {variants[variant]}">
  {text}
</span>
