import type { Meta, StoryObj } from '@storybook/svelte';
import RemoveButton from './RemoveButton.svelte';

const meta = {
  title: 'Cart/Atoms/RemoveButton',
  component: RemoveButton,
  tags: ['autodocs'],
} satisfies Meta<RemoveButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
