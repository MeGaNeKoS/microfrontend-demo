import type { MFEModule } from "./types";

declare global {
  interface Window {
    __MFE_REGISTRY__: Record<string, MFEModule>;
  }
}

if (!window.__MFE_REGISTRY__) {
  window.__MFE_REGISTRY__ = {};
}

export function registerMFE(key: string, module: MFEModule): void {
  window.__MFE_REGISTRY__[key] = module;
  // Dispatch event so the shell knows a new module registered
  window.dispatchEvent(new CustomEvent("mfe:registered", { detail: { key } }));
  console.log(`[MFE Registry] Registered: ${key}`);
}

export function getMFE(key: string): MFEModule | undefined {
  return window.__MFE_REGISTRY__[key];
}

export function getAllMFEKeys(): string[] {
  return Object.keys(window.__MFE_REGISTRY__);
}
