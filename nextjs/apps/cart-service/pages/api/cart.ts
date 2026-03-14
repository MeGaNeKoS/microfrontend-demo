import type { NextApiRequest, NextApiResponse } from "next";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "../../data/cart-store";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") return res.status(200).end();

  const userId = (req.query.userId as string) || undefined;

  if (req.method === "GET") {
    return res.status(200).json(getCart(userId));
  }

  if (req.method === "POST") {
    const { product } = req.body;
    if (!product) {
      return res.status(400).json({ error: "Product is required" });
    }
    const items = addToCart(product, userId);
    return res.status(200).json(items);
  }

  if (req.method === "PUT") {
    const { productId, quantity } = req.body;
    if (!productId || quantity === undefined) {
      return res
        .status(400)
        .json({ error: "productId and quantity are required" });
    }
    const items = updateQuantity(productId, quantity, userId);
    return res.status(200).json(items);
  }

  if (req.method === "DELETE") {
    const { productId } = req.body || {};
    if (productId) {
      const items = removeFromCart(productId, userId);
      return res.status(200).json(items);
    }
    const items = clearCart(userId);
    return res.status(200).json(items);
  }

  return res.status(405).json({ error: "Method not allowed" });
}
