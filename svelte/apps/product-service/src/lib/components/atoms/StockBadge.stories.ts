import type { Meta, StoryObj } from '@storybook/svelte';
import StockBadge from './StockBadge.svelte';

const meta = {
  title: 'Product/Atoms/StockBadge',
  component: StockBadge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['overlay', 'inline'],
    },
  },
} satisfies Meta<StockBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InStockInline: Story = {
  args: {
    inStock: true,
    variant: 'inline',
  },
};

export const OutOfStockInline: Story = {
  args: {
    inStock: false,
    variant: 'inline',
  },
};

export const OutOfStockOverlay: Story = {
  args: {
    inStock: false,
    variant: 'overlay',
  },
  decorators: [
    () => ({
      Component: undefined as any,
      template: '<div style="position: relative; display: inline-block; padding: 1rem; background: #f1f5f9; border-radius: 0.5rem;"><story /></div>',
    }),
  ],
};

export const InStockOverlay: Story = {
  args: {
    inStock: true,
    variant: 'overlay',
  },
};
