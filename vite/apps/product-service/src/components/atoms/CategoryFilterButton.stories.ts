import type { Meta, StoryObj } from "@storybook/html";
import { createCategoryFilterButton } from "./CategoryFilterButton";

interface CategoryFilterButtonArgs {
  label: string;
  active: boolean;
}

const meta: Meta<CategoryFilterButtonArgs> = {
  title: "Product/Atoms/CategoryFilterButton",
  tags: ["autodocs"],
  render: (args) =>
    createCategoryFilterButton({
      label: args.label,
      active: args.active,
      onClick: () => alert(`Clicked: ${args.label}`),
    }),
  argTypes: {
    label: { control: "text" },
    active: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<CategoryFilterButtonArgs>;

export const Active: Story = {
  args: { label: "Electronics", active: true },
};

export const Inactive: Story = {
  args: { label: "Clothing", active: false },
};
