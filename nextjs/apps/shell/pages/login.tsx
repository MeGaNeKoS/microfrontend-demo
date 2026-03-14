import React from "react";
import type { GetServerSideProps } from "next";
import dynamic from "next/dynamic";
import type { User } from "@microshop/shared";
import RemoteLoader from "../components/RemoteLoader";

const LoginForm = dynamic(() => import("authService/LoginForm"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <div className="text-gray-400">Loading login form...</div>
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

  // Redirect to home if already logged in
  if (user) {
    return { redirect: { destination: "/", permanent: false } };
  }

  return { props: { user } };
};

export default function LoginPage({ user }: Props) {
  return (
    <RemoteLoader
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-400">Loading login form...</div>
        </div>
      }
    >
      <LoginForm />
    </RemoteLoader>
  );
}
