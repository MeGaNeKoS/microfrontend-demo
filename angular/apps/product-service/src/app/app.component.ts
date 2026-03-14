import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8 max-w-6xl mx-auto">
      <h1 class="text-2xl font-bold mb-6 text-[#1a1a2e]">Product Service (Standalone)</h1>
      <div id="product-catalog-container"></div>
    </div>
  `,
})
export class AppComponent {
  ngAfterViewInit() {
    import("../remotes/product-catalog.entry").then((mod) => {
      const el = document.getElementById("product-catalog-container");
      if (el) mod.mount(el);
    });
  }
}
