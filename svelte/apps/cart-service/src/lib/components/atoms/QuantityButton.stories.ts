import type { Meta, StoryObj } from '@storybook/svelte';
import QuantityButton from './QuantityButton.svelte';

const meta = {
  title: 'Cart/Atoms/QuantityButton',
  component: QuantityButton,
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: { type: 'select' },
      options: ['increment', 'decrement'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md'],
    },
  },
} satisfies Meta<QuantityButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Increment: Story = {
  args: {
    direction: 'increment',
    size: 'sm',
  },
};

export const Decrement: Story = {
  args: {
    direction: 'decrement',
    size: 'sm',
  },
};

export const MediumIncrement: Story = {
  args: {
    direction: 'increment',
    size: 'md',
  },
};

export const MediumDecrement: Story = {
  args: {
    direction: 'decrement',
    size: 'md',
  },
};
