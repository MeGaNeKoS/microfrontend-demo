import type { Meta, StoryObj } from "@storybook/react";
import ProductCard from "./ProductCard";

const meta: Meta<typeof ProductCard> = {
  title: "Product/Molecules/ProductCard",
  component: ProductCard,
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {
    product: {
      id: 1,
      name: "Wireless Headphones",
      price: 79.99,
      image: "\uD83C\uDFA7",
      description:
        "Premium noise-cancelling wireless headphones with 30-hour battery life.",
      category: "Audio",
    },
    onAddToCart: (product) => alert(`Added ${product.name} to cart`),
  },
};

export const Expensive: Story = {
  args: {
    product: {
      id: 2,
      name: "Mechanical Keyboard",
      price: 129.99,
      image: "\u2328\uFE0F",
      description: "RGB mechanical keyboard with Cherry MX switches.",
      category: "Peripherals",
    },
    onAddToCart: (product) => alert(`Added ${product.name} to cart`),
  },
};

export const Cheap: Story = {
  args: {
    product: {
      id: 7,
      name: "Wireless Mouse",
      price: 34.99,
      image: "\uD83D\uDDB1\uFE0F",
      description: "Ergonomic wireless mouse with precision tracking.",
      category: "Peripherals",
    },
    onAddToCart: (product) => alert(`Added ${product.name} to cart`),
  },
};

export const LongDescription: Story = {
  args: {
    product: {
      id: 3,
      name: "USB-C Hub",
      price: 49.99,
      image: "\uD83D\uDD0C",
      description:
        "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader. Perfect for connecting all your peripherals to a single port.",
      category: "Accessories",
    },
    onAddToCart: (product) => alert(`Added ${product.name} to cart`),
  },
};
