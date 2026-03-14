import type { Meta, StoryObj } from "@storybook/html";
import { createCartBadge, updateCartBadge } from "./CartBadge";

interface CartBadgeArgs {
  count: number;
}

const meta: Meta<CartBadgeArgs> = {
  title: "Cart/Atoms/CartBadge",
  tags: ["autodocs"],
  render: (args) => {
    // Need a positioned parent for the absolute badge
    const wrapper = document.createElement("div");
    wrapper.className = "relative inline-block w-10 h-10 bg-gray-200 rounded";

    const badge = createCartBadge();
    updateCartBadge(badge, args.count);
    wrapper.appendChild(badge);
    return wrapper;
  },
  argTypes: {
    count: { control: { type: "number", min: 0 } },
  },
};

export default meta;
type Story = StoryObj<CartBadgeArgs>;

export const Empty: Story = {
  args: { count: 0 },
};

export const SingleItem: Story = {
  args: { count: 1 },
};

export const MultipleItems: Story = {
  args: { count: 5 },
};

export const ManyItems: Story = {
  args: { count: 99 },
};
