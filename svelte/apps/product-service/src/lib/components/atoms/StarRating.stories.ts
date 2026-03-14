import type { Meta, StoryObj } from '@storybook/svelte';
import StarRating from './StarRating.svelte';

const meta = {
  title: 'Product/Atoms/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  argTypes: {
    showValue: { control: 'boolean' },
  },
} satisfies Meta<StarRating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FiveStars: Story = {
  args: {
    rating: 5,
    showValue: true,
  },
};

export const FourAndHalf: Story = {
  args: {
    rating: 4.5,
    showValue: true,
  },
};

export const ThreeStars: Story = {
  args: {
    rating: 3,
    showValue: true,
  },
};

export const LowRating: Story = {
  args: {
    rating: 1.5,
    showValue: true,
  },
};

export const WithoutValue: Story = {
  args: {
    rating: 4,
    showValue: false,
  },
};
