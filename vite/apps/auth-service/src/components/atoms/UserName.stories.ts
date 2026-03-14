import type { Meta, StoryObj } from "@storybook/html";
import { createUserName } from "./UserName";

interface UserNameArgs {
  name: string;
}

const meta: Meta<UserNameArgs> = {
  title: "Auth/Atoms/UserName",
  tags: ["autodocs"],
  render: (args) => {
    // Dark background to see the light text
    const wrapper = document.createElement("div");
    wrapper.className = "bg-gray-800 p-4 rounded inline-block";
    wrapper.appendChild(createUserName(args));
    return wrapper;
  },
  argTypes: {
    name: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<UserNameArgs>;

export const Default: Story = {
  args: { name: "Alice Johnson" },
};

export const ShortName: Story = {
  args: { name: "Bob" },
};

export const LongName: Story = {
  args: { name: "Christopher Alexander Hamilton" },
};
