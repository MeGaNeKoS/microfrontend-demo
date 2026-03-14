<script lang="ts">
  export let id: string;
  export let label: string;
  export let type: string = 'text';
  export let value: string = '';
  export let placeholder: string = '';
</script>

<div class="mb-4">
  <label for={id} class="block mb-1.5 font-medium text-slate-700 text-sm">{label}</label>
  {#if type === 'password'}
    <input
      {id}
      type="password"
      bind:value
      {placeholder}
      class="w-full py-2.5 px-3 border border-gray-300 rounded-lg text-[0.9375rem] transition-colors duration-200 box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]"
    />
  {:else if type === 'email'}
    <input
      {id}
      type="email"
      bind:value
      {placeholder}
      class="w-full py-2.5 px-3 border border-gray-300 rounded-lg text-[0.9375rem] transition-colors duration-200 box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]"
    />
  {:else}
    <input
      {id}
      type="text"
      bind:value
      {placeholder}
      class="w-full py-2.5 px-3 border border-gray-300 rounded-lg text-[0.9375rem] transition-colors duration-200 box-border focus:outline-none focus:border-[#e94560] focus:ring-3 focus:ring-[rgba(233,69,96,0.1)]"
    />
  {/if}
</div>
