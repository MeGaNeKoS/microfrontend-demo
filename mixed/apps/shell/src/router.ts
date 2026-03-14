export interface ParsedRoute {
  base: string;
  param?: string;
  full: string;
}

export function parseRoute(pathname: string): ParsedRoute {
  const full = pathname || "/";
  const parts = full.split("/").filter(Boolean);
  return {
    base: "/" + (parts[0] || ""),
    param: parts[1],
    full,
  };
}
