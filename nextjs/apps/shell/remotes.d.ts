declare module "authService/LoginForm" {
  const LoginForm: React.ComponentType<any>;
  export default LoginForm;
}

declare module "authService/UserMenu" {
  const UserMenu: React.ComponentType<any>;
  export default UserMenu;
}

declare module "authService/manifest" {
  import type { RemoteManifest } from "@microshop/shared";
  const manifest: RemoteManifest;
  export default manifest;
}

declare module "productService/ProductCatalog" {
  const ProductCatalog: React.ComponentType<any>;
  export default ProductCatalog;
}

declare module "productService/ProductDetail" {
  const ProductDetail: React.ComponentType<any>;
  export default ProductDetail;
}

declare module "productService/manifest" {
  import type { RemoteManifest } from "@microshop/shared";
  const manifest: RemoteManifest;
  export default manifest;
}

declare module "cartService/CartPage" {
  const CartPage: React.ComponentType<any>;
  export default CartPage;
}

declare module "cartService/CheckoutPage" {
  const CheckoutPage: React.ComponentType<any>;
  export default CheckoutPage;
}

declare module "cartService/MiniCart" {
  const MiniCart: React.ComponentType<any>;
  export default MiniCart;
}

declare module "cartService/manifest" {
  import type { RemoteManifest } from "@microshop/shared";
  const manifest: RemoteManifest;
  export default manifest;
}
