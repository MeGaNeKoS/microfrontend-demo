import { setUser, EventBus } from "shared";
import type { User } from "shared";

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

  // Heading
  const heading = document.createElement("h2");
  heading.textContent = "Sign In";
  heading.className = "text-2xl font-bold text-[#1a1a2e] mb-6 text-center";
  card.appendChild(heading);

  // Form
  const form = document.createElement("form");

  // Username field
  const usernameWrapper = document.createElement("div");
  usernameWrapper.className = "mb-4";
  const usernameLabel = document.createElement("label");
  usernameLabel.textContent = "Username";
  usernameLabel.className = "block text-sm font-medium text-gray-600 mb-1.5";
  usernameWrapper.appendChild(usernameLabel);
  const usernameInput = document.createElement("input");
  usernameInput.type = "text";
  usernameInput.name = "username";
  usernameInput.placeholder = "Enter your username";
  usernameInput.required = true;
  usernameInput.className = "w-full py-2.5 px-3 border border-gray-300 rounded-lg text-sm outline-none transition-colors focus:border-[#e94560] focus:ring-2 focus:ring-[#e94560]/20";
  usernameWrapper.appendChild(usernameInput);
  form.appendChild(usernameWrapper);

  // Email field
  const emailWrapper = document.createElement("div");
  emailWrapper.className = "mb-4";
  const emailLabel = document.createElement("label");
  emailLabel.textContent = "Email";
  emailLabel.className = "block text-sm font-medium text-gray-600 mb-1.5";
  emailWrapper.appendChild(emailLabel);
  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.name = "email";
  emailInput.placeholder = "Enter your email";
  emailInput.required = true;
  emailInput.className = "w-full py-2.5 px-3 border border-gray-300 rounded-lg text-sm outline-none transition-colors focus:border-[#e94560] focus:ring-2 focus:ring-[#e94560]/20";
  emailWrapper.appendChild(emailInput);
  form.appendChild(emailWrapper);

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Log In";
  submitBtn.className = "w-full py-2.5 px-4 bg-[#e94560] text-white border-none rounded-lg text-sm font-semibold cursor-pointer transition-colors hover:bg-[#d63851] mt-2";
  form.appendChild(submitBtn);

  form.addEventListener(
    "submit",
    (e) => {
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
    },
    { signal }
  );

  card.appendChild(form);

  // Demo users section
  const divider = document.createElement("div");
  divider.className = "mt-6 pt-4 border-t border-gray-200";

  const demoLabel = document.createElement("p");
  demoLabel.textContent = "Quick login as demo user:";
  demoLabel.className = "text-xs text-gray-400 mb-3 text-center";
  divider.appendChild(demoLabel);

  const demoRow = document.createElement("div");
  demoRow.className = "flex gap-2 justify-center";

  for (const user of DEMO_USERS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "py-1.5 px-3 bg-gray-100 border border-gray-200 rounded-md text-sm cursor-pointer text-gray-600 transition-colors hover:bg-gray-200 hover:border-gray-300";

    const avatar = document.createElement("span");
    avatar.textContent = user.name[0];
    avatar.className = "inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#e94560] text-white text-xs font-bold mr-1.5";
    btn.appendChild(avatar);
    btn.appendChild(document.createTextNode(user.name));

    btn.addEventListener(
      "click",
      () => {
        usernameInput.value = user.name;
        emailInput.value = user.email;
      },
      { signal }
    );
    demoRow.appendChild(btn);
  }

  divider.appendChild(demoRow);
  card.appendChild(divider);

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
