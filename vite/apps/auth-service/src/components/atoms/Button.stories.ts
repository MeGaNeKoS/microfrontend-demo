import type { Meta, StoryObj } from "@storybook/html";
import { createButton } from "./Button";

interface ButtonArgs {
  text: string;
  variant: "primary" | "outline" | "ghost" | "pill" | "danger-outline";
  type: "button" | "submit";
}

const meta: Meta<ButtonArgs> = {
  title: "Auth/Atoms/Button",
  tags: ["autodocs"],
  render: (args) => createButton({ ...args, onClick: () => alert(`Clicked: ${args.text}`) }),
  argTypes: {
    text: { control: "text" },
    variant: {
      control: "select",
      options: ["primary", "outline", "ghost", "pill", "danger-outline"],
    },
    type: {
      control: "select",
      options: ["button", "submit"],
    },
  },
};

export default meta;
type Story = StoryObj<ButtonArgs>;

export const Primary: Story = {
  args: { text: "Sign In", variant: "primary", type: "button" },
};

export const Outline: Story = {
  args: { text: "Cancel", variant: "outline", type: "button" },
};

export const Ghost: Story = {
  args: { text: "Continue", variant: "ghost", type: "button" },
};

export const Pill: Story = {
  args: { text: "Demo User", variant: "pill", type: "button" },
};

export const DangerOutline: Story = {
  args: { text: "Sign Out", variant: "danger-outline", type: "button" },
};
