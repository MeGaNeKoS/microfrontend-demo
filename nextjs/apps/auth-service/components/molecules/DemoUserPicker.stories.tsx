import type { Meta, StoryObj } from "@storybook/react";
import DemoUserPicker from "./DemoUserPicker";

const meta: Meta<typeof DemoUserPicker> = {
  title: "Auth/Molecules/DemoUserPicker",
  component: DemoUserPicker,
};

export default meta;
type Story = StoryObj<typeof DemoUserPicker>;

export const Default: Story = {
  args: {
    users: [
      { name: "Alice", email: "alice@example.com" },
      { name: "Bob", email: "bob@example.com" },
      { name: "Charlie", email: "charlie@example.com" },
    ],
    onSelect: (user) => alert(`Selected: ${user.name}`),
  },
};

export const TwoUsers: Story = {
  args: {
    users: [
      { name: "Alice", email: "alice@example.com" },
      { name: "Bob", email: "bob@example.com" },
    ],
    onSelect: (user) => alert(`Selected: ${user.name}`),
  },
};
