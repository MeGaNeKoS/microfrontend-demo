import type { Meta, StoryObj } from "@storybook/html";
import { createBadge } from "./Badge";

interface BadgeArgs {
  text: string;
  size: "sm" | "md";
}

const meta: Meta<BadgeArgs> = {
  title: "Product/Atoms/Badge",
  tags: ["autodocs"],
  render: (args) => createBadge(args),
  argTypes: {
    text: { control: "text" },
    size: { control: "select", options: ["sm", "md"] },
  },
};

export default meta;
type Story = StoryObj<BadgeArgs>;

export const SmallBadge: Story = {
  args: { text: "Electronics", size: "sm" },
};

export const MediumBadge: Story = {
  args: { text: "Clothing", size: "md" },
};
