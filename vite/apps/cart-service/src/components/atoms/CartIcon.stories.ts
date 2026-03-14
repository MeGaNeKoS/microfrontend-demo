import type { Meta, StoryObj } from "@storybook/html";
import { createCartIcon } from "./CartIcon";

const meta: Meta = {
  title: "Cart/Atoms/CartIcon",
  tags: ["autodocs"],
  render: () => {
    const icon = createCartIcon();
    icon.className = "text-2xl";
    return icon;
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};
