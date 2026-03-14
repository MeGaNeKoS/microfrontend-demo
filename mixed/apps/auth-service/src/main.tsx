import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { LoginForm } from "./components/LoginForm";
import { UserMenu } from "./components/UserMenu";

const root = createRoot(document.getElementById("root")!);

root.render(
  <React.StrictMode>
    <div style={{ padding: "2rem" }}>
      <h1>Auth Service (React 18) - Standalone</h1>
      <div style={{ maxWidth: 400, margin: "2rem 0" }}>
        <LoginForm />
      </div>
      <div style={{ background: "#1a1a2e", padding: "1rem", borderRadius: 8 }}>
        <UserMenu />
      </div>
    </div>
  </React.StrictMode>
);
