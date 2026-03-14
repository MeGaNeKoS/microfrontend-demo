import React from "react";
import Avatar from "../atoms/Avatar";
import type { User } from "@microshop/shared";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar name={user.name} size="sm" />
      <div>
        <p className="text-sm font-medium text-gray-900">{user.name}</p>
        <p className="text-xs text-gray-500">{user.email}</p>
      </div>
    </div>
  );
}
