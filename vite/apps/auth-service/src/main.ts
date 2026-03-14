import "./styles.css";
import { mount as mountLoginForm, unmount as unmountLoginForm } from "./components/organisms/LoginForm";
import { mount as mountUserMenu, unmount as unmountUserMenu } from "./components/organisms/UserMenu";
import { EventBus } from "shared";

const app = document.getElementById("app")!;

// Create layout
const header = document.createElement("header");
header.className = "bg-[#1a1a2e] py-3 px-6 flex justify-between items-center";

const title = document.createElement("h2");
title.textContent = "Auth Service (dev)";
title.className = "text-white m-0";
header.appendChild(title);

const userMenuContainer = document.createElement("div");
header.appendChild(userMenuContainer);

const mainArea = document.createElement("main");
mainArea.className = "p-6 flex justify-center";

const loginContainer = document.createElement("div");
mainArea.appendChild(loginContainer);

app.appendChild(header);
app.appendChild(mainArea);

// Mount components
mountLoginForm(loginContainer);
mountUserMenu(userMenuContainer);

// Log auth events
EventBus.on("auth:login", (detail) => {
  console.log("[auth-service] auth:login", detail);
});

EventBus.on("auth:logout", () => {
  console.log("[auth-service] auth:logout");
});

EventBus.on("navigate", (detail) => {
  console.log("[auth-service] navigate", detail.path);
});
