import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import FormInput from "./FormInput";

const meta: Meta<typeof FormInput> = {
  title: "Auth/Atoms/FormInput",
  component: FormInput,
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof FormInput>;

export const Username: Story = {
  args: {
    label: "Username",
    name: "username",
    placeholder: "Enter your username",
    value: "",
    onChange: () => {},
  },
};

export const Email: Story = {
  args: {
    label: "Email",
    type: "email",
    name: "email",
    placeholder: "Enter your email",
    value: "",
    onChange: () => {},
  },
};

export const WithValue: Story = {
  args: {
    label: "Username",
    name: "username",
    placeholder: "Enter your username",
    value: "alice",
    onChange: () => {},
  },
};

export const Interactive = () => {
  const [value, setValue] = useState("");
  return (
    <FormInput
      label="Try typing"
      name="interactive"
      placeholder="Type something..."
      value={value}
      onChange={setValue}
    />
  );
};
