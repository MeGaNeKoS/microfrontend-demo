import React from "react";
import type { GetServerSideProps } from "next";
import dynamic from "next/dynamic";
import type { User } from "@microshop/shared";
import RemoteLoader from "../../components/RemoteLoader";

const ProductDetail = dynamic(
  () => import("productService/ProductDetail"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400">Loading product details...</div>
      </div>
    ),
  }
);

interface Props {
  user: User | null;
  productId: number;
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  let user: User | null = null;
  try {
    const cookie = ctx.req.cookies["mfe_user"];
    if (cookie) {
      user = JSON.parse(decodeURIComponent(cookie));
    }
  } catch {}

  const productId = Number(ctx.params?.id);

  return { props: { user, productId } };
};

export default function ProductDetailPage({ user, productId }: Props) {
  return (
    <RemoteLoader
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-400">Loading product details...</div>
        </div>
      }
    >
      <ProductDetail productId={productId} />
    </RemoteLoader>
  );
}
