import type { Meta, StoryObj } from "@storybook/html";
import { createAddToCartButton } from "./AddToCartButton";
import type { Product } from "shared";

const sampleProduct: Product = {
  id: 1,
  name: "Wireless Headphones",
  price: 59.99,
  image: "\uD83C\uDFA7",
  description: "High-quality wireless headphones",
  category: "Electronics",
};

interface AddToCartButtonArgs {
  size: "sm" | "lg";
}

const meta: Meta<AddToCartButtonArgs> = {
  title: "Product/Atoms/AddToCartButton",
  tags: ["autodocs"],
  render: (args) => createAddToCartButton({ product: sampleProduct, size: args.size }),
  argTypes: {
    size: { control: "select", options: ["sm", "lg"] },
  },
};

export default meta;
type Story = StoryObj<AddToCartButtonArgs>;

export const Small: Story = {
  args: { size: "sm" },
};

export const Large: Story = {
  args: { size: "lg" },
};
