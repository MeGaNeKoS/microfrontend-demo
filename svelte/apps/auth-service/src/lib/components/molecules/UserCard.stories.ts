import type { Meta, StoryObj } from '@storybook/svelte';
import UserCard from './UserCard.svelte';

const meta = {
  title: 'Auth/Molecules/UserCard',
  component: UserCard,
  tags: ['autodocs'],
} satisfies Meta<UserCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithAvatar: Story = {
  args: {
    user: {
      id: '1',
      name: 'Jane Doe',
      email: 'jane@example.com',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
  },
};

export const WithoutAvatar: Story = {
  args: {
    user: {
      id: '2',
      name: 'John Smith',
      email: 'john@example.com',
      avatar: '',
    },
  },
};
