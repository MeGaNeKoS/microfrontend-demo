import type { RemoteManifest, MFEModule } from "shared";
import { getMFE } from "shared";

interface RemoteConfig {
  name: string;
  url: string;
}

const PORTS = {
  auth: 7001,
  product: 7002,
  cart: 7003,
} as const;

const REMOTES: RemoteConfig[] = [
  { name: "auth-service", url: `http://127.0.0.1:${PORTS.auth}` },
  { name: "product-service", url: `http://127.0.0.1:${PORTS.product}` },
  { name: "cart-service", url: `http://127.0.0.1:${PORTS.cart}` },
];

interface DiscoveredRemote {
  manifest: RemoteManifest;
  loaded: boolean;
}

const discovered: DiscoveredRemote[] = [];
const registrationCallbacks: Array<(remote: DiscoveredRemote) => void> = [];

export function onRemoteReady(callback: (remote: DiscoveredRemote) => void): void {
  registrationCallbacks.push(callback);
}

export function getRoutes(): Array<{ path: string; icon: string; label: string; mountKey: string }> {
  const routes: Array<{ path: string; icon: string; label: string; mountKey: string }> = [];
  for (const remote of discovered) {
    for (const route of remote.manifest.routes) {
      routes.push({
        path: route.path,
        icon: route.icon,
        label: route.label,
        mountKey: route.mountKey,
      });
    }
  }
  return routes;
}

async function fetchManifest(remote: RemoteConfig): Promise<RemoteManifest | null> {
  try {
    const res = await fetch(`${remote.url}/manifest.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`[Shell] Failed to fetch manifest from ${remote.name} (${remote.url}):`, err);
    return null;
  }
}

function injectScript(url: string, isModule: boolean): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    if (isModule) {
      script.type = "module";
    }
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load script: ${url}`));
    document.head.appendChild(script);
  });
}

function injectCSS(url: string): void {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = url;
  document.head.appendChild(link);
}

async function loadRemote(remote: RemoteConfig): Promise<void> {
  const manifest = await fetchManifest(remote);
  if (!manifest) return;

  try {
    // Always load the pre-built IIFE bundle + CSS from the remote service.
    // Services run in preview mode (serving dist/), so source files aren't available.
    injectCSS(`${remote.url}/mfe-entry.css`);
    await injectScript(`${remote.url}/mfe-entry.iife.js`, false);
  } catch (err) {
    console.warn(`[Shell] Failed to load script for ${remote.name}:`, err);
    return;
  }

  // Wait a tick for the script to execute and register modules
  await new Promise(resolve => setTimeout(resolve, 100));

  const disc: DiscoveredRemote = { manifest, loaded: true };
  discovered.push(disc);

  for (const cb of registrationCallbacks) {
    cb(disc);
  }

  console.log(`[Shell] Remote loaded: ${remote.name}`);
}

export function discoverRemotes(): void {
  for (const remote of REMOTES) {
    loadRemote(remote);
  }
}

export function getMFEModule(mountKey: string): MFEModule | undefined {
  return getMFE(mountKey);
}
