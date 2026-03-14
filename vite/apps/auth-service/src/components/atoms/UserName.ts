interface UserNameProps {
  name: string;
}

export function createUserName({ name }: UserNameProps): HTMLElement {
  const span = document.createElement("span");
  span.className = "text-gray-300 font-semibold text-sm whitespace-nowrap";
  span.textContent = name;
  return span;
}
