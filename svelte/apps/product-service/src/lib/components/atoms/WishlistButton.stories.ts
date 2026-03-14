import type { Meta, StoryObj } from '@storybook/svelte';
import WishlistButton from './WishlistButton.svelte';

const meta = {
  title: 'Product/Atoms/WishlistButton',
  component: WishlistButton,
  tags: ['autodocs'],
} satisfies Meta<WishlistButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
