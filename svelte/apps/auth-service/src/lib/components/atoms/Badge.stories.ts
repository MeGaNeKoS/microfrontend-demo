import type { Meta, StoryObj } from '@storybook/svelte';
import Badge from './Badge.svelte';

const meta = {
  title: 'Auth/Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'outline'],
    },
  },
} satisfies Meta<Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    text: 'Admin',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    text: 'Member',
    variant: 'secondary',
  },
};

export const Outline: Story = {
  args: {
    text: 'New',
    variant: 'outline',
  },
};
