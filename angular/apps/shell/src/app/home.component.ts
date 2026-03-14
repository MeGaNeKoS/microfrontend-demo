import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h1 class="text-[#1a1a2e] mb-2 text-2xl font-bold">Welcome to MicroShop</h1>
      <p class="text-gray-500 text-lg mb-8">
        A microfrontend e-commerce platform powered by Module Federation (Angular)
      </p>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        <div
          *ngFor="let card of cards"
          class="bg-white rounded-xl p-6 border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
          (click)="navigateTo(card.link)"
        >
          <div class="text-3xl mb-2">{{ card.icon }}</div>
          <h3 class="m-0 mb-2 text-[#1a1a2e] font-semibold">{{ card.title }}</h3>
          <p class="text-gray-500 text-sm m-0 mb-2">{{ card.desc }}</p>
          <span class="bg-[#f0f2f5] text-gray-400 py-1 px-2.5 rounded text-xs">Port {{ card.port }}</span>
        </div>
      </div>
    </div>
  `,
})
export class HomeComponent {
  cards = [
    {
      icon: "\u{1F511}",
      title: "Auth Service",
      desc: "Handles login/logout. Shares auth state across all microfrontends via EventBus.",
      port: "6001",
      link: "/login",
    },
    {
      icon: "\u{1F4E6}",
      title: "Product Service",
      desc: "Product catalog with search and filtering. Auth-gated wishlist feature.",
      port: "6002",
      link: "/products",
    },
    {
      icon: "\u{1F6D2}",
      title: "Cart Service",
      desc: "Shopping cart with MiniCart header widget. Checkout requires authentication.",
      port: "6003",
      link: "/cart",
    },
    {
      icon: "\u{1F3E0}",
      title: "Shell (This App)",
      desc: "Discovers remotes, builds navigation dynamically, orchestrates routing.",
      port: "6000",
      link: "/",
    },
  ];

  constructor(private router: Router) {}

  navigateTo(path: string): void {
    this.router.navigateByUrl(path);
  }
}
