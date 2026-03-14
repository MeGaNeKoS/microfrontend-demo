interface FormInputProps {
  type: string;
  name: string;
  placeholder: string;
  required?: boolean;
  label: string;
}

export function createFormInput({ type, name, placeholder, required = false, label }: FormInputProps): { wrapper: HTMLElement; input: HTMLInputElement } {
  const wrapper = document.createElement("div");

  const labelEl = document.createElement("label");
  labelEl.textContent = label;
  labelEl.className = "block mb-1 font-semibold text-gray-700 text-sm";
  wrapper.appendChild(labelEl);

  const input = document.createElement("input");
  input.type = type;
  input.name = name;
  input.placeholder = placeholder;
  input.required = required;
  input.className = "w-full py-2.5 px-3 mb-4 border border-gray-300 rounded-md text-base box-border transition-colors duration-200 focus:outline-none focus:border-[#e94560]";
  wrapper.appendChild(input);

  return { wrapper, input };
}
