import './app.css';
import CartPage from './lib/components/organisms/CartPage.svelte';

const app = new CartPage({
  target: document.getElementById('app')!,
});

export default app;
