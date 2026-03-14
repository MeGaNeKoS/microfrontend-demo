import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    // Clear the auth cookie
    res.setHeader(
      "Set-Cookie",
      "mfe_user=; Path=/; Max-Age=0; SameSite=Lax"
    );
    return res.status(200).json({ success: true });
  }
  return res.status(405).json({ error: "Method not allowed" });
}
