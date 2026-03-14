import type { Meta, StoryObj } from "@storybook/html";
import { createDemoUserPicker } from "./DemoUserPicker";

interface DemoUserPickerArgs {
  users: { name: string; email: string }[];
}

const meta: Meta<DemoUserPickerArgs> = {
  title: "Auth/Molecules/DemoUserPicker",
  tags: ["autodocs"],
  render: (args) =>
    createDemoUserPicker({
      users: args.users,
      onSelect: (user) => alert(`Selected: ${user.name} (${user.email})`),
    }),
};

export default meta;
type Story = StoryObj<DemoUserPickerArgs>;

export const Default: Story = {
  args: {
    users: [
      { name: "Alice", email: "alice@demo.com" },
      { name: "Bob", email: "bob@demo.com" },
      { name: "Charlie", email: "charlie@demo.com" },
    ],
  },
};

export const SingleUser: Story = {
  args: {
    users: [{ name: "Admin", email: "admin@demo.com" }],
  },
};
