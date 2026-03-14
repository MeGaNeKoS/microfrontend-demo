interface HeadingProps {
  text: string;
  level?: 1 | 2 | 3;
  className?: string;
}

export function createHeading({ text, level = 2, className }: HeadingProps): HTMLElement {
  const tag = `h${level}` as keyof HTMLElementTagNameMap;
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className ?? "m-0 mb-6 text-center text-[#1a1a2e] text-2xl font-bold";
  return el;
}
