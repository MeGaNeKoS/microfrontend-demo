export interface ParsedRoute {
  base: string;    // e.g. "/product"
  param?: string;  // e.g. "3" from "/product/3"
  full: string;    // e.g. "/product/3"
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
