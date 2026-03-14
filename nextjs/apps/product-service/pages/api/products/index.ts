import type { NextApiRequest, NextApiResponse } from "next";
import { products } from "../../../data/products";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { category } = req.query;
  let result = products;
  if (category && typeof category === "string") {
    result = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }
  res.status(200).json(result);
}
