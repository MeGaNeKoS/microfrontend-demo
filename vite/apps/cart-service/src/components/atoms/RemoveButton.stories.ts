import type { Meta, StoryObj } from "@storybook/html";
import { createRemoveButton } from "./RemoveButton";

const meta: Meta = {
  title: "Cart/Atoms/RemoveButton",
  tags: ["autodocs"],
  render: () =>
    createRemoveButton({
      onClick: () => alert("Item removed"),
    }),
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};
