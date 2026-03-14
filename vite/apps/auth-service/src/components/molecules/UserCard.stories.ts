import type { Meta, StoryObj } from "@storybook/html";
import { createUserCard } from "./UserCard";

interface UserCardArgs {
  name: string;
}

const meta: Meta<UserCardArgs> = {
  title: "Auth/Molecules/UserCard",
  tags: ["autodocs"],
  render: (args) => {
    // Dark background so the light-colored text is visible
    const wrapper = document.createElement("div");
    wrapper.className = "bg-gray-800 p-4 rounded inline-block";
    wrapper.appendChild(createUserCard(args));
    return wrapper;
  },
  argTypes: {
    name: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<UserCardArgs>;

export const Default: Story = {
  args: { name: "Alice Johnson" },
};

export const ShortName: Story = {
  args: { name: "Bob" },
};
