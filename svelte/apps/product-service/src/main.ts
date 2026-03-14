import './app.css';
import ProductCatalog from './lib/components/organisms/ProductCatalog.svelte';

const app = new ProductCatalog({
  target: document.getElementById('app')!,
});

export default app;
