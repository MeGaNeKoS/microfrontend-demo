import "./styles.css";
import { discoverRemotes, onRemoteReady, getRoutes, getMFEModule } from "./registry";
import { parseRoute } from "./router";
import { renderShell, addNavItem, updateActiveNav, navigateTo } from "./layout";
import { EventBus, setUser } from "shared";

let currentUnmount: (() => void) | null = null;

function bootstrap(): void {
  const { main, headerRight } = renderShell();

  handleRoute(main);
  window.addEventListener("popstate", () => handleRoute(main));

  EventBus.on("auth:login", ({ user }) => {
    setUser(user);
    console.log(`[Shell] User logged in: ${user.name}`);
  });
  EventBus.on("auth:logout", () => {
    setUser(null);
    console.log("[Shell] User logged out");
  });
  EventBus.on("navigate", ({ path }) => {
    navigateTo(path);
  });

  onRemoteReady((remote) => {
    for (const route of remote.manifest.routes) {
      if (route.hidden) continue;
      addNavItem(route.path, route.icon, route.label);
    }
    for (const widget of remote.manifest.headerWidgets) {
      mountHeaderWidget(headerRight, widget.name, widget.mountKey);
    }
    const { base } = parseRoute(window.location.pathname);
    updateActiveNav(base);
    handleRoute(main);
  });

  discoverRemotes();

  console.log("[Shell] Shell rendered — discovering remotes in background...");
}

function mountHeaderWidget(container: HTMLElement, name: string, mountKey: string): void {
  const slot = document.createElement("div");
  slot.id = `header-widget-${name}`;
  container.appendChild(slot);

  const mod = getMFEModule(mountKey);
  if (mod) {
    mod.mount(slot);
    console.log(`[Shell] Header widget mounted: ${name}`);
  } else {
    console.warn(`[Shell] Header widget not found in registry: ${mountKey}`);
  }
}

function handleRoute(main: HTMLElement): void {
  const { base, param } = parseRoute(window.location.pathname);

  if (currentUnmount) {
    currentUnmount();
    currentUnmount = null;
  }
  main.replaceChildren();
  updateActiveNav(base);

  if (base === "/" || base === "") {
    renderHomePage(main);
    return;
  }

  if (base === "/login") {
    const mod = getMFEModule("auth-service/LoginForm");
    if (mod) {
      mod.mount(main);
      currentUnmount = () => mod.unmount();
    } else {
      showError(main, "Login", "auth-service", 7001);
    }
    return;
  }

  if (base === "/checkout") {
    const mod = getMFEModule("cart-service/CheckoutPage");
    if (mod) {
      mod.mount(main);
      currentUnmount = () => mod.unmount();
    } else {
      showError(main, "Checkout", "cart-service", 7003);
    }
    return;
  }

  const routes = getRoutes();
  const route = routes.find(r => r.path === base);

  if (route) {
    const mod = getMFEModule(route.mountKey);
    if (mod) {
      mod.mount(main, param ? parseInt(param, 10) : undefined);
      currentUnmount = () => mod.unmount();
    } else {
      showError(main, route.label, "service", 0);
    }
  } else {
    const loading = document.createElement("div");
    loading.className = "text-center py-12 text-gray-400";
    loading.textContent = "Loading...";
    main.appendChild(loading);
  }
}

function renderHomePage(container: HTMLElement): void {
  const wrapper = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.textContent = "Welcome to MicroShop";
  h1.className = "text-[#1a1a2e] mb-2 text-2xl font-bold";

  const subtitle = document.createElement("p");
  subtitle.textContent = "A mixed-framework microfrontend e-commerce platform — React, Svelte, and Vue coexisting via mount/unmount lifecycle";
  subtitle.className = "text-gray-500 text-lg mb-8";

  const grid = document.createElement("div");
  grid.className = "grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6";

  const cards = [
    { icon: "\u{1F511}", title: "Auth Service (React 18)", desc: "Login form and user menu built with React 18 + createRoot. Shares auth state via EventBus.", port: "7001", color: "#61dafb" },
    { icon: "\u{1F4E6}", title: "Product Service (Svelte 5)", desc: "Product catalog with search and filtering. Built with Svelte 5 components.", port: "7002", color: "#ff3e00" },
    { icon: "\u{1F6D2}", title: "Cart Service (Vue 3)", desc: "Shopping cart with MiniCart header widget. Built with Vue 3 + createApp.", port: "7003", color: "#42b883" },
    { icon: "\u{1F3E0}", title: "Shell (Vanilla TS)", desc: "Lightweight orchestrator. Discovers remotes, loads IIFE bundles, calls mount/unmount.", port: "7000", color: "#e94560" },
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

    const badgeRow = document.createElement("div");
    badgeRow.className = "flex gap-2";

    const portEl = document.createElement("span");
    portEl.textContent = `Port ${card.port}`;
    portEl.className = "bg-[#f0f2f5] text-gray-400 py-1 px-2.5 rounded text-xs";

    const frameworkDot = document.createElement("span");
    frameworkDot.style.backgroundColor = card.color;
    frameworkDot.className = "inline-block w-2 h-2 rounded-full mt-1.5";

    badgeRow.append(portEl, frameworkDot);

    div.append(iconEl, titleEl, descEl, badgeRow);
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
