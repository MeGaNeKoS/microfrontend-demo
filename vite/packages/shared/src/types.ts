export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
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
  path: string;
  label: string;
  icon: string;
  exposedModule: string;
  hidden?: boolean;
}

export interface ManifestHeaderWidget {
  name: string;
  exposedModule: string;
}

export interface RemoteManifest {
  name: string;
  routes: ManifestRoute[];
  headerWidgets: ManifestHeaderWidget[];
}
