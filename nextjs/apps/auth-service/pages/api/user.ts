import type { NextApiRequest, NextApiResponse } from "next";
import { DEMO_USERS } from "../../data/users";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") return res.status(200).end();

  // Return list of demo users (without passwords)
  const users = DEMO_USERS.map(({ password: _, ...u }) => u);
  return res.status(200).json(users);
}
