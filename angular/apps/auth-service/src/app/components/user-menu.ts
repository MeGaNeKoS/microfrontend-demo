import { getUser, setUser, isAuthenticated, EventBus } from "shared";

let cleanup: (() => void) | null = null;

export function mount(container: HTMLElement): void {
  const unsubscribers: (() => void)[] = [];

  container.replaceChildren();

  function render(): void {
    const wrapper = document.createElement("div");
    wrapper.className = "user-menu flex items-center gap-2.5";

    if (!isAuthenticated()) {
      const signInBtn = document.createElement("button");
      signInBtn.type = "button";
      signInBtn.textContent = "Sign In";
      signInBtn.className =
        "py-1.5 px-4 bg-transparent border border-white/30 rounded-md text-white text-sm cursor-pointer transition-colors hover:bg-white/10";
      signInBtn.addEventListener("click", () => {
        EventBus.emit("navigate", { path: "/login" });
      });
      wrapper.appendChild(signInBtn);
    } else {
      const user = getUser()!;

      // User avatar + name
      const userCard = document.createElement("div");
      userCard.className = "flex items-center gap-2";

      const avatar = document.createElement("span");
      avatar.textContent = user.name[0];
      avatar.className =
        "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#e94560] text-white text-xs font-bold";
      userCard.appendChild(avatar);

      const nameEl = document.createElement("span");
      nameEl.textContent = user.name;
      nameEl.className = "text-white text-sm font-medium";
      userCard.appendChild(nameEl);

      wrapper.appendChild(userCard);

      // Sign out button
      const signOutBtn = document.createElement("button");
      signOutBtn.type = "button";
      signOutBtn.textContent = "Sign Out";
      signOutBtn.className =
        "py-1.5 px-3 bg-transparent border border-red-400/50 rounded-md text-red-300 text-xs cursor-pointer transition-colors hover:bg-red-500/20";
      signOutBtn.addEventListener("click", () => {
        setUser(null);
        EventBus.emit("auth:logout", {});
      });
      wrapper.appendChild(signOutBtn);
    }

    // Replace wrapper
    const existing = container.querySelector(".user-menu");
    if (existing) {
      existing.replaceWith(wrapper);
    } else {
      container.appendChild(wrapper);
    }
  }

  render();

  // Re-render on auth events
  const offLogin = EventBus.on("auth:login", () => render());
  const offLogout = EventBus.on("auth:logout", () => render());
  unsubscribers.push(offLogin, offLogout);

  cleanup = () => {
    for (const unsub of unsubscribers) unsub();
    container.replaceChildren();
  };
}

export function unmount(): void {
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
}
