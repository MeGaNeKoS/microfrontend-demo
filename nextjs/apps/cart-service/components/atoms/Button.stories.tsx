import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Cart/Atoms/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "danger"],
    },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Checkout: Story = {
  args: { children: "Checkout", variant: "primary" },
};

export const ClearCart: Story = {
  args: { children: "Clear Cart", variant: "danger" },
};

export const BrowseProducts: Story = {
  args: { children: "Browse Products", variant: "secondary" },
};

export const Disabled: Story = {
  args: { children: "Checkout", variant: "primary", disabled: true },
};
