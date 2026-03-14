import React, { useState, useEffect, useRef } from "react";
import { EventBus, getUser, type User } from "shared";

export function UserMenu() {
  const [user, setUserState] = useState<User | null>(getUser());
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const offLogin = EventBus.on("auth:login", ({ user }) => {
      setUserState(user);
    });
    const offLogout = EventBus.on("auth:logout", () => {
      setUserState(null);
      setMenuOpen(false);
    });

    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);

    return () => {
      offLogin();
      offLogout();
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  if (!user) {
    return (
      <button
        onClick={() => EventBus.emit("navigate", { path: "/login" })}
        className="bg-[#e94560] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d63851] transition-colors cursor-pointer border-none"
      >
        Sign In
      </button>
    );
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex items-center gap-2 bg-transparent border-none text-white cursor-pointer px-2 py-1 rounded hover:bg-white/10 transition-colors"
      >
        <span className="w-8 h-8 bg-[#e94560] rounded-full flex items-center justify-center text-white text-sm font-bold">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <span className="text-sm">{user.name}</span>
      </button>

      {menuOpen && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-[180px] z-[200]">
          <div className="px-4 py-2 border-b border-gray-100">
            <div className="text-sm font-semibold text-gray-800">{user.name}</div>
            <div className="text-xs text-gray-400">{user.email}</div>
          </div>
          <button
            onClick={() => {
              EventBus.emit("auth:logout", {});
              setMenuOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 cursor-pointer bg-transparent border-none"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
