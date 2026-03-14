import { createAvatar } from "../atoms/Avatar";
import { createUserName } from "../atoms/UserName";

interface UserCardProps {
  name: string;
}

export function createUserCard({ name }: UserCardProps): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "flex items-center gap-2.5";

  const avatar = createAvatar({ initial: name.charAt(0).toUpperCase(), size: "md" });
  wrapper.appendChild(avatar);

  const nameEl = createUserName({ name });
  wrapper.appendChild(nameEl);

  return wrapper;
}
