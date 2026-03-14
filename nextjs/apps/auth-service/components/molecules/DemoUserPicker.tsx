import React from "react";

interface DemoUser {
  name: string;
  email: string;
}

interface DemoUserPickerProps {
  users: DemoUser[];
  onSelect: (user: DemoUser) => void;
}

export default function DemoUserPicker({
  users,
  onSelect,
}: DemoUserPickerProps) {
  return (
    <div className="mt-6 text-center">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">or sign in as demo user</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
      <div className="flex flex-col gap-2">
        {users.map((user) => (
          <button
            key={user.email}
            onClick={() => onSelect(user)}
            className="flex items-center gap-3 w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer border-none text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#e94560] text-white flex items-center justify-center font-semibold text-sm">
              {user.name[0]}
            </div>
            <span className="text-sm font-medium text-gray-700">
              {user.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
