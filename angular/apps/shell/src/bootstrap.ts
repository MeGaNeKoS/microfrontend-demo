import "./styles.css";
import { EventBus, setUser, getUser } from "shared";
import type { CartItem, Product } from "shared";

const CART_KEY = "__mfe_cart_items__" as const;

interface MfeWindow { [CART_KEY]?: CartItem[] }

let currentPath = window.location.pathname || "/";

function navigateTo(path: string) {
  if (path === currentPath) return;
  currentPath = path;
  window.history.pushState(null, "", path);
  updateActiveNav();
  renderRoute();
}

window.addEventListener("popstate", () => {
  currentPath = window.location.pathname;
  updateActiveNav();
  renderRoute();
});

const navItems = [
  { path: "/", icon: "🏠", label: "Home" },
  { path: "/products", icon: "📦", label: "Products" },
  { path: "/cart", icon: "🛒", label: "Cart" },
];

function renderShell() {
  const root = document.getElementById("app")!;
  root.innerHTML = `
    <header class="fixed top-0 left-0 w-full h-[60px] bg-[#1a1a2e] flex items-center px-6 z-[100] justify-between shadow">
      <a id="brand" class="text-[#e94560] text-xl font-bold cursor-pointer no-underline">MicroShop</a>
      <div class="flex items-center gap-4">
        <div id="widget-mini-cart"></div>
        <div id="widget-user-menu"></div>
      </div>
    </header>
    <nav id="sidebar" class="fixed left-0 top-[60px] w-[220px] h-[calc(100vh-60px)] bg-white border-r border-gray-200 py-4 overflow-y-auto"></nav>
    <main id="main-content" class="ml-[220px] mt-[60px] p-8 min-h-[calc(100vh-60px)] bg-[#f0f2f5]"></main>
  `;

  document.getElementById("brand")!.addEventListener("click", () => navigateTo("/"));

  const sidebar = document.getElementById("sidebar")!;
  for (const item of navItems) {
    const btn = document.createElement("button");
    btn.dataset.path = item.path;
    btn.className = "nav-btn block w-full py-3 px-6 border-none text-left cursor-pointer text-[0.95rem] transition-colors duration-200 border-l-[3px] bg-transparent text-gray-500 border-l-transparent hover:bg-gray-100";
    btn.innerHTML = `<span class="mr-3">${item.icon}</span>${item.label}`;
    btn.addEventListener("click", () => navigateTo(item.path));
    sidebar.appendChild(btn);
  }

  updateActiveNav();
}

function updateActiveNav() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const el = btn as HTMLButtonElement;
    const path = el.dataset.path!;
    const active = path === "/" ? currentPath === "/" : currentPath.startsWith(path);
    if (active) {
      el.className = "nav-btn block w-full py-3 px-6 border-none text-left cursor-pointer text-[0.95rem] transition-colors duration-200 border-l-[3px] bg-[#fef2f4] text-[#e94560] border-l-[#e94560] font-semibold";
    } else {
      el.className = "nav-btn block w-full py-3 px-6 border-none text-left cursor-pointer text-[0.95rem] transition-colors duration-200 border-l-[3px] bg-transparent text-gray-500 border-l-transparent hover:bg-gray-100";
    }
  });
}

const moduleMap: Record<string, () => Promise<any>> = {
  "authService/LoginForm": () => import("authService/LoginForm"),
  "authService/UserMenu": () => import("authService/UserMenu"),
  "productService/ProductCatalog": () => import("productService/ProductCatalog"),
  "productService/ProductDetail": () => import("productService/ProductDetail"),
  "cartService/CartPage": () => import("cartService/CartPage"),
  "cartService/MiniCart": () => import("cartService/MiniCart"),
  "cartService/CheckoutPage": () => import("cartService/CheckoutPage"),
};

async function loadRemote(key: string): Promise<any> {
  const loader = moduleMap[key];
  if (!loader) return null;
  try {
    const mod = await loader();
    return mod.mount ? mod : mod.default?.mount ? mod.default : mod;
  } catch (err) {
    console.warn(`[Shell] Failed to load remote module ${key}:`, err);
    return null;
  }
}

let currentMounted: { unmount?: () => void } | null = null;

