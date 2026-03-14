import { EventBus, setUser, getUser } from "shared";
import type { User } from "shared";

const DEMO_USERS = [
  { id: "1", name: "Alice", email: "alice@example.com" },
  { id: "2", name: "Bob", email: "bob@example.com" },
  { id: "3", name: "Charlie", email: "charlie@example.com" },
];

let container: HTMLElement | null = null;

export function mount(el: HTMLElement) {
  container = el;
  render();
}

export function unmount() {
  if (container) container.innerHTML = "";
  container = null;
}

function render() {
  if (!container) return;

  const currentUser = getUser();

  if (currentUser) {
    container.innerHTML = `
      <div class="max-w-md mx-auto bg-white rounded-xl shadow p-8 text-center">
        <div class="text-5xl mb-4">\u{1F44B}</div>
        <h2 class="text-xl font-bold text-[#1a1a2e] mb-2">Welcome back, ${currentUser.name}!</h2>
        <p class="text-gray-500 mb-6">You are already signed in.</p>
        <button id="login-logout-btn"
          class="bg-gray-200 text-gray-700 py-2 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors cursor-pointer border-none text-sm">
          Sign Out
        </button>
      </div>
    `;
    container.querySelector("#login-logout-btn")?.addEventListener("click", () => {
      setUser(null);
      EventBus.emit("auth:logout", {});
      render();
    });
    return;
  }

  container.innerHTML = `
    <div class="max-w-md mx-auto bg-white rounded-xl shadow p-8">
      <h2 class="text-xl font-bold text-[#1a1a2e] mb-2">Sign In</h2>
      <form id="login-form" class="space-y-4 mb-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Username</label>
          <input id="login-username" type="text" required placeholder="Enter your username"
            class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input id="login-email" type="email" required placeholder="Enter your email"
            class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#e94560] transition-colors box-border" />
        </div>
        <button type="submit"
          class="w-full bg-[#e94560] text-white py-2.5 rounded-lg font-semibold hover:bg-[#d63b56] transition-colors cursor-pointer border-none text-sm">
          Log In
        </button>
      </form>
      <div class="flex items-center gap-3 mb-6">
        <div class="flex-1 h-px bg-gray-200"></div>
        <span class="text-gray-400 text-xs whitespace-nowrap">or sign in as demo user</span>
        <div class="flex-1 h-px bg-gray-200"></div>
      </div>
      <div class="space-y-3" id="login-user-list"></div>
    </div>
  `;

  // Form submit handler
  container.querySelector("#login-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = (container!.querySelector("#login-username") as HTMLInputElement).value.trim();
    const email = (container!.querySelector("#login-email") as HTMLInputElement).value.trim();
    if (!username || !email) return;
    const user: User = { id: Date.now().toString(), name: username, email };
    setUser(user);
    EventBus.emit("auth:login", { user });
    EventBus.emit("navigate", { path: "/products" });
  });

  const list = container.querySelector("#login-user-list");
  if (!list) return;

  DEMO_USERS.forEach((user) => {
    const btn = document.createElement("button");
    btn.className =
      "w-full flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:border-[#e94560] hover:bg-[#fef2f4] transition-colors cursor-pointer bg-white text-left";
    btn.innerHTML = `
      <div class="w-10 h-10 rounded-full bg-[#e94560] text-white flex items-center justify-center font-bold text-lg">
        ${user.name[0]}
      </div>
      <div>
        <div class="font-semibold text-[#1a1a2e]">${user.name}</div>
        <div class="text-sm text-gray-400">${user.email}</div>
      </div>
    `;
    btn.addEventListener("click", () => {
      setUser(user);
      EventBus.emit("auth:login", { user });
      EventBus.emit("navigate", { path: "/products" });
    });
    list.appendChild(btn);
  });
}
