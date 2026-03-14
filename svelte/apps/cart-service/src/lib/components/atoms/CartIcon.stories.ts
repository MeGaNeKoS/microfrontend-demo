import type { Meta, StoryObj } from '@storybook/svelte';
import CartIcon from './CartIcon.svelte';

const meta = {
  title: 'Cart/Atoms/CartIcon',
  component: CartIcon,
  tags: ['autodocs'],
} satisfies Meta<CartIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
