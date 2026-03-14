import { EventBus, getUser, setUser } from "shared";

let container: HTMLElement | null = null;
let cleanups: (() => void)[] = [];

export function mount(el: HTMLElement) {
  container = el;
  render();

  cleanups.push(
    EventBus.on("auth:login", () => render()),
    EventBus.on("auth:logout", () => render())
  );
}

export function unmount() {
  if (container) container.innerHTML = "";
  container = null;
  cleanups.forEach((fn) => fn());
  cleanups = [];
}

function render() {
  if (!container) return;

  const user = getUser();

  if (!user) {
    container.innerHTML = `
      <button id="user-menu-signin"
        class="bg-[#e94560] text-white py-1.5 px-4 rounded-lg font-medium text-sm hover:bg-[#d63b56] transition-colors cursor-pointer border-none">
        Sign In
      </button>
    `;
    container.querySelector("#user-menu-signin")?.addEventListener("click", () => {
      EventBus.emit("navigate", { path: "/login" });
    });
    return;
  }

  container.innerHTML = `
    <div class="relative" id="user-menu-wrapper">
      <button id="user-menu-toggle"
        class="flex items-center gap-2 cursor-pointer bg-transparent border-none text-white">
        <div class="w-8 h-8 rounded-full bg-[#e94560] text-white flex items-center justify-center font-bold text-sm">
          ${user.name[0]}
        </div>
        <span class="text-sm font-medium">${user.name}</span>
      </button>
      <div id="user-menu-dropdown"
        class="hidden absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[160px] z-50">
        <div class="px-4 py-2 border-b border-gray-100">
          <div class="text-sm font-semibold text-[#1a1a2e]">${user.name}</div>
          <div class="text-xs text-gray-400">${user.email}</div>
        </div>
        <button id="user-menu-logout"
          class="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 cursor-pointer bg-transparent border-none">
          Sign Out
        </button>
      </div>
    </div>
  `;

  const toggle = container.querySelector("#user-menu-toggle");
  const dropdown = container.querySelector("#user-menu-dropdown");

  toggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown?.classList.toggle("hidden");
  });

  container.querySelector("#user-menu-logout")?.addEventListener("click", () => {
    setUser(null);
    EventBus.emit("auth:logout", {});
  });

  const closeDropdown = (e: Event) => {
    if (!container?.contains(e.target as Node)) {
      dropdown?.classList.add("hidden");
    }
  };
  document.addEventListener("click", closeDropdown);
  cleanups.push(() => document.removeEventListener("click", closeDropdown));
}
