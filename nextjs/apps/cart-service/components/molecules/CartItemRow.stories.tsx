import type { Meta, StoryObj } from "@storybook/react";
import CartItemRow from "./CartItemRow";

const meta: Meta<typeof CartItemRow> = {
  title: "Cart/Molecules/CartItemRow",
  component: CartItemRow,
  decorators: [
    (Story) => (
      <div style={{ width: 600, background: "white", padding: 16, borderRadius: 12 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CartItemRow>;

export const SingleItem: Story = {
  args: {
    item: {
      product: {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        image: "\uD83C\uDFA7",
        description: "Premium noise-cancelling headphones.",
        category: "Audio",
      },
      quantity: 1,
    },
    onUpdateQuantity: (id, qty) => alert(`Update ${id} to ${qty}`),
    onRemove: (id) => alert(`Remove ${id}`),
  },
};

export const MultipleQuantity: Story = {
  args: {
    item: {
      product: {
        id: 2,
        name: "Mechanical Keyboard",
        price: 129.99,
        image: "\u2328\uFE0F",
        description: "RGB mechanical keyboard.",
        category: "Peripherals",
      },
      quantity: 3,
    },
    onUpdateQuantity: (id, qty) => alert(`Update ${id} to ${qty}`),
    onRemove: (id) => alert(`Remove ${id}`),
  },
};

export const CheapItem: Story = {
  args: {
    item: {
      product: {
        id: 7,
        name: "Wireless Mouse",
        price: 34.99,
        image: "\uD83D\uDDB1\uFE0F",
        description: "Ergonomic wireless mouse.",
        category: "Peripherals",
      },
      quantity: 2,
    },
    onUpdateQuantity: (id, qty) => alert(`Update ${id} to ${qty}`),
    onRemove: (id) => alert(`Remove ${id}`),
  },
};
