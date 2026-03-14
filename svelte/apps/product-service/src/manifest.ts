import type { RemoteManifest } from 'shared';

const manifest: RemoteManifest = {
  routes: [
    {
      path: '/products',
      label: 'Products',
      icon: '\uD83D\uDCE6',
      exposedModule: './ProductCatalog',
    },
  ],
  headerWidgets: [],
};

export default manifest;
