import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterModule, RouterOutlet } from "@angular/router";
import { EventBus, setUser } from "shared";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  template: `
    <!-- Header -->
    <header class="fixed top-0 left-0 w-full h-[60px] bg-[#1a1a2e] flex items-center px-6 z-[100] justify-between shadow">
      <a class="text-[#e94560] text-xl font-bold cursor-pointer no-underline" (click)="navigateTo('/')">
        MicroShop
      </a>
      <div class="flex items-center gap-4">
        <div #headerWidgets id="header-widgets" class="flex items-center gap-4">
          <!-- UserMenu and MiniCart mount here -->
          <div id="widget-user-menu"></div>
          <div id="widget-mini-cart"></div>
        </div>
      </div>
    </header>

    <!-- Sidebar -->
    <nav class="fixed left-0 top-[60px] w-[220px] h-[calc(100vh-60px)] bg-white border-r border-gray-200 py-4 overflow-y-auto">
      <button
        *ngFor="let item of navItems"
        (click)="navigateTo(item.path)"
        class="block w-full py-3 px-6 border-none text-left cursor-pointer text-[0.95rem] transition-colors duration-200 border-l-[3px]"
        [ngClass]="isActive(item.path)
          ? 'bg-[#fef2f4] text-[#e94560] border-l-[#e94560] font-semibold'
          : 'bg-transparent text-gray-500 border-l-transparent hover:bg-gray-100'"
      >
        <span class="mr-3">{{ item.icon }}</span>{{ item.label }}
      </button>
    </nav>

    <!-- Main Content -->
    <main class="ml-[220px] mt-[60px] p-8 min-h-[calc(100vh-60px)] bg-[#f0f2f5]">
      <router-outlet></router-outlet>
    </main>
  `,
})
export class AppComponent implements OnInit, OnDestroy {
  navItems = [
    { path: "/", icon: "\u{1F3E0}", label: "Home" },
    { path: "/products", icon: "\u{1F4E6}", label: "Products" },
    { path: "/cart", icon: "\u{1F6D2}", label: "Cart" },
  ];

  private cleanups: (() => void)[] = [];
  private currentPath = "/";

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Listen for auth events
    this.cleanups.push(
      EventBus.on("auth:login", ({ user }) => {
        setUser(user);
        console.log(`[Shell] User logged in: ${user.name}`);
        this.mountHeaderWidgets();
      })
    );

    this.cleanups.push(
      EventBus.on("auth:logout", () => {
        setUser(null);
        console.log("[Shell] User logged out");
        this.mountHeaderWidgets();
      })
    );

    this.cleanups.push(
      EventBus.on("navigate", ({ path }) => {
        this.navigateTo(path);
      })
    );

    // Mount header widgets
    this.mountHeaderWidgets();
    this.mountMiniCart();

    // Track current path for active nav highlighting
    this.router.events.subscribe(() => {
      this.currentPath = window.location.pathname;
    });
  }

  ngOnDestroy(): void {
    for (const cleanup of this.cleanups) cleanup();
  }

  navigateTo(path: string): void {
    this.currentPath = path;
    this.router.navigateByUrl(path);
  }

  isActive(path: string): boolean {
    if (path === "/") return this.currentPath === "/" || this.currentPath === "";
    return this.currentPath.startsWith(path);
  }

  private async mountHeaderWidgets(): Promise<void> {
    try {
      const container = document.getElementById("widget-user-menu");
      if (container) {
        const mod = await this.loadRemoteModule("authService", "UserMenu");
        if (mod?.mount) {
          container.innerHTML = "";
          mod.mount(container);
        }
      }
    } catch (err) {
      console.warn("[Shell] Failed to mount UserMenu:", err);
    }
  }

  private async mountMiniCart(): Promise<void> {
    try {
      const container = document.getElementById("widget-mini-cart");
      if (container) {
        const mod = await this.loadRemoteModule("cartService", "MiniCart");
        if (mod?.mount) {
          container.innerHTML = "";
          mod.mount(container);
        }
      }
    } catch (err) {
      console.warn("[Shell] Failed to mount MiniCart:", err);
    }
  }

  private async loadRemoteModule(remote: string, module: string): Promise<any> {
    const moduleMap: Record<string, () => Promise<any>> = {
      "authService/LoginForm": () => import("authService/LoginForm"),
      "authService/UserMenu": () => import("authService/UserMenu"),
      "productService/ProductCatalog": () => import("productService/ProductCatalog"),
      "productService/ProductDetail": () => import("productService/ProductDetail"),
      "cartService/CartPage": () => import("cartService/CartPage"),
      "cartService/MiniCart": () => import("cartService/MiniCart"),
      "cartService/CheckoutPage": () => import("cartService/CheckoutPage"),
    };

    const key = `${remote}/${module}`;
    const loader = moduleMap[key];
    if (!loader) return null;

    const mod = await loader();
    if (mod.mount) return mod;
    if (mod.default?.mount) return mod.default;
    if (mod.default) return mod.default;
    return mod;
  }
}
