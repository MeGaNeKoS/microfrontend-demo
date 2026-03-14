import React from "react";
import type { GetServerSideProps } from "next";
import dynamic from "next/dynamic";

const LoginForm = dynamic(
  () => import("../components/organisms/LoginForm"),
  { ssr: false }
);

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};

export default function AuthHomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div>
        <h1 className="text-center text-2xl font-bold text-gray-900 mb-4">
          Auth Service (standalone)
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}
