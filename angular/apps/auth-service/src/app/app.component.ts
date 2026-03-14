import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-8 max-w-xl mx-auto">
      <h1 class="text-2xl font-bold mb-6 text-[#1a1a2e]">Auth Service (Standalone)</h1>
      <div id="login-form-container" class="mb-8"></div>
      <div id="user-menu-container"></div>
    </div>
  `,
})
export class AppComponent {
  ngAfterViewInit() {
    import("../remotes/login-form.entry").then((mod) => {
      const el = document.getElementById("login-form-container");
      if (el) mod.mount(el);
    });
    import("../remotes/user-menu.entry").then((mod) => {
      const el = document.getElementById("user-menu-container");
      if (el) mod.mount(el);
    });
  }
}
