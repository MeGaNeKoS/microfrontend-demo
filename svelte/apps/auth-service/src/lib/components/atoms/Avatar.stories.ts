import type { Meta, StoryObj } from '@storybook/svelte';
import Avatar from './Avatar.svelte';

const meta = {
  title: 'Auth/Atoms/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'User avatar',
    size: 'md',
  },
};

export const WithInitial: Story = {
  args: {
    initial: 'JD',
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    initial: 'A',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=3',
    alt: 'Large avatar',
    size: 'lg',
  },
};
