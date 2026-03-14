import type { Meta, StoryObj } from "@storybook/html";
import { createQuantityButton } from "./QuantityButton";

interface QuantityButtonArgs {
  direction: "increment" | "decrement";
}

const meta: Meta<QuantityButtonArgs> = {
  title: "Cart/Atoms/QuantityButton",
  tags: ["autodocs"],
  render: (args) =>
    createQuantityButton({
      direction: args.direction,
      onClick: () => alert(`Clicked: ${args.direction}`),
    }),
  argTypes: {
    direction: { control: "select", options: ["increment", "decrement"] },
  },
};

export default meta;
type Story = StoryObj<QuantityButtonArgs>;

export const Increment: Story = {
  args: { direction: "increment" },
};

export const Decrement: Story = {
  args: { direction: "decrement" },
};
