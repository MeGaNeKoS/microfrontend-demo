import "./styles.css";
import { discoverRemotes, onRemoteRegistered, getRoutes } from "./registry";
import { parseRoute } from "./router";
import { renderShell, addNavItem, updateActiveNav, navigateTo } from "./layout";
import { injectGlobalStyles } from "./styles";
import { EventBus, setUser, isAuthenticated } from "shared";

let currentUnmount: (() => void) | null = null;

function bootstrap(): void {
  injectGlobalStyles();

  const { main, headerRight } = renderShell();

  handleRoute(main);
  window.addEventListener("popstate", () => handleRoute(main));

  EventBus.on("auth:login", ({ user }: { user: { name: string } }) => {
    setUser(user);
    console.log(`[Shell] User logged in: ${user.name}`);
  });
  EventBus.on("auth:logout", () => {
    setUser(null);
    console.log("[Shell] User logged out");
  });
  EventBus.on("navigate", ({ path }: { path: string }) => {
    navigateTo(path);
  });

  onRemoteRegistered((remote) => {
    for (const route of remote.manifest.routes) {
      if (route.hidden) continue;
      addNavItem(route.path, route.icon, route.label);
    }
    for (const widget of remote.manifest.headerWidgets) {
      mountHeaderWidget(headerRight, widget.name, remote.prefix, widget.exposedModule);
    }
    const { base } = parseRoute(window.location.pathname);
    updateActiveNav(base);
  });

  discoverRemotes();

  console.log("[Shell] Shell rendered — discovering remotes in background...");
}

async function mountHeaderWidget(container: HTMLElement, name: string, prefix: string, exposedModule: string): Promise<void> {
  const slot = document.createElement("div");
  slot.id = `header-widget-${name}`;
  container.appendChild(slot);

  try {
    const mod = await loadModule(prefix, exposedModule);
    if (mod && mod.mount) {
      mod.mount(slot);
      console.log(`[Shell] Header widget mounted: ${name}`);
    }
  } catch (err) {
    console.warn(`[Shell] Failed to mount header widget ${name}:`, err);
  }
}

async function loadModule(prefix: string, exposedModule: string): Promise<any> {
  const key = `${prefix}/${exposedModule.replace("./", "")}`;

  const moduleMap: Record<string, () => Promise<any>> = {
    "authService/LoginForm": () => import("authService/LoginForm"),
    "authService/UserMenu": () => import("authService/UserMenu"),
    "productService/ProductCatalog": () => import("productService/ProductCatalog"),
    "productService/ProductDetail": () => import("productService/ProductDetail"),
    "cartService/CartPage": () => import("cartService/CartPage"),
    "cartService/CheckoutPage": () => import("cartService/CheckoutPage"),
    "cartService/MiniCart": () => import("cartService/MiniCart"),
  };

  const loader = moduleMap[key];
  if (!loader) {
    console.error(`[Shell] Unknown module: ${key}`);
    return null;
  }
  const mod = await loader();
  if (mod.mount) return mod;
  if (mod.default?.mount) return mod.default;
  if (mod.default) return mod.default;
  return mod;
}

