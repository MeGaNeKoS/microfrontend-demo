import type { Meta, StoryObj } from "@storybook/react";
import Badge from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Product/Atoms/Badge",
  component: Badge,
  argTypes: {
    active: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: "Audio", active: false },
};

export const Active: Story = {
  args: { children: "All", active: true },
};

export const CategoryFilters = () => (
  <div style={{ display: "flex", gap: 8 }}>
    <Badge active>All</Badge>
    <Badge>Audio</Badge>
    <Badge>Peripherals</Badge>
    <Badge>Accessories</Badge>
  </div>
);
