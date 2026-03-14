import type { Meta, StoryObj } from '@storybook/svelte';
import CategoryBadge from './CategoryBadge.svelte';

const meta = {
  title: 'Product/Atoms/CategoryBadge',
  component: CategoryBadge,
  tags: ['autodocs'],
} satisfies Meta<CategoryBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Electronics: Story = {
  args: {
    category: 'Electronics',
  },
};

export const Clothing: Story = {
  args: {
    category: 'Clothing',
  },
};

export const Footwear: Story = {
  args: {
    category: 'Footwear',
  },
};
