import type { NextApiRequest, NextApiResponse } from "next";
import { getCartCount } from "../../data/cart-store";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") return res.status(200).end();

  const userId = (req.query.userId as string) || undefined;
  res.status(200).json({ count: getCartCount(userId) });
}
