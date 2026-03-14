import React from "react";
import dynamic from "next/dynamic";
import { RemoteErrorBoundary } from "./RemoteLoader";

const UserMenu = dynamic(() => import("authService/UserMenu"), {
  ssr: false,
  loading: () => (
    <div className="w-20 h-8 bg-gray-100 rounded animate-pulse" />
  ),
});

const MiniCart = dynamic(() => import("cartService/MiniCart"), {
  ssr: false,
  loading: () => (
    <div className="w-8 h-8 bg-gray-100 rounded animate-pulse" />
  ),
});

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-6 shrink-0 relative z-10">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">MicroShop</h1>
      </div>
      <div className="flex items-center gap-4">
        <RemoteErrorBoundary
          errorFallback={<span className="text-sm text-gray-400">Cart unavailable</span>}
        >
          <MiniCart />
        </RemoteErrorBoundary>
        <RemoteErrorBoundary
          errorFallback={<span className="text-sm text-gray-400">Auth unavailable</span>}
        >
          <UserMenu />
        </RemoteErrorBoundary>
      </div>
    </header>
  );
}
