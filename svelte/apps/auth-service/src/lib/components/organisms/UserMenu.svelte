<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { getUser, setUser, isAuthenticated, EventBus } from 'shared';
  import type { User } from 'shared';
  import Avatar from '../atoms/Avatar.svelte';
  import Button from '../atoms/Button.svelte';

  let user: User | null = getUser();
  let authenticated = isAuthenticated();
  let dropdownOpen = false;

  let cleanupLogin: (() => void) | undefined;
  let cleanupLogout: (() => void) | undefined;
  let menuRef: HTMLDivElement;

  onMount(() => {
    cleanupLogin = EventBus.on('auth:login', (detail) => {
      user = detail.user;
      authenticated = true;
    });
    cleanupLogout = EventBus.on('auth:logout', () => {
      user = null;
      authenticated = false;
      dropdownOpen = false;
    });

    function handleClickOutside(e: MouseEvent) {
      if (menuRef && !menuRef.contains(e.target as Node)) {
        dropdownOpen = false;
      }
    }
    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  });

  onDestroy(() => {
    cleanupLogin?.();
    cleanupLogout?.();
  });

  function handleSignIn() {
    EventBus.emit('navigate', { path: '/login' });
  }

  function handleSignOut() {
    setUser(null);
    user = null;
    authenticated = false;
    dropdownOpen = false;
    EventBus.emit('auth:logout', {});
    EventBus.emit('navigate', { path: '/' });
  }

  function toggleDropdown() {
    dropdownOpen = !dropdownOpen;
  }
</script>

<div class="relative flex items-center" bind:this={menuRef}>
  {#if authenticated && user}
    <button
      class="flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
      on:click={toggleDropdown}
    >
      <Avatar initial={user.name.charAt(0)} alt={user.name} size="sm" />
      <span class="text-slate-200 text-sm font-medium">{user.name}</span>
    </button>

    {#if dropdownOpen}
      <div class="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-slate-200 min-w-[200px] py-2 z-50">
        <div class="px-4 py-2 border-b border-slate-200">
          <div class="font-semibold text-[#1a1a2e] text-sm">{user.name}</div>
          <div class="text-slate-500 text-xs mt-0.5">{user.email}</div>
        </div>
        <div class="px-4 py-2">
          <button
            class="bg-transparent border-none text-red-500 cursor-pointer text-sm font-medium p-0 hover:text-red-700"
            on:click={handleSignOut}
          >
            Sign Out
          </button>
        </div>
      </div>
    {/if}
  {:else}
    <Button variant="primary" size="md" on:click={handleSignIn}>Sign In</Button>
  {/if}
</div>
