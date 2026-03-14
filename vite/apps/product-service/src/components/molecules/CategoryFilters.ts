import { createCategoryFilterButton, setFilterActive } from "../atoms/CategoryFilterButton";

interface CategoryFiltersProps {
  categories: string[];
  onSelect: (category: string) => void;
}

export function createCategoryFilters({ categories, onSelect }: CategoryFiltersProps): HTMLElement {
  const row = document.createElement("div");
  row.className = "flex gap-2 flex-wrap mb-6";

  const buttons: HTMLButtonElement[] = [];

  const allBtn = createCategoryFilterButton({
    label: "All",
    active: true,
    onClick: () => {
      for (const b of buttons) setFilterActive(b, b === allBtn);
      onSelect("All");
    },
  });
  buttons.push(allBtn);
  row.appendChild(allBtn);

  for (const cat of categories) {
    const btn = createCategoryFilterButton({
      label: cat,
      active: false,
      onClick: () => {
        for (const b of buttons) setFilterActive(b, b === btn);
        onSelect(cat);
      },
    });
    buttons.push(btn);
    row.appendChild(btn);
  }

  return row;
}
