import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  AfterViewInit,
} from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-remote-loader",
  standalone: true,
  template: `
    <div #container>
      <div class="text-center py-12 text-gray-400" *ngIf="loading">Loading...</div>
      <div
        *ngIf="error"
        class="bg-red-50 border border-[#e94560] text-red-700 p-4 rounded-lg"
      >
        <strong>{{ errorLabel }} unavailable</strong><br />
        Make sure the remote service is built and running.
      </div>
    </div>
  `,
  imports: [],
})
export class RemoteLoaderComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild("container", { static: true }) containerRef!: ElementRef<HTMLElement>;

  loading = true;
  error = false;
  errorLabel = "";

  private unmountFn: (() => void) | null = null;
  private remote = "";
  private module = "";
  private paramId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const data = this.route.snapshot.data;
    this.remote = data["remote"] || "";
    this.module = data["module"] || "";
    this.paramId = this.route.snapshot.paramMap.get("id");
  }

  async ngAfterViewInit(): Promise<void> {
    await this.loadAndMount();
  }

  ngOnDestroy(): void {
    if (this.unmountFn) {
      this.unmountFn();
      this.unmountFn = null;
    }
  }

  private async loadAndMount(): Promise<void> {
    try {
      const mod = await this.loadRemoteModule(this.remote, this.module);
      if (!mod?.mount) {
        throw new Error(`No mount function found for ${this.remote}/${this.module}`);
      }

      this.loading = false;
      const container = this.containerRef.nativeElement;
      container.innerHTML = "";

      if (this.paramId) {
        mod.mount(container, parseInt(this.paramId, 10));
      } else {
        mod.mount(container);
      }

      this.unmountFn = () => mod.unmount?.();
    } catch (err) {
      console.warn(`[Shell] Failed to load ${this.remote}/${this.module}:`, err);
      this.loading = false;
      this.error = true;
      this.errorLabel = this.module;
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
