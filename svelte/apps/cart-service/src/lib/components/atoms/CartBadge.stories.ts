import type { Meta, StoryObj } from '@storybook/svelte';
import CartBadge from './CartBadge.svelte';

const meta = {
  title: 'Cart/Atoms/CartBadge',
  component: CartBadge,
  tags: ['autodocs'],
  decorators: [
    () => ({
      Component: undefined as any,
      template: '<div style="position: relative; display: inline-block; padding: 1rem;"><story /></div>',
    }),
  ],
} satisfies Meta<CartBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    count: 3,
  },
};

export const HighCount: Story = {
  args: {
    count: 99,
  },
};

export const SingleItem: Story = {
  args: {
    count: 1,
  },
};

export const Hidden: Story = {
  args: {
    count: 0,
  },
};
