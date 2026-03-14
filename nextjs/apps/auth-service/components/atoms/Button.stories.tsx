import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Auth/Atoms/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "pill", "ghost", "danger"],
    },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "Log In", variant: "primary" },
};

export const Pill: Story = {
  args: { children: "Alice", variant: "pill" },
};

export const Ghost: Story = {
  args: { children: "Sign In", variant: "ghost" },
};

export const Danger: Story = {
  args: { children: "Delete Account", variant: "danger" },
};

export const Disabled: Story = {
  args: { children: "Signing in...", variant: "primary", disabled: true },
};
