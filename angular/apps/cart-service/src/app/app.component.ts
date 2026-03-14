import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8 max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold mb-6 text-[#1a1a2e]">Cart Service (Standalone)</h1>
      <div id="mini-cart-container" class="mb-8"></div>
      <div id="cart-page-container"></div>
    </div>
  `,
})
export class AppComponent {
  ngAfterViewInit() {
    import("../remotes/mini-cart.entry").then((mod) => {
      const el = document.getElementById("mini-cart-container");
      if (el) mod.mount(el);
    });
    import("../remotes/cart-page.entry").then((mod) => {
      const el = document.getElementById("cart-page-container");
      if (el) mod.mount(el);
    });
  }
}
