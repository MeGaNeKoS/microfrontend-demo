import type { User } from "./types";

const AUTH_KEY = "__mfe_auth_user__" as const;

interface MfeWindow { [AUTH_KEY]?: User | null }

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  return (window as unknown as MfeWindow)[AUTH_KEY] ?? null;
}

export function setUser(user: User | null): void {
  if (typeof window === "undefined") return;
  (window as unknown as MfeWindow)[AUTH_KEY] = user;
}

export function isAuthenticated(): boolean {
  return getUser() !== null;
}
