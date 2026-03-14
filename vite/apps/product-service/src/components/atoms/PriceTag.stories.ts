import type { Meta, StoryObj } from "@storybook/html";
import { createPriceTag } from "./PriceTag";

interface PriceTagArgs {
  price: number;
  size: "sm" | "md" | "lg";
}

const meta: Meta<PriceTagArgs> = {
  title: "Product/Atoms/PriceTag",
  tags: ["autodocs"],
  render: (args) => createPriceTag(args),
  argTypes: {
    price: { control: { type: "number", min: 0, step: 0.01 } },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<PriceTagArgs>;

export const Small: Story = {
  args: { price: 9.99, size: "sm" },
};

export const Medium: Story = {
  args: { price: 49.99, size: "md" },
};

export const Large: Story = {
  args: { price: 199.99, size: "lg" },
};
