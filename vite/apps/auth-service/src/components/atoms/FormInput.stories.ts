import type { Meta, StoryObj } from "@storybook/html";
import { createFormInput } from "./FormInput";

interface FormInputArgs {
  type: string;
  name: string;
  placeholder: string;
  required: boolean;
  label: string;
}

const meta: Meta<FormInputArgs> = {
  title: "Auth/Atoms/FormInput",
  tags: ["autodocs"],
  render: (args) => createFormInput(args).wrapper,
  argTypes: {
    type: { control: "select", options: ["text", "email", "password"] },
    name: { control: "text" },
    placeholder: { control: "text" },
    required: { control: "boolean" },
    label: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<FormInputArgs>;

export const Email: Story = {
  args: {
    type: "email",
    name: "email",
    placeholder: "Enter your email",
    required: true,
    label: "Email",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    name: "password",
    placeholder: "Enter your password",
    required: true,
    label: "Password",
  },
};

export const Optional: Story = {
  args: {
    type: "text",
    name: "nickname",
    placeholder: "Enter a nickname",
    required: false,
    label: "Nickname",
  },
};
