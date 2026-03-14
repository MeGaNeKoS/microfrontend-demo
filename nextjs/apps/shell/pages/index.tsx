import React from "react";
import type { GetServerSideProps } from "next";
import Link from "next/link";
import type { User } from "@microshop/shared";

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

export default function HomePage({ user }: Props) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to MicroShop
          {user ? `, ${user.name}` : ""}
        </h1>
        <p className="text-gray-500">
          A Next.js microfrontend e-commerce application built with Module
          Federation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="text-3xl mb-3">{"\uD83D\uDD11"}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Auth Service
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Port 3001
          </p>
          <Link
            href="/login"
            className="text-[#e94560] text-sm font-medium no-underline hover:underline"
          >
            Sign In &rarr;
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="text-3xl mb-3">{"\uD83D\uDCE6"}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Product Service
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Port 3002
          </p>
          <Link
            href="/products"
            className="text-[#e94560] text-sm font-medium no-underline hover:underline"
          >
            Browse Products &rarr;
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="text-3xl mb-3">{"\uD83D\uDED2"}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Cart Service
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Port 3003
          </p>
          <Link
            href="/cart"
            className="text-[#e94560] text-sm font-medium no-underline hover:underline"
          >
            View Cart &rarr;
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="text-3xl mb-3">{"\uD83C\uDFE0"}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Shell
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Port 3000
          </p>
        </div>
      </div>
    </div>
  );
}
