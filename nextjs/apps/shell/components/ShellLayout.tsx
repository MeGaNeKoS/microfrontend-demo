import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { EventBus, setUser, getUser } from "@microshop/shared";
import type { CartItem } from "@microshop/shared";
import Layout from "./Layout";

interface ShellLayoutProps {
  children: React.ReactNode;
  pageProps: any;
}

export default function ShellLayout({ children, pageProps }: ShellLayoutProps) {
  const router = useRouter();

  useEffect(() => {
    if (pageProps?.user) {
      setUser(pageProps.user);
    }
  }, [pageProps?.user]);

  useEffect(() => {
    const offNavigate = EventBus.on("navigate", ({ path }) => {
      router.push(path);
    });

    const offLogin = EventBus.on("auth:login", async ({ user }) => {
      document.cookie = `mfe_user=${encodeURIComponent(
        JSON.stringify(user)
      )}; path=/; max-age=86400; SameSite=Lax`;

      try {
        const res = await fetch(
          `http://127.0.0.1:3003/api/merge?userId=${user.id}`,
          { method: "POST", headers: { "Content-Type": "application/json" } }
        );
        const data = await res.json();
        EventBus.emit("cart:count-changed", { count: data.count });
      } catch {
      }
    });

    const offLogout = EventBus.on("auth:logout", async () => {
      document.cookie = "mfe_user=; path=/; max-age=0; SameSite=Lax";

      try {
        const res = await fetch("http://127.0.0.1:3003/api/count");
        const data = await res.json();
        EventBus.emit("cart:count-changed", { count: data.count });
      } catch {
        EventBus.emit("cart:count-changed", { count: 0 });
      }

      router.push("/");
    });

    const offCartAdd = EventBus.on("cart:add", async ({ product }) => {
      try {
        const userId = getUser()?.id;
        const params = userId ? `?userId=${userId}` : "";
        const res = await fetch(
          `http://127.0.0.1:3003/api/cart${params}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ product }),
          }
        );
        const data: CartItem[] = await res.json();
        const count = data.reduce((s, i) => s + i.quantity, 0);
        EventBus.emit("cart:count-changed", { count });
      } catch {
      }
    });

    return () => {
      offNavigate();
      offLogin();
      offLogout();
      offCartAdd();
    };
  }, [router]);

  return <Layout>{children}</Layout>;
}
