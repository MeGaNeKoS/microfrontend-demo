import type { Meta, StoryObj } from "@storybook/html";
import { createProductCard } from "./ProductCard";
import type { Product } from "shared";

interface ProductCardArgs {
  name: string;
  price: number;
  image: string;
  category: string;
}

const meta: Meta<ProductCardArgs> = {
  title: "Product/Molecules/ProductCard",
  tags: ["autodocs"],
  render: (args) => {
    const product: Product = {
      id: 1,
      name: args.name,
      price: args.price,
      image: args.image,
      description: `A great ${args.name.toLowerCase()}`,
      category: args.category,
    };
    const card = createProductCard({ product });
    card.style.maxWidth = "250px";
    return card;
  },
  argTypes: {
    name: { control: "text" },
    price: { control: { type: "number", min: 0, step: 0.01 } },
    image: { control: "text" },
    category: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<ProductCardArgs>;

export const Default: Story = {
  args: {
    name: "Wireless Headphones",
    price: 59.99,
    image: "\uD83C\uDFA7",
    category: "Electronics",
  },
};

export const Clothing: Story = {
  args: {
    name: "Running Shoes",
    price: 89.99,
    image: "\uD83D\uDC5F",
    category: "Clothing",
  },
};

export const Expensive: Story = {
  args: {
    name: "Smartphone",
    price: 999.99,
    image: "\uD83D\uDCF1",
    category: "Electronics",
  },
};
