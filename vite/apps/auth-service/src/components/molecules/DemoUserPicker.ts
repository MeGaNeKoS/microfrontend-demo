import { createAvatar } from "../atoms/Avatar";

interface DemoUser {
  name: string;
  email: string;
}

interface DemoUserPickerProps {
  users: DemoUser[];
  onSelect: (user: DemoUser) => void;
  signal?: AbortSignal;
}

export function createDemoUserPicker({ users, onSelect, signal }: DemoUserPickerProps): HTMLElement {
  const section = document.createElement("div");
  section.className = "mt-6";

  // Divider with text
  const divider = document.createElement("div");
  divider.className = "flex items-center gap-3 mb-4";

  const line1 = document.createElement("div");
  line1.className = "flex-1 h-px bg-gray-200";
  divider.appendChild(line1);

  const dividerText = document.createElement("span");
  dividerText.className = "text-gray-400 text-sm whitespace-nowrap";
  dividerText.textContent = "or sign in as demo user";
  divider.appendChild(dividerText);

  const line2 = document.createElement("div");
  line2.className = "flex-1 h-px bg-gray-200";
  divider.appendChild(line2);

  section.appendChild(divider);

  // Demo user cards
  const cards = document.createElement("div");
  cards.className = "flex gap-3 justify-center";

  for (const user of users) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "flex flex-col items-center gap-1.5 p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer transition-all duration-200 hover:border-[#e94560] hover:bg-[#fef1f3]";

    const avatar = createAvatar({ initial: user.name.charAt(0).toUpperCase(), size: "md" });
    card.appendChild(avatar);

    const nameEl = document.createElement("span");
    nameEl.className = "text-sm font-medium text-gray-700";
    nameEl.textContent = user.name;
    card.appendChild(nameEl);

    card.addEventListener("click", () => onSelect(user), signal ? { signal } : undefined);
    cards.appendChild(card);
  }

  section.appendChild(cards);
  return section;
}
