<script lang="ts">
  import { onMount, onDestroy, tick } from 'svelte';
  import { EventBus, setUser, getUser, isAuthenticated } from 'shared';
  import type { ManifestRoute, ManifestHeaderWidget, RemoteManifest } from 'shared';

  interface NavItem extends ManifestRoute {
    remoteName: string;
  }

  interface HeaderWidget extends ManifestHeaderWidget {
    remoteName: string;
  }

  let navItems: NavItem[] = [];
  let headerWidgets: HeaderWidget[] = [];
  let currentPath = window.location.pathname;
  let loading = false;
  let loadError = '';
  let contentEl: HTMLDivElement;
  let headerWidgetEl: HTMLDivElement;
  let currentComponent: any = null;
  let mountedWidgets: any[] = [];

  const remotes = [
    { name: 'authService', label: 'Auth' },
    { name: 'productService', label: 'Products' },
    { name: 'cartService', label: 'Cart' },
  ];

  let cleanups: (() => void)[] = [];

  function navigate(path: string) {
    if (path === currentPath) return;
    history.pushState(null, '', path);
    currentPath = path;
    loadRoute(path);
  }

  function handlePopState() {
    currentPath = window.location.pathname;
    loadRoute(currentPath);
  }

  async function loadRemoteManifest(remoteName: string): Promise<RemoteManifest | null> {
    try {
      let manifestModule: { default: RemoteManifest };
      if (remoteName === 'authService') {
        manifestModule = await Promise.race([
          import('authService/manifest'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout')), 5000)
          ),
        ]);
      } else if (remoteName === 'productService') {
        manifestModule = await Promise.race([
          import('productService/manifest'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout')), 5000)
          ),
        ]);
      } else if (remoteName === 'cartService') {
        manifestModule = await Promise.race([
          import('cartService/manifest'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout')), 5000)
          ),
        ]);
      } else {
        console.warn(`Unknown remote: ${remoteName}`);
        return null;
      }
      return manifestModule.default;
    } catch (err) {
      console.warn(`Failed to load manifest from ${remoteName}:`, err);
      return null;
    }
  }

  async function discoverRemotes() {
    for (const remote of remotes) {
      const manifest = await loadRemoteManifest(remote.name);
      if (manifest) {
        // Add routes as nav items
        for (const route of manifest.routes) {
          if (!navItems.find((n) => n.path === route.path)) {
            navItems = [...navItems, { ...route, remoteName: remote.name }];
          }
        }
        // Register header widgets
        for (const widget of manifest.headerWidgets) {
          if (!headerWidgets.find((w) => w.name === widget.name)) {
            headerWidgets = [...headerWidgets, { ...widget, remoteName: remote.name }];
          }
        }
      }
    }

    // Mount header widgets after discovery
    await tick();
    mountHeaderWidgets();
  }

  async function importRemoteComponent(remoteName: string, exposedModule: string): Promise<any> {
    const key = `${remoteName}/${exposedModule.replace('./', '')}`;
    switch (key) {
      case 'authService/UserMenu':
        return import('authService/UserMenu');
      case 'authService/LoginForm':
        return import('authService/LoginForm');
      case 'productService/ProductCatalog':
        return import('productService/ProductCatalog');
      case 'productService/ProductDetail':
        return import('productService/ProductDetail');
      case 'cartService/CartPage':
        return import('cartService/CartPage');
      case 'cartService/MiniCart':
        return import('cartService/MiniCart');
      case 'cartService/CheckoutPage':
        return import('cartService/CheckoutPage');
      default:
        throw new Error(`Unknown remote component: ${key}`);
    }
  }

  async function mountHeaderWidgets() {
    // Clean up previously mounted widgets
    for (const w of mountedWidgets) {
      w.$destroy();
    }
    mountedWidgets = [];

    if (!headerWidgetEl) return;
    // Clear container using DOM API
    while (headerWidgetEl.firstChild) {
      headerWidgetEl.removeChild(headerWidgetEl.firstChild);
    }

    for (const widget of headerWidgets) {
      try {
        const mod = await importRemoteComponent(widget.remoteName, widget.exposedModule);
        const WidgetComponent = mod.default;
        const container = document.createElement('div');
        headerWidgetEl.appendChild(container);
        const instance = new WidgetComponent({ target: container });
        mountedWidgets.push(instance);
      } catch (err) {
        console.warn(`Failed to mount header widget ${widget.name}:`, err);
      }
    }
  }

  async function loadRoute(path: string) {
    // Destroy current component
    if (currentComponent) {
      currentComponent.$destroy();
      currentComponent = null;
    }

    if (!contentEl) return;
    // Clear content area
    while (contentEl.firstChild) {
      contentEl.removeChild(contentEl.firstChild);
    }

    // Home page
    if (path === '/' || path === '') {
      renderHomePage();
      return;
    }

    // Login page
    if (path === '/login') {
      loading = true;
      loadError = '';
      try {
        const mod = await Promise.race([
          import('authService/LoginForm'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout loading LoginForm')), 5000)
          ),
        ]);
        loading = false;
        await tick();
        if (contentEl) {
          currentComponent = new mod.default({ target: contentEl });
        }
      } catch (err) {
        loading = false;
        loadError = 'Failed to load login page. Please ensure auth-service is running on port 4001.';
      }
      return;
    }

    // Product detail
    const productMatch = path.match(/^\/product\/(.+)$/);
    if (productMatch) {
      loading = true;
      loadError = '';
      try {
        const mod = await Promise.race([
          import('productService/ProductDetail'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout loading ProductDetail')), 5000)
          ),
        ]);
        loading = false;
        await tick();
        if (contentEl) {
          currentComponent = new mod.default({
            target: contentEl,
            props: { productId: productMatch[1] },
          });
        }
      } catch (err) {
        loading = false;
        loadError = 'Failed to load product detail. Please ensure product-service is running on port 4002.';
      }
      return;
    }

    // Products page
    if (path === '/products') {
      loading = true;
      loadError = '';
      try {
        const mod = await Promise.race([
          import('productService/ProductCatalog'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout loading ProductCatalog')), 5000)
          ),
        ]);
        loading = false;
        await tick();
        if (contentEl) {
          currentComponent = new mod.default({ target: contentEl });
        }
      } catch (err) {
        loading = false;
        loadError = 'Failed to load products. Please ensure product-service is running on port 4002.';
      }
      return;
    }

    // Cart page
    if (path === '/cart') {
      loading = true;
      loadError = '';
      try {
        const mod = await Promise.race([
          import('cartService/CartPage'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout loading CartPage')), 5000)
          ),
        ]);
        loading = false;
        await tick();
        if (contentEl) {
          currentComponent = new mod.default({ target: contentEl });
        }
      } catch (err) {
        loading = false;
        loadError = 'Failed to load cart. Please ensure cart-service is running on port 4003.';
      }
      return;
    }

    // Checkout page
    if (path === '/checkout') {
      if (!isAuthenticated()) {
        navigate('/login');
        return;
      }
      loading = true;
      loadError = '';
      try {
        const mod = await Promise.race([
          import('cartService/CheckoutPage'),
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('Timeout loading CheckoutPage')), 5000)
          ),
        ]);
        loading = false;
        await tick();
        if (contentEl) {
          currentComponent = new mod.default({ target: contentEl });
        }
      } catch (err) {
        loading = false;
        loadError = 'Failed to load checkout. Please ensure cart-service is running on port 4003.';
      }
      return;
    }

    // 404
    loadError = '';
    renderNotFound();
  }

  function renderHomePage() {
    if (!contentEl) return;
    while (contentEl.firstChild) {
      contentEl.removeChild(contentEl.firstChild);
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'text-center py-8';

    const heading = document.createElement('h1');
    heading.className = 'text-[#1a1a2e] text-2xl font-bold m-0 mb-2';
    heading.textContent = 'Welcome to Svelte Microfrontends';
    wrapper.appendChild(heading);

    const subtitle = document.createElement('p');
    subtitle.className = 'text-slate-500 text-lg mt-0 mb-10';
    subtitle.textContent = 'A modular e-commerce platform built with Svelte 4 and Module Federation';
    wrapper.appendChild(subtitle);

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5 text-left';

    const cards = [
      { title: 'Auth Service', desc: 'Handles user authentication with login forms and user menu. Port 4001.', icon: '\uD83D\uDD11' },
      { title: 'Product Service', desc: 'Product catalog, search, filtering, and product details. Port 4002.', icon: '\uD83D\uDCE6' },
      { title: 'Cart Service', desc: 'Shopping cart management with mini-cart widget. Port 4003.', icon: '\uD83D\uDED2' },
      { title: 'Shell', desc: 'Orchestrates all microfrontends, handles routing and layout. Port 4000.', icon: '\uD83C\uDFE0' },
    ];

    for (const card of cards) {
      const cardEl = document.createElement('div');
      cardEl.className = 'bg-white rounded-xl p-6 border border-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg';

      const iconEl = document.createElement('div');
      iconEl.className = 'text-3xl mb-3';
      iconEl.textContent = card.icon;
      cardEl.appendChild(iconEl);

      const titleEl = document.createElement('h3');
      titleEl.className = 'text-[#1a1a2e] text-[1.0625rem] font-semibold m-0 mb-2';
      titleEl.textContent = card.title;
      cardEl.appendChild(titleEl);

      const descEl = document.createElement('p');
      descEl.className = 'text-slate-500 text-sm leading-relaxed m-0';
      descEl.textContent = card.desc;
      cardEl.appendChild(descEl);

      grid.appendChild(cardEl);
    }

    wrapper.appendChild(grid);
    contentEl.appendChild(wrapper);
  }

  function renderNotFound() {
    if (!contentEl) return;
    while (contentEl.firstChild) {
      contentEl.removeChild(contentEl.firstChild);
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'text-center p-16';

    const heading = document.createElement('h2');
    heading.className = 'text-[#1a1a2e]';
    heading.textContent = '404 - Page Not Found';
    wrapper.appendChild(heading);

    const text = document.createElement('p');
    text.className = 'text-slate-500';
    text.textContent = 'The page you are looking for does not exist.';
    wrapper.appendChild(text);

    contentEl.appendChild(wrapper);
  }

  onMount(() => {
    // Listen for navigation events
    const cleanupNav = EventBus.on('navigate', ({ path }) => {
      navigate(path);
    });
    cleanups.push(cleanupNav);

    // Listen for auth events
    const cleanupLogin = EventBus.on('auth:login', ({ user }) => {
      setUser(user);
    });
    cleanups.push(cleanupLogin);

    const cleanupLogout = EventBus.on('auth:logout', () => {
      setUser(null);
    });
    cleanups.push(cleanupLogout);

    // Listen for cart:add to init cart store listeners
    let cartListenersInitialized = false;
    const initCartListeners = async () => {
      if (cartListenersInitialized) return;
      cartListenersInitialized = true;
      try {
        const cartStore = await import('cartService/CartPage');
        // The cart store's initCartListeners will be called from cart-store
      } catch {
        // ignore
      }
    };

    // Popstate for browser back/forward
    window.addEventListener('popstate', handlePopState);

    // Discover remotes, then load current route
    discoverRemotes().then(() => {
      loadRoute(currentPath);
    });

    // Initialize cart store listeners (importing the module auto-initializes)
    import('cartService/cart-store').catch(() => {
      console.warn('Cart store not available yet');
    });
  });

  onDestroy(() => {
    for (const cleanup of cleanups) {
      cleanup();
    }
    window.removeEventListener('popstate', handlePopState);
    if (currentComponent) {
      currentComponent.$destroy();
    }
    for (const w of mountedWidgets) {
      w.$destroy();
    }
  });

  function isActive(path: string): boolean {
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  }
</script>

<header class="fixed top-0 left-0 right-0 h-[60px] bg-[#1a1a2e] flex items-center justify-between px-6 z-[100] shadow-[0_2px_8px_rgba(0,0,0,0.2)]">
  <button
    class="bg-transparent border-none text-[#e94560] font-bold text-xl tracking-tight cursor-pointer p-0 font-[inherit] hover:opacity-90"
    on:click={() => navigate('/')}
  >
    Svelte MFE
  </button>
  <div class="flex items-center gap-4" bind:this={headerWidgetEl}></div>
</header>

<nav class="fixed left-0 top-[60px] bottom-0 w-[220px] bg-white border-r border-slate-200 py-4 overflow-y-auto z-50">
  <div class="px-5 py-2 text-[0.6875rem] uppercase tracking-wider text-slate-400 font-semibold">Navigation</div>
  <button
    class="nav-item"
    class:active={isActive('/')}
    on:click={() => navigate('/')}
  >
    <span class="text-lg w-6 text-center">{'\uD83C\uDFE0'}</span>
    <span>Home</span>
  </button>

  {#each navItems.filter(item => !item.hidden) as item (item.path)}
    <button
      class="nav-item"
      class:active={isActive(item.path)}
      on:click={() => navigate(item.path)}
    >
      <span class="text-lg w-6 text-center">{item.icon}</span>
      <span>{item.label}</span>
    </button>
  {/each}
</nav>

<main class="ml-[220px] mt-[60px] p-8 min-h-[calc(100vh-60px)]">
  {#if loading}
    <div class="flex flex-col items-center justify-center p-16 text-slate-500">
      <div class="w-10 h-10 border-3 border-slate-200 border-t-[#e94560] rounded-full animate-spin mb-4"></div>
      <p>Loading...</p>
    </div>
  {/if}

  {#if loadError}
    <div class="bg-red-50 border border-red-200 rounded-xl p-8 text-center max-w-[500px] mx-auto mt-8">
      <h3 class="text-red-600 m-0 mb-2">Error Loading Module</h3>
      <p class="text-red-900 m-0">{loadError}</p>
    </div>
  {/if}

  <div bind:this={contentEl} class="min-h-[200px]"></div>
</main>
