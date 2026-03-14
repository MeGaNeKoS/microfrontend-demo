<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  export let variant: 'primary' | 'secondary' | 'ghost' | 'danger' = 'primary';
  export let size: 'sm' | 'md' | 'lg' = 'md';
  export let fullWidth: boolean = false;
  export let disabled: boolean = false;
  export let type: 'button' | 'submit' = 'button';

  const dispatch = createEventDispatcher();

  const variants = {
    primary: 'bg-[#e94560] text-white border-none hover:bg-[#d63851]',
    secondary: 'bg-white text-slate-600 border border-gray-300 hover:bg-slate-50',
    ghost: 'bg-[rgba(233,69,96,0.2)] text-[#e94560] border border-[rgba(233,69,96,0.3)] hover:bg-[rgba(233,69,96,0.3)]',
    danger: 'bg-white text-red-500 border border-red-200 hover:bg-red-50',
  };

  const sizes = {
    sm: 'py-1.5 px-3 text-[0.8125rem]',
    md: 'py-2 px-4 text-sm',
    lg: 'py-3 px-6 text-base',
  };
</script>

<button
  {type}
  {disabled}
  class="rounded-lg cursor-pointer font-medium transition-all duration-200 {variants[variant]} {sizes[size]} {fullWidth ? 'w-full' : ''} disabled:bg-slate-300 disabled:cursor-not-allowed disabled:text-white disabled:border-none"
  on:click
>
  <slot />
</button>
