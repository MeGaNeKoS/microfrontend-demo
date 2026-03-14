<script lang="ts">
  import Avatar from '../atoms/Avatar.svelte';
  import type { User } from 'shared';

  export let user: User;
</script>

<button
  class="flex flex-col items-center gap-1.5 py-3 px-4 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer transition-all duration-200 text-[0.8125rem] text-slate-700 hover:bg-slate-100 hover:border-[#e94560]"
  on:click
>
  <Avatar initial={user.name.charAt(0)} alt={user.name} size="md" />
  <span>{user.name}</span>
</button>
