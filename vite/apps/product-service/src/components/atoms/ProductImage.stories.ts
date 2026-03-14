import type { Meta, StoryObj } from "@storybook/html";
import { createProductImage } from "./ProductImage";

interface ProductImageArgs {
  emoji: string;
  size: "sm" | "md" | "lg";
}

const meta: Meta<ProductImageArgs> = {
  title: "Product/Atoms/ProductImage",
  tags: ["autodocs"],
  render: (args) => createProductImage(args),
  argTypes: {
    emoji: { control: "text" },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<ProductImageArgs>;

export const Small: Story = {
  args: { emoji: "\uD83D\uDC5F", size: "sm" },
};

export const Medium: Story = {
  args: { emoji: "\uD83D\uDCF1", size: "md" },
};

export const Large: Story = {
  args: { emoji: "\uD83C\uDFA7", size: "lg" },
};
