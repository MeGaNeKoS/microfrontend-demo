import React from "react";
import { createRoot, type Root } from "react-dom/client";
import "./styles.css";
import { LoginForm } from "./components/LoginForm";
import { UserMenu } from "./components/UserMenu";
import { registerMFE } from "shared";

// LoginForm mount/unmount adapter
let loginRoot: Root | null = null;

registerMFE("auth-service/LoginForm", {
  mount(container: HTMLElement) {
    loginRoot = createRoot(container);
    loginRoot.render(React.createElement(LoginForm));
  },
  unmount() {
    if (loginRoot) {
      loginRoot.unmount();
      loginRoot = null;
    }
  },
});

// UserMenu mount/unmount adapter
let userMenuRoot: Root | null = null;

registerMFE("auth-service/UserMenu", {
  mount(container: HTMLElement) {
    userMenuRoot = createRoot(container);
    userMenuRoot.render(React.createElement(UserMenu));
  },
  unmount() {
    if (userMenuRoot) {
      userMenuRoot.unmount();
      userMenuRoot = null;
    }
  },
});
