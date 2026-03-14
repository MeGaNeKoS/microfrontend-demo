import React from "react";
import type { GetServerSideProps } from "next";
import dynamic from "next/dynamic";
import type { User } from "@microshop/shared";
import RemoteLoader from "../../components/RemoteLoader";

const ProductCatalog = dynamic(
  () => import("productService/ProductCatalog"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400">Loading products...</div>
      </div>
    ),
  }
);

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
  return { props: { user } };
};

export default function ProductsPage({ user }: Props) {
  return (
    <RemoteLoader
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-400">Loading products...</div>
        </div>
      }
    >
      <ProductCatalog />
    </RemoteLoader>
  );
}
