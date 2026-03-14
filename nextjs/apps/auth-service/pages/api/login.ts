import type { NextApiRequest, NextApiResponse } from "next";
import { validateUser, findUserByEmail } from "../../data/users";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method === "GET") {
    return res.status(200).json(null);
  }

  if (req.method === "POST") {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    // For demo users, password is optional (quick select)
    const user = password
      ? validateUser(email, password)
      : findUserByEmail(email);

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    return res.status(200).json({ user });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
