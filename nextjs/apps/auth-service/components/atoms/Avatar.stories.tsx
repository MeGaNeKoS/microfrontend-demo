import type { Meta, StoryObj } from "@storybook/react";
import Avatar from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Auth/Atoms/Avatar",
  component: Avatar,
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Small: Story = {
  args: { name: "Alice Johnson", size: "sm" },
};

export const Medium: Story = {
  args: { name: "Bob Smith", size: "md" },
};

export const Large: Story = {
  args: { name: "Charlie Brown", size: "lg" },
};

export const SingleName: Story = {
  args: { name: "Alice", size: "md" },
};
