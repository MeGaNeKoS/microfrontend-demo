<script lang="ts">
  import { setUser, EventBus } from 'shared';
  import type { User } from 'shared';
  import InputField from '../atoms/InputField.svelte';
  import Button from '../atoms/Button.svelte';
  import UserCard from '../molecules/UserCard.svelte';

  let username = '';
  let email = '';

  const demoUsers: User[] = [
    { id: '1', name: 'Alice', email: 'alice@example.com', avatar: '' },
    { id: '2', name: 'Bob', email: 'bob@example.com', avatar: '' },
    { id: '3', name: 'Charlie', email: 'charlie@example.com', avatar: '' },
  ];

  function login(user: User) {
    setUser(user);
    EventBus.emit('auth:login', { user });
    EventBus.emit('navigate', { path: '/products' });
  }

  function handleSubmit() {
    if (!username.trim() || !email.trim()) return;
    const user: User = {
      id: Date.now().toString(),
      name: username.trim(),
      email: email.trim(),
      avatar: '',
    };
    login(user);
  }
</script>

<div class="flex justify-center items-center min-h-[60vh] p-8">
  <div class="bg-white rounded-xl p-10 w-full max-w-[420px] shadow-sm border border-slate-200">
    <h2 class="m-0 mb-2 text-[#1a1a2e] text-[1.75rem] font-bold">Sign In</h2>
    <p class="text-slate-500 mt-0 mb-6">Welcome back! Please sign in to continue.</p>

    <form on:submit|preventDefault={handleSubmit}>
      <InputField id="username" label="Username" type="text" bind:value={username} placeholder="Enter your username" />
      <InputField id="email" label="Email" type="email" bind:value={email} placeholder="Enter your email" />
      <Button type="submit" variant="primary" size="lg" fullWidth>Log In</Button>
    </form>

    <div class="flex items-center my-6 gap-4 before:content-[''] before:flex-1 before:h-px before:bg-slate-200 after:content-[''] after:flex-1 after:h-px after:bg-slate-200">
      <span class="text-slate-400 text-[0.8125rem] whitespace-nowrap">or sign in as demo user</span>
    </div>

    <div class="flex gap-3 justify-center">
      {#each demoUsers as user}
        <UserCard {user} on:click={() => login(user)} />
      {/each}
    </div>
  </div>
</div>
