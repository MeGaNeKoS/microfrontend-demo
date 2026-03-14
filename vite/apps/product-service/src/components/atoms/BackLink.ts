import { EventBus } from "shared";

interface BackLinkProps {
  text?: string;
  path?: string;
}

export function createBackLink({ text = "\u2190 Back to Products", path = "/products" }: BackLinkProps = {}): HTMLElement {
  const link = document.createElement("a");
  link.className = "inline-block text-[#e94560] no-underline cursor-pointer text-sm mb-6 hover:underline";
  link.textContent = text;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    EventBus.emit("navigate", { path });
  });
  return link;
}
