import type { Meta, StoryObj } from '@storybook/svelte';
import ProductCard from './ProductCard.svelte';

const meta = {
  title: 'Product/Molecules/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
} satisfies Meta<ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InStock: Story = {
  args: {
    product: {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      price: 79.99,
      category: 'Electronics',
      description: 'Premium wireless headphones with active noise cancellation',
      image: 'https://picsum.photos/seed/headphones/400/300',
      rating: 4.5,
      inStock: true,
    },
  },
};

export const OutOfStock: Story = {
  args: {
    product: {
      id: '2',
      name: 'Limited Edition Sneakers',
      price: 199.99,
      category: 'Footwear',
      description: 'Exclusive limited edition sneakers',
      image: 'https://picsum.photos/seed/sneakers/400/300',
      rating: 4.8,
      inStock: false,
    },
  },
};

export const Budget: Story = {
  args: {
    product: {
      id: '3',
      name: 'Cotton T-Shirt',
      price: 14.99,
      category: 'Clothing',
      description: 'Comfortable everyday cotton t-shirt',
      image: 'https://picsum.photos/seed/tshirt/400/300',
      rating: 3.5,
      inStock: true,
    },
  },
};

export const HighRated: Story = {
  args: {
    product: {
      id: '4',
      name: 'Mechanical Keyboard Pro',
      price: 249.99,
      category: 'Electronics',
      description: 'Professional mechanical keyboard with RGB lighting',
      image: 'https://picsum.photos/seed/keyboard/400/300',
      rating: 5,
      inStock: true,
    },
  },
};
