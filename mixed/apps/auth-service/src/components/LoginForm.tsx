import React, { useState } from "react";
import { EventBus } from "shared";

export function LoginForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    const user = { id: crypto.randomUUID(), name: name.trim(), email: email.trim() };
    EventBus.emit("auth:login", { user });
    EventBus.emit("navigate", { path: "/products" });
  }

  function loginAsDemo(demoName: string, demoEmail: string) {
    const user = { id: crypto.randomUUID(), name: demoName, email: demoEmail };
    EventBus.emit("auth:login", { user });
    EventBus.emit("navigate", { path: "/products" });
  }

  const demoUsers = [
    { name: "Alice", email: "alice@example.com" },
    { name: "Bob", email: "bob@example.com" },
    { name: "Charlie", email: "charlie@example.com" },
  ];

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-[#1a1a2e] mb-2 text-center">Sign In</h2>
        <p className="text-gray-500 text-center mb-6">Welcome to MicroShop</p>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none text-sm"
              placeholder="Enter your username"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#e94560] focus:border-transparent outline-none text-sm"
              placeholder="Enter your email"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#e94560] text-white py-2.5 rounded-lg font-semibold hover:bg-[#d63851] transition-colors cursor-pointer"
          >
            Log In
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or sign in as demo user</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="flex gap-3">
          {demoUsers.map(u => (
            <button
              key={u.name}
              type="button"
              onClick={() => loginAsDemo(u.name, u.email)}
              className="flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-[#e94560] hover:bg-red-50 transition-colors cursor-pointer bg-white"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: u.name === "Alice" ? "#e94560" : u.name === "Bob" ? "#3b82f6" : "#10b981" }}
              >
                {u.name[0]}
              </div>
              <span className="text-sm font-medium text-gray-700">{u.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
