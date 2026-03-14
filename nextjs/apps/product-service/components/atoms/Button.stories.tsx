import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Product/Atoms/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost"],
    },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "Add to Cart", variant: "primary" },
};

export const Secondary: Story = {
  args: { children: "View Details", variant: "secondary" },
};

export const Ghost: Story = {
  args: { children: "Back", variant: "ghost" },
};

export const Disabled: Story = {
  args: { children: "Out of Stock", variant: "primary", disabled: true },
};
