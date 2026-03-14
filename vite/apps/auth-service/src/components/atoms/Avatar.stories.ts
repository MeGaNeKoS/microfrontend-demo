import type { Meta, StoryObj } from "@storybook/html";
import { createAvatar } from "./Avatar";

interface AvatarArgs {
  initial: string;
  size: "sm" | "md" | "lg";
}

const meta: Meta<AvatarArgs> = {
  title: "Auth/Atoms/Avatar",
  tags: ["autodocs"],
  render: (args) => createAvatar(args),
  argTypes: {
    initial: { control: "text" },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<AvatarArgs>;

export const Small: Story = {
  args: { initial: "A", size: "sm" },
};

export const Medium: Story = {
  args: { initial: "B", size: "md" },
};

export const Large: Story = {
  args: { initial: "C", size: "lg" },
};
