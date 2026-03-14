export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;       // emoji
  description: string;
  category: string;
  rating: number;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ManifestRoute {
  path: string;           // route path e.g. "products"
  label: string;          // nav text
  icon: string;           // emoji icon
  exposedModule: string;  // federation module e.g. "./ProductCatalog"
}

export interface ManifestHeaderWidget {
  name: string;           // unique id e.g. "mini-cart"
  exposedModule: string;  // federation module e.g. "./MiniCart"
}

export interface RemoteManifest {
  name: string;
  routes: ManifestRoute[];
  headerWidgets: ManifestHeaderWidget[];
}
