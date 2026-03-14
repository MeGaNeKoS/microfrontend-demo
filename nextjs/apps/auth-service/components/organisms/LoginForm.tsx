import React, { useState, useCallback } from "react";
import { EventBus, setUser } from "@microshop/shared";
import type { User } from "@microshop/shared";
import FormInput from "../atoms/FormInput";
import Button from "../atoms/Button";
import DemoUserPicker from "../molecules/DemoUserPicker";

const DEMO_USERS = [
  { id: "1", name: "Alice", email: "alice@example.com" },
  { id: "2", name: "Bob", email: "bob@example.com" },
  { id: "3", name: "Charlie", email: "charlie@example.com" },
];

interface LoginFormProps {
  onLogin?: (user: User) => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = useCallback(
    async (loginEmail: string, loginName: string) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("http://127.0.0.1:3001/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: loginEmail, password: "password" }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Login failed");
          return;
        }
        const user: User = data.user;
        setUser(user);
        EventBus.emit("auth:login", { user });
        if (onLogin) {
          onLogin(user);
        } else {
          EventBus.emit("navigate", { path: "/products" });
        }
      } catch {
        // Fallback: create user client-side if auth service is down
        const user: User = {
          id: String(Date.now()),
          name: loginName,
          email: loginEmail,
        };
        setUser(user);
        EventBus.emit("auth:login", { user });
        if (onLogin) {
          onLogin(user);
        } else {
          EventBus.emit("navigate", { path: "/products" });
        }
      } finally {
        setLoading(false);
      }
    },
    [onLogin]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) return;
    handleLogin(email.trim(), username.trim());
  };

  const handleDemoSelect = (user: { name: string; email: string }) => {
    setUsername(user.name);
    setEmail(user.email);
    handleLogin(user.email, user.name);
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white rounded-xl shadow-lg py-9 px-8 w-[360px] max-w-full">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
          Sign In
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <FormInput
            label="Username"
            name="username"
            placeholder="Enter your username"
            required
            value={username}
            onChange={setUsername}
          />
          <FormInput
            label="Email"
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={setEmail}
          />
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? "Signing in..." : "Log In"}
          </Button>
        </form>

        <DemoUserPicker users={DEMO_USERS} onSelect={handleDemoSelect} />
      </div>
    </div>
  );
}
