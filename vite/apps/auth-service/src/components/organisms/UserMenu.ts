import { getUser, setUser, isAuthenticated, EventBus } from "shared";
import { createButton } from "../atoms/Button";
import { createAvatar } from "../atoms/Avatar";

let cleanup: (() => void) | null = null;

export function mount(container: HTMLElement): void {
  const unsubscribers: (() => void)[] = [];
  let outsideClickHandler: ((e: MouseEvent) => void) | null = null;

  container.replaceChildren();

  function render(): void {
    // Clean up previous outside click listener
    if (outsideClickHandler) {
      document.removeEventListener("click", outsideClickHandler);
      outsideClickHandler = null;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "user-menu relative flex items-center gap-2.5";

    if (!isAuthenticated()) {
      const signInBtn = createButton({
        text: "Sign In",
        variant: "ghost",
        onClick: () => {
          EventBus.emit("navigate", { path: "/login" });
        },
      });
      wrapper.appendChild(signInBtn);
    } else {
      const user = getUser()!;

      // Clickable avatar + name trigger
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "flex items-center gap-2.5 bg-transparent border-none cursor-pointer p-0";

      const avatar = createAvatar({ initial: user.name.charAt(0).toUpperCase(), size: "md" });
      trigger.appendChild(avatar);

      const nameEl = document.createElement("span");
      nameEl.className = "text-white font-medium text-sm";
      nameEl.textContent = user.name;
      trigger.appendChild(nameEl);

      wrapper.appendChild(trigger);

      // Dropdown
      const dropdown = document.createElement("div");
      dropdown.className = "absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 min-w-[200px] z-50 hidden";

      const dropdownInner = document.createElement("div");
      dropdownInner.className = "p-4";

      const dropdownName = document.createElement("div");
      dropdownName.className = "font-semibold text-gray-800 text-sm";
      dropdownName.textContent = user.name;
      dropdownInner.appendChild(dropdownName);

      const dropdownEmail = document.createElement("div");
      dropdownEmail.className = "text-gray-500 text-xs mt-0.5";
      dropdownEmail.textContent = user.email;
      dropdownInner.appendChild(dropdownEmail);

      const divider = document.createElement("div");
      divider.className = "h-px bg-gray-200 my-3";
      dropdownInner.appendChild(divider);

      const signOutBtn = document.createElement("button");
      signOutBtn.type = "button";
      signOutBtn.className = "bg-transparent border-none text-[#e94560] cursor-pointer text-sm font-medium p-0 hover:underline";
      signOutBtn.textContent = "Sign Out";
      signOutBtn.addEventListener("click", () => {
        setUser(null);
        EventBus.emit("auth:logout", {});
      });
      dropdownInner.appendChild(signOutBtn);

      dropdown.appendChild(dropdownInner);
      wrapper.appendChild(dropdown);

      // Toggle dropdown on trigger click
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = dropdown.classList.contains("hidden");
        dropdown.classList.toggle("hidden", !isHidden);
      });

      // Close on click outside
      outsideClickHandler = (e: MouseEvent) => {
        if (!wrapper.contains(e.target as Node)) {
          dropdown.classList.add("hidden");
        }
      };
      document.addEventListener("click", outsideClickHandler);
    }

    // Keep style, replace wrapper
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
    if (outsideClickHandler) {
      document.removeEventListener("click", outsideClickHandler);
    }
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
