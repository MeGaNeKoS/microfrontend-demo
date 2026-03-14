import type { Meta, StoryObj } from "@storybook/html";
import { createCategoryFilters } from "./CategoryFilters";

interface CategoryFiltersArgs {
  categories: string[];
}

const meta: Meta<CategoryFiltersArgs> = {
  title: "Product/Molecules/CategoryFilters",
  tags: ["autodocs"],
  render: (args) =>
    createCategoryFilters({
      categories: args.categories,
      onSelect: (category) => console.log("Selected category:", category),
    }),
};

export default meta;
type Story = StoryObj<CategoryFiltersArgs>;

export const Default: Story = {
  args: {
    categories: ["Electronics", "Clothing", "Books", "Home"],
  },
};

export const FewCategories: Story = {
  args: {
    categories: ["Food", "Drinks"],
  },
};
