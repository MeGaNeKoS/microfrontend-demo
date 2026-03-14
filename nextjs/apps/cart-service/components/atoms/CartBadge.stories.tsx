import type { Meta, StoryObj } from "@storybook/react";
import CartBadge from "./CartBadge";

const meta: Meta<typeof CartBadge> = {
  title: "Cart/Atoms/CartBadge",
  component: CartBadge,
  decorators: [
    (Story) => (
      <div style={{ position: "relative", width: 40, height: 40 }}>
        <span style={{ fontSize: 24 }}>{"\uD83D\uDED2"}</span>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CartBadge>;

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
  args: { count: 42 },
};

export const Overflow: Story = {
  args: { count: 150 },
};
