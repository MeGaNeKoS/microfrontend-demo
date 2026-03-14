import "./styles.css";
import { mount as mountCatalog, unmount as unmountCatalog } from "./components/organisms/ProductCatalog";
import { EventBus } from "shared";

const app = document.getElementById("app")!;

const header = document.createElement("header");
header.className = "bg-[#1a1a2e] py-3 px-6 flex justify-between items-center";

const title = document.createElement("h2");
title.textContent = "Product Service (dev)";
title.className = "text-white m-0";
header.appendChild(title);

const mainArea = document.createElement("main");
mainArea.className = "p-6";

app.appendChild(header);
app.appendChild(mainArea);

mountCatalog(mainArea);

EventBus.on("cart:add", (detail) => {
  console.log("[product-service] cart:add", detail);
});

EventBus.on("navigate", (detail) => {
  console.log("[product-service] navigate", detail.path);
});