async function handleRoute(main: HTMLElement): Promise<void> {
  const { base, param } = parseRoute(window.location.pathname);

  if (currentUnmount) {
    currentUnmount();
    currentUnmount = null;
  }
  main.replaceChildren();
  updateActiveNav(base);

  const loading = document.createElement("div");
  loading.className = "text-center py-12 text-gray-400";
  loading.textContent = "Loading...";
  main.appendChild(loading);

  if (base === "/" || base === "") {
    main.replaceChildren();
    renderHomePage(main);
    return;
  }

  if (base === "/login") {
    try {
      const mod = await loadModule("authService", "./LoginForm");
      main.replaceChildren();
      mod.mount(main);
      currentUnmount = () => mod.unmount?.();
    } catch (err) {
      showError(main, "Login", "auth-service", 5001);
    }
    return;
  }

  if (base === "/checkout") {
    if (!isAuthenticated()) {
      EventBus.emit("navigate", { path: "/login" });
      return;
    }
    try {
      const mod = await loadModule("cartService", "./CheckoutPage");
      main.replaceChildren();
      mod.mount(main);
      currentUnmount = () => mod.unmount?.();
    } catch (err) {
      showError(main, "Checkout", "cart-service", 5003);
    }
    return;
  }

  if (base === "/product" && param) {
    try {
      const mod = await loadModule("productService", "./ProductDetail");
      main.replaceChildren();
      mod.mount(main, parseInt(param, 10));
      currentUnmount = () => mod.unmount?.();
    } catch (err) {
      showError(main, "Product Detail", "product-service", 5002);
    }
    return;
  }

  const routes = getRoutes();
  const route = routes.find(r => r.path === base);

  if (route) {
    try {
      const mod = await loadModule(route.prefix, route.exposedModule);
      main.replaceChildren();
      mod.mount(main);
      currentUnmount = () => mod.unmount?.();
    } catch (err) {
      showError(main, route.label, route.prefix, 0);
    }
  } else {
    main.replaceChildren();
    const msg = document.createElement("p");
    msg.textContent = "Page not found";
    main.appendChild(msg);
  }
}

function renderHomePage(container: HTMLElement): void {
  const wrapper = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.textContent = "Welcome to MicroShop";
  h1.className = "text-[#1a1a2e] mb-2 text-2xl font-bold";

  const subtitle = document.createElement("p");
  subtitle.textContent = "A microfrontend e-commerce platform powered by Module Federation";
  subtitle.className = "text-gray-500 text-lg mb-8";

  const grid = document.createElement("div");
  grid.className = "grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6";

  const cards = [
    { icon: "\u{1F511}", title: "Auth Service", desc: "Handles login/logout. Shares auth state across all microfrontends via EventBus.", port: "5001" },
    { icon: "\u{1F4E6}", title: "Product Service", desc: "Product catalog with search and filtering.", port: "5002" },
    { icon: "\u{1F6D2}", title: "Cart Service", desc: "Shopping cart with MiniCart header widget. Checkout requires authentication.", port: "5003" },
    { icon: "\u{1F3E0}", title: "Shell (This App)", desc: "Discovers remotes, builds navigation dynamically, orchestrates routing.", port: "5000" },
  ];

  for (const card of cards) {
    const div = document.createElement("div");
    div.className = "bg-white rounded-xl p-6 border border-gray-200";

    const iconEl = document.createElement("div");
    iconEl.textContent = card.icon;
    iconEl.className = "text-3xl mb-2";

    const titleEl = document.createElement("h3");
    titleEl.textContent = card.title;
    titleEl.className = "m-0 mb-2 text-[#1a1a2e] font-semibold";

    const descEl = document.createElement("p");
    descEl.textContent = card.desc;
    descEl.className = "text-gray-500 text-sm m-0 mb-2";

    const portEl = document.createElement("span");
    portEl.textContent = `Port ${card.port}`;
    portEl.className = "bg-[#f0f2f5] text-gray-400 py-1 px-2.5 rounded text-xs";

    div.append(iconEl, titleEl, descEl, portEl);
    grid.appendChild(div);
  }

  wrapper.append(h1, subtitle, grid);
  container.appendChild(wrapper);
}

function showError(container: HTMLElement, label: string, service: string, port: number): void {
  container.replaceChildren();
  const div = document.createElement("div");
  div.className = "bg-red-50 border border-[#e94560] text-red-700 p-4 rounded-lg";

  const strong = document.createElement("strong");
  strong.textContent = `${label} unavailable`;

  const br = document.createElement("br");
  const msg = document.createTextNode(`Make sure ${service} is built and running${port ? ` on port ${port}` : ""}.`);

  div.append(strong, br, msg);
  container.appendChild(div);
}

bootstrap();
