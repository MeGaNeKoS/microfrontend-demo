import type { Meta, StoryObj } from '@storybook/svelte';
import CartItemRow from './CartItemRow.svelte';

const meta = {
  title: 'Cart/Molecules/CartItemRow',
  component: CartItemRow,
  tags: ['autodocs'],
} satisfies Meta<CartItemRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    item: {
      product: {
        id: '1',
        name: 'Wireless Headphones',
        price: 79.99,
        category: 'Electronics',
        description: 'Premium wireless headphones with noise cancellation',
        image: 'https://picsum.photos/seed/headphones/200',
        rating: 4.5,
        inStock: true,
      },
      quantity: 2,
    },
  },
};

export const SingleItem: Story = {
  args: {
    item: {
      product: {
        id: '2',
        name: 'Running Shoes',
        price: 129.99,
        category: 'Footwear',
        description: 'Lightweight running shoes',
        image: 'https://picsum.photos/seed/shoes/200',
        rating: 4.2,
        inStock: true,
      },
      quantity: 1,
    },
  },
};

export const ExpensiveItem: Story = {
  args: {
    item: {
      product: {
        id: '3',
        name: 'Mechanical Keyboard',
        price: 249.99,
        category: 'Electronics',
        description: 'RGB mechanical keyboard with Cherry MX switches',
        image: 'https://picsum.photos/seed/keyboard/200',
        rating: 4.8,
        inStock: true,
      },
      quantity: 3,
    },
  },
};
