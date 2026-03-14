import type { Meta, StoryObj } from '@storybook/svelte';
import PriceTag from './PriceTag.svelte';

const meta = {
  title: 'Product/Atoms/PriceTag',
  component: PriceTag,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<PriceTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    price: 29.99,
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    price: 9.99,
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    price: 199.99,
    size: 'lg',
  },
};

export const WholeNumber: Story = {
  args: {
    price: 50,
    size: 'md',
  },
};