async function renderRoute() {
  const main = document.getElementById("main-content")!;

  if (currentMounted?.unmount) {
    try { currentMounted.unmount(); } catch {}
  }
  currentMounted = null;
  main.innerHTML = "";

  const path = currentPath;

  if (path === "/") {
    renderHome(main);
    return;
  }

  if (path === "/login") {
    const mod = await loadRemote("authService/LoginForm");
    if (mod?.mount) {
      mod.mount(main);
      currentMounted = mod;
    }
    return;
  }

  if (path === "/products") {
    const mod = await loadRemote("productService/ProductCatalog");
    if (mod?.mount) {
      mod.mount(main);
      currentMounted = mod;
    }
    return;
  }

  if (path.startsWith("/product/")) {
    const productId = parseInt(path.split("/")[2], 10);
    const mod = await loadRemote("productService/ProductDetail");
    if (mod?.mount) {
      mod.mount(main, productId);
      currentMounted = mod;
    }
    return;
  }

  if (path === "/cart") {
    const mod = await loadRemote("cartService/CartPage");
    if (mod?.mount) {
      mod.mount(main);
      currentMounted = mod;
    }
    return;
  }

  if (path === "/checkout") {
    if (!getUser()) {
      navigateTo("/login");
      return;
    }
    const mod = await loadRemote("cartService/CheckoutPage");
    if (mod?.mount) {
      mod.mount(main);
      currentMounted = mod;
    }
    return;
  }

  main.innerHTML = `<div class="text-center py-16"><h2 class="text-2xl font-bold text-gray-400">Page not found</h2></div>`;
}

function renderHome(container: HTMLElement) {
  container.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-[#1a1a2e] mb-2">Welcome to MicroShop</h1>
      <p class="text-gray-500 mb-8">Angular MFE with webpack Module Federation</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="text-3xl mb-3">🔑</div>
          <h3 class="font-bold text-lg text-[#1a1a2e] mb-2">Auth Service</h3>
          <p class="text-gray-500 text-sm mb-3">Login form and user menu. Exposed via Module Federation.</p>
          <span class="text-xs bg-gray-100 px-2 py-1 rounded">Port 6001</span>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="text-3xl mb-3">📦</div>
          <h3 class="font-bold text-lg text-[#1a1a2e] mb-2">Product Service</h3>
          <p class="text-gray-500 text-sm mb-3">Product catalog with search and filters.</p>
          <span class="text-xs bg-gray-100 px-2 py-1 rounded">Port 6002</span>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="text-3xl mb-3">🛒</div>
          <h3 class="font-bold text-lg text-[#1a1a2e] mb-2">Cart Service</h3>
          <p class="text-gray-500 text-sm mb-3">Shopping cart with quantity controls.</p>
          <span class="text-xs bg-gray-100 px-2 py-1 rounded">Port 6003</span>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div class="text-3xl mb-3">🏠</div>
          <h3 class="font-bold text-lg text-[#1a1a2e] mb-2">Shell</h3>
          <p class="text-gray-500 text-sm mb-3">Orchestrator. Loads remotes via webpack Module Federation.</p>
          <span class="text-xs bg-gray-100 px-2 py-1 rounded">Port 6010</span>
        </div>
      </div>
    </div>
  `;
}

async function mountHeaderWidgets() {
  const userContainer = document.getElementById("widget-user-menu");
  if (userContainer) {
    const mod = await loadRemote("authService/UserMenu");
    if (mod?.mount) mod.mount(userContainer);
  }

  const cartContainer = document.getElementById("widget-mini-cart");
  if (cartContainer) {
    const mod = await loadRemote("cartService/MiniCart");
    if (mod?.mount) mod.mount(cartContainer);
  }
}

function getCartItems(): CartItem[] {
  return (window as unknown as MfeWindow)[CART_KEY] ?? [];
}
function setCartItems(items: CartItem[]) {
  (window as unknown as MfeWindow)[CART_KEY] = items;
}

EventBus.on("cart:add", ({ product }: { product: Product }) => {
  const items = getCartItems();
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ product, quantity: 1 });
  }
  setCartItems(items);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  EventBus.emit("cart:count-changed", { count });
});

EventBus.on("navigate", ({ path }) => navigateTo(path));

renderShell();
mountHeaderWidgets();
renderRoute();
