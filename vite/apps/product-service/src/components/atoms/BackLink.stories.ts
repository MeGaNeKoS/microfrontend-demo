import type { Meta, StoryObj } from "@storybook/html";
import { createBackLink } from "./BackLink";

interface BackLinkArgs {
  text: string;
  path: string;
}

const meta: Meta<BackLinkArgs> = {
  title: "Product/Atoms/BackLink",
  tags: ["autodocs"],
  render: (args) => createBackLink(args),
  argTypes: {
    text: { control: "text" },
    path: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<BackLinkArgs>;

export const Default: Story = {
  args: { text: "\u2190 Back to Products", path: "/products" },
};

export const CustomText: Story = {
  args: { text: "\u2190 Back to Home", path: "/" },
};
