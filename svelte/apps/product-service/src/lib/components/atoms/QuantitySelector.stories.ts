import type { Meta, StoryObj } from '@storybook/svelte';
import QuantitySelector from './QuantitySelector.svelte';

const meta = {
  title: 'Product/Atoms/QuantitySelector',
  component: QuantitySelector,
  tags: ['autodocs'],
} satisfies Meta<QuantitySelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    quantity: 1,
    min: 1,
  },
};

export const HighQuantity: Story = {
  args: {
    quantity: 10,
    min: 1,
  },
};

export const MinZero: Story = {
  args: {
    quantity: 0,
    min: 0,
  },
};
