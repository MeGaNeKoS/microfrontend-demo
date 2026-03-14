import { setUser, EventBus } from "shared";
import type { User } from "shared";
import { createHeading } from "../atoms/Heading";
import { createFormInput } from "../atoms/FormInput";
import { createButton } from "../atoms/Button";
import { createDemoUserPicker } from "../molecules/DemoUserPicker";

let cleanup: (() => void) | null = null;

const DEMO_USERS = [
  { id: "1", name: "Alice", email: "alice@example.com" },
  { id: "2", name: "Bob", email: "bob@example.com" },
  { id: "3", name: "Charlie", email: "charlie@example.com" },
];

export function mount(container: HTMLElement): void {
  const abortController = new AbortController();
  const signal = abortController.signal;

  // Card
  const card = document.createElement("div");
  card.className = "bg-white rounded-xl shadow-lg py-9 px-8 w-[360px] max-w-full";

  const heading = createHeading({ text: "Sign In" });
  card.appendChild(heading);

  // Form
  const form = document.createElement("form");

  const { wrapper: usernameWrapper, input: usernameInput } = createFormInput({
    type: "text",
    name: "username",
    placeholder: "Enter your username",
    required: true,
    label: "Username",
  });
  form.appendChild(usernameWrapper);

  const { wrapper: emailWrapper, input: emailInput } = createFormInput({
    type: "email",
    name: "email",
    placeholder: "Enter your email",
    required: true,
    label: "Email",
  });
  form.appendChild(emailWrapper);

  const submitBtn = createButton({ text: "Log In", variant: "primary", type: "submit" });
  form.appendChild(submitBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = usernameInput.value.trim();
    const email = emailInput.value.trim();
    if (!name || !email) return;

    const user: User = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name,
      email,
    };
    setUser(user);
    EventBus.emit("auth:login", { user });
    EventBus.emit("navigate", { path: "/products" });
  }, { signal });

  card.appendChild(form);

  // Demo users
  const demoSection = createDemoUserPicker({
    users: DEMO_USERS,
    onSelect: (user) => {
      usernameInput.value = user.name;
      emailInput.value = user.email;
    },
    signal,
  });
  card.appendChild(demoSection);

  container.replaceChildren(card);

  cleanup = () => {
    abortController.abort();
    container.replaceChildren();
  };
}

export function unmount(): void {
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
}
