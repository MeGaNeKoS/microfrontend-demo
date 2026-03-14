export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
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
  avatar: string;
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
  routes: ManifestRoute[];
  headerWidgets: ManifestHeaderWidget[];
}
