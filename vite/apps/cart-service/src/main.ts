import "./styles.css";
import { addItem } from "./store/cart-store";
import { mount } from "./components/organisms/CartPage";

addItem({
  id: 1,
  name: "Wireless Headphones",
  price: 79.99,
  image: "\u{1F3A7}",
  description: "Premium wireless headphones",
  category: "Electronics",
});

addItem({
  id: 2,
  name: "Running Shoes",
  price: 129.99,
  image: "\u{1F45F}",
  description: "Lightweight running shoes",
  category: "Sports",
});

addItem({
  id: 3,
  name: "Coffee Beans",
  price: 14.99,
  image: "\u2615",
  description: "Organic fair-trade coffee",
  category: "Food",
});

const app = document.getElementById("app");
if (app) {
  mount(app);
}
