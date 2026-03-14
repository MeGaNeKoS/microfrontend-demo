import type { Meta, StoryObj } from "@storybook/react";
import UserCard from "./UserCard";

const meta: Meta<typeof UserCard> = {
  title: "Auth/Molecules/UserCard",
  component: UserCard,
};

export default meta;
type Story = StoryObj<typeof UserCard>;

export const Default: Story = {
  args: {
    user: { id: "1", name: "Alice Johnson", email: "alice@example.com" },
  },
};

export const ShortName: Story = {
  args: {
    user: { id: "2", name: "Bob", email: "bob@example.com" },
  },
};
