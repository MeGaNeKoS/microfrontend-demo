import React from "react";
import type { GetServerSideProps } from "next";
import dynamic from "next/dynamic";
import type { User } from "@microshop/shared";
import RemoteLoader from "../components/RemoteLoader";

const CheckoutPage = dynamic(() => import("cartService/CheckoutPage"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <div className="text-gray-400">Loading checkout...</div>
    </div>
  ),
});

interface Props {
  user: User | null;
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  let user: User | null = null;
  try {
    const cookie = ctx.req.cookies["mfe_user"];
    if (cookie) {
      user = JSON.parse(decodeURIComponent(cookie));
    }
  } catch {}

  // Redirect to login if not authenticated
  if (!user) {
    return { redirect: { destination: "/login", permanent: false } };
  }

  return { props: { user } };
};

export default function CheckoutPageShell({ user }: Props) {
  return (
    <RemoteLoader
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-400">Loading checkout...</div>
        </div>
      }
    >
      <CheckoutPage />
    </RemoteLoader>
  );
}
