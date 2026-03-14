import type { Meta, StoryObj } from "@storybook/html";
import { createWishlistButton } from "./WishlistButton";

const meta: Meta = {
  title: "Product/Atoms/WishlistButton",
  tags: ["autodocs"],
  render: () => {
    const wrapper = document.createElement("div");
    wrapper.className = "flex flex-col gap-2 items-start";
    const { button, message } = createWishlistButton();
    wrapper.appendChild(button);
    wrapper.appendChild(message);
    return wrapper;
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {};
