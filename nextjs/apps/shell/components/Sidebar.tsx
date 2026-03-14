import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const NAV_ITEMS = [
  { path: "/", label: "Home", icon: "\uD83C\uDFE0" },
  { path: "/products", label: "Products", icon: "\uD83D\uDCE6" },
  { path: "/cart", label: "Cart", icon: "\uD83D\uDED2" },
];

export default function Sidebar() {
  const router = useRouter();

  return (
    <aside className="w-60 bg-[#1a1a2e] text-white min-h-screen flex flex-col shrink-0">
      <div className="p-5 border-b border-white/10">
        <Link
          href="/"
          className="text-xl font-bold text-white no-underline flex items-center gap-2"
        >
          <span className="text-2xl">{"\uD83D\uDED2"}</span>
          <span>MicroShop</span>
        </Link>
        <p className="text-xs text-gray-400 mt-1">Next.js Microfrontend</p>
      </div>

      <nav className="flex-1 py-4">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.path === "/"
              ? router.pathname === "/"
              : router.pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-5 py-3 text-sm no-underline transition-colors ${
                isActive
                  ? "bg-white/10 text-white border-r-3 border-[#e94560]"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-5 border-t border-white/10">
        <p className="text-xs text-gray-500">
          Services: Shell + 3 remotes
        </p>
      </div>
    </aside>
  );
}
