import type { RemoteManifest, ManifestRoute, ManifestHeaderWidget } from "shared";

interface RegisteredRemote {
  manifest: RemoteManifest;
  prefix: string;
}

const remotes: RegisteredRemote[] = [];

type OnRegisterCallback = (remote: RegisteredRemote) => void;
const listeners: OnRegisterCallback[] = [];

export function onRemoteRegistered(cb: OnRegisterCallback): void {
  listeners.push(cb);
  for (const r of remotes) cb(r);
}

/**
 * Discover remotes progressively — each remote registers as soon as
 * its manifest loads, without waiting for the others. A slow or down
 * service never blocks the rest of the app.
 */
export function discoverRemotes(): void {
  const configs = [
    { prefix: "authService", load: () => import("authService/manifest") },
    { prefix: "productService", load: () => import("productService/manifest") },
    { prefix: "cartService", load: () => import("cartService/manifest") },
  ];

  for (const c of configs) {
    c.load()
      .then((mod) => {
        const manifest = mod.manifest ?? mod.default?.manifest ?? mod.default;
        if (!manifest || !manifest.name) {
          console.warn(`[Shell] Invalid manifest from ${c.prefix}`);
          return;
        }
        const remote = { manifest, prefix: c.prefix };
        remotes.push(remote);
        console.log(`[Shell] Registered: ${manifest.name}`);
        for (const cb of listeners) cb(remote);
      })
      .catch((err) => {
        console.warn(`[Shell] Failed to register ${c.prefix}:`, err);
      });
  }
}

export function getRoutes(): Array<ManifestRoute & { prefix: string }> {
  return remotes.flatMap(r =>
    r.manifest.routes.map(route => ({ ...route, prefix: r.prefix }))
  );
}

export function getHeaderWidgets(): Array<ManifestHeaderWidget & { prefix: string }> {
  return remotes.flatMap(r =>
    r.manifest.headerWidgets.map(w => ({ ...w, prefix: r.prefix }))
  );
}
