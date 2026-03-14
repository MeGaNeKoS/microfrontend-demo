import type { Meta, StoryObj } from '@storybook/svelte';
import CategoryFilter from './CategoryFilter.svelte';

const meta = {
  title: 'Product/Atoms/CategoryFilter',
  component: CategoryFilter,
  tags: ['autodocs'],
} satisfies Meta<CategoryFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    categories: ['All', 'Electronics', 'Clothing', 'Footwear', 'Accessories'],
    selected: 'All',
  },
};

export const WithSelection: Story = {
  args: {
    categories: ['All', 'Electronics', 'Clothing', 'Footwear', 'Accessories'],
    selected: 'Electronics',
  },
};

export const FewCategories: Story = {
  args: {
    categories: ['New', 'Sale', 'Popular'],
    selected: 'Sale',
  },
};
