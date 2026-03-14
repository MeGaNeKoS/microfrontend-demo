import './app.css';
import LoginForm from './lib/components/organisms/LoginForm.svelte';

const app = new LoginForm({
  target: document.getElementById('app')!,
});

export default app;
