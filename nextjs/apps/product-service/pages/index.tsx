import React from "react";
import type { GetServerSideProps } from "next";
import dynamic from "next/dynamic";

const ProductCatalog = dynamic(
  () => import("../components/organisms/ProductCatalog"),
  { ssr: false }
);

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Product Service (standalone)
      </h1>
      <ProductCatalog />
    </div>
  );
}
