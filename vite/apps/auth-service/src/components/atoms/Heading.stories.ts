import type { Meta, StoryObj } from "@storybook/html";
import { createHeading } from "./Heading";

interface HeadingArgs {
  text: string;
  level: 1 | 2 | 3;
  className?: string;
}

const meta: Meta<HeadingArgs> = {
  title: "Auth/Atoms/Heading",
  tags: ["autodocs"],
  render: (args) => createHeading(args),
  argTypes: {
    text: { control: "text" },
    level: { control: "select", options: [1, 2, 3] },
    className: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<HeadingArgs>;

export const H1: Story = {
  args: { text: "Welcome Back", level: 1 },
};

export const H2: Story = {
  args: { text: "Sign In", level: 2 },
};

export const H3: Story = {
  args: { text: "Create Account", level: 3 },
};

export const CustomClass: Story = {
  args: { text: "Custom Heading", level: 2, className: "text-red-500 text-xl font-bold" },
};
