import type { Meta, StoryObj } from "@storybook/html";
import { createCartItemRow } from "./CartItemRow";
import type { CartItem } from "shared";

interface CartItemRowArgs {
  productName: string;
  productPrice: number;
  productImage: string;
  quantity: number;
}

const meta: Meta<CartItemRowArgs> = {
  title: "Cart/Molecules/CartItemRow",
  tags: ["autodocs"],
  render: (args) => {
    const item: CartItem = {
      product: {
        id: 1,
        name: args.productName,
        price: args.productPrice,
        image: args.productImage,
        description: `A great ${args.productName.toLowerCase()}`,
        category: "Electronics",
      },
      quantity: args.quantity,
    };
    const row = createCartItemRow({
      item,
      onUpdateQuantity: (id, qty) => console.log(`Update product ${id} to qty ${qty}`),
      onRemove: (id) => console.log(`Remove product ${id}`),
    });
    row.style.maxWidth = "600px";
    return row;
  },
  argTypes: {
    productName: { control: "text" },
    productPrice: { control: { type: "number", min: 0, step: 0.01 } },
    productImage: { control: "text" },
    quantity: { control: { type: "number", min: 1 } },
  },
};

export default meta;
type Story = StoryObj<CartItemRowArgs>;

export const Default: Story = {
  args: {
    productName: "Wireless Headphones",
    productPrice: 59.99,
    productImage: "\uD83C\uDFA7",
    quantity: 1,
  },
};

export const MultipleQuantity: Story = {
  args: {
    productName: "Running Shoes",
    productPrice: 89.99,
    productImage: "\uD83D\uDC5F",
    quantity: 3,
  },
};
