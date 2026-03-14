import type { User } from "@microshop/shared";

export const DEMO_USERS: (User & { password: string })[] = [
  { id: "1", name: "Alice", email: "alice@example.com", password: "password" },
  { id: "2", name: "Bob", email: "bob@example.com", password: "password" },
  { id: "3", name: "Charlie", email: "charlie@example.com", password: "password" },
];

export function validateUser(email: string, password: string): User | null {
  const found = DEMO_USERS.find(
    (u) => u.email === email && u.password === password
  );
  if (!found) return null;
  const { password: _, ...user } = found;
  return user;
}

export function findUserByEmail(email: string): User | null {
  const found = DEMO_USERS.find((u) => u.email === email);
  if (!found) return null;
  const { password: _, ...user } = found;
  return user;
}
