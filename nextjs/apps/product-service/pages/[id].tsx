import React from "react";
import type { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";

const ProductDetail = dynamic(
  () => import("../components/organisms/ProductDetail"),
  { ssr: false }
);

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  return { props: { id: ctx.params?.id || null } };
};

export default function ProductDetailPage({ id }: { id: string | null }) {
  const productId = Number(id);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {productId ? <ProductDetail productId={productId} /> : null}
    </div>
  );
}
