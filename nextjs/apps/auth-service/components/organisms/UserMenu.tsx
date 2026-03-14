import React, { useState, useEffect, useRef } from "react";
import { EventBus, getUser, setUser } from "@microshop/shared";
import type { User } from "@microshop/shared";
import Avatar from "../atoms/Avatar";
import Button from "../atoms/Button";

export default function UserMenu() {
  const [user, setLocalUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalUser(getUser());

    const offLogin = EventBus.on("auth:login", ({ user: u }) => {
      setLocalUser(u);
    });
    const offLogout = EventBus.on("auth:logout", () => {
      setLocalUser(null);
    });

    return () => {
      offLogin();
      offLogout();
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setUser(null);
    setLocalUser(null);
    setOpen(false);
    EventBus.emit("auth:logout", {});
    // Clear cookie
    fetch("/api/logout", { method: "POST", credentials: "include" }).catch(
      () => {}
    );
    EventBus.emit("navigate", { path: "/" });
  };

  if (!user) {
    return (
      <Button
        variant="ghost"
        onClick={() => EventBus.emit("navigate", { path: "/login" })}
      >
        Sign In
      </Button>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 cursor-pointer bg-transparent border-none"
      >
        <Avatar name={user.name} size="sm" />
        <span className="text-sm font-medium text-gray-700 hidden sm:inline">
          {user.name}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
          <div className="px-2 py-1">
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded cursor-pointer bg-transparent border-none"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
