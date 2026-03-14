import { Routes } from "@angular/router";
import { HomeComponent } from "./home.component";
import { RemoteLoaderComponent } from "./remote-loader.component";

export const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "login", component: RemoteLoaderComponent, data: { remote: "authService", module: "LoginForm" } },
  { path: "products", component: RemoteLoaderComponent, data: { remote: "productService", module: "ProductCatalog" } },
  { path: "product/:id", component: RemoteLoaderComponent, data: { remote: "productService", module: "ProductDetail" } },
  { path: "cart", component: RemoteLoaderComponent, data: { remote: "cartService", module: "CartPage" } },
  { path: "checkout", component: RemoteLoaderComponent, data: { remote: "cartService", module: "CheckoutPage" } },
  { path: "**", redirectTo: "" },
];
