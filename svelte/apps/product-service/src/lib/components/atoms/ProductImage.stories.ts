import type { Meta, StoryObj } from '@storybook/svelte';
import ProductImage from './ProductImage.svelte';

const meta = {
  title: 'Product/Atoms/ProductImage',
  component: ProductImage,
  tags: ['autodocs'],
} satisfies Meta<ProductImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: 'https://picsum.photos/seed/product1/400/300',
    alt: 'Product image',
  },
};

export const CustomHeight: Story = {
  args: {
    src: 'https://picsum.photos/seed/product2/400/300',
    alt: 'Tall product image',
    height: 'h-[280px]',
  },
};

export const SmallHeight: Story = {
  args: {
    src: 'https://picsum.photos/seed/product3/400/300',
    alt: 'Small product image',
    height: 'h-[120px]',
  },
};
