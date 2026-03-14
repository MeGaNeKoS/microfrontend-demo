import type { RemoteManifest } from 'shared';

const manifest: RemoteManifest = {
  routes: [],
  headerWidgets: [
    {
      name: 'user-menu',
      exposedModule: './UserMenu',
    },
  ],
};

export default manifest;
