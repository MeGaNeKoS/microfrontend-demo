import type { Meta, StoryObj } from "@storybook/html";
import { createSearchInput } from "./SearchInput";

interface SearchInputArgs {
  placeholder: string;
}

const meta: Meta<SearchInputArgs> = {
  title: "Product/Atoms/SearchInput",
  tags: ["autodocs"],
  render: (args) =>
    createSearchInput({
      placeholder: args.placeholder,
      onInput: (value) => console.log("Search:", value),
    }),
  argTypes: {
    placeholder: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<SearchInputArgs>;

export const Default: Story = {
  args: { placeholder: "Search products..." },
};

export const CustomPlaceholder: Story = {
  args: { placeholder: "Find something..." },
};
