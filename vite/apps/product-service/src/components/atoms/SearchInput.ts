interface SearchInputProps {
  placeholder?: string;
  onInput: (value: string) => void;
}

export function createSearchInput({ placeholder = "Search products...", onInput }: SearchInputProps): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = placeholder;
  input.className = "w-full py-2.5 px-4 text-base border-2 border-gray-200 rounded-lg box-border mb-4 outline-none transition-colors duration-200 focus:border-[#e94560]";
  input.addEventListener("keyup", () => {
    onInput(input.value);
  });
  return input;
}
