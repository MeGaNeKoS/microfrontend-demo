import type { Meta, StoryObj } from "@storybook/react";
import PriceTag from "./PriceTag";

const meta: Meta<typeof PriceTag> = {
  title: "Product/Atoms/PriceTag",
  component: PriceTag,
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof PriceTag>;

export const Small: Story = {
  args: { price: 79.99, size: "sm" },
};

export const Medium: Story = {
  args: { price: 129.99, size: "md" },
};

export const Large: Story = {
  args: { price: 499.0, size: "lg" },
};

export const Cheap: Story = {
  args: { price: 9.99, size: "md" },
};
