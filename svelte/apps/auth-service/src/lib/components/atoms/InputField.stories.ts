import type { Meta, StoryObj } from '@storybook/svelte';
import InputField from './InputField.svelte';

const meta = {
  title: 'Auth/Atoms/InputField',
  component: InputField,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number'],
    },
  },
} satisfies Meta<InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: {
    id: 'username',
    label: 'Username',
    type: 'text',
    placeholder: 'Enter your username',
    value: '',
  },
};

export const Email: Story = {
  args: {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'you@example.com',
    value: '',
  },
};

export const Password: Story = {
  args: {
    id: 'password',
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    value: '',
  },
};

export const WithValue: Story = {
  args: {
    id: 'filled',
    label: 'Filled Input',
    type: 'text',
    value: 'Hello World',
  },
};
