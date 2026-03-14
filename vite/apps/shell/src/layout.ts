export function navigateTo(path: string): void {
  history.pushState(null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

/**
 * Renders the shell immediately with just the Home button.
 * Nav items and header widgets are added progressively as remotes register.
 */
export function renderShell(): { header: HTMLElement; sidebar: HTMLElement; main: HTMLElement; headerRight: HTMLElement } {
  const root = document.getElementById("root")!;
  root.replaceChildren();

  const header = document.createElement("header");
  header.id = "shell-header";
  header.className = "fixed top-0 left-0 w-full h-[60px] bg-[#1a1a2e] flex items-center px-6 z-[100] justify-between shadow";

  const brand = document.createElement("a");
  brand.className = "text-[#e94560] text-xl font-bold cursor-pointer no-underline";
  brand.textContent = "MicroShop";
  brand.href = "/";
  brand.addEventListener("click", (e) => { e.preventDefault(); navigateTo("/"); });
  header.appendChild(brand);

  const headerRight = document.createElement("div");
  headerRight.className = "flex items-center gap-4";
  header.appendChild(headerRight);

  const sidebar = document.createElement("nav");
  sidebar.id = "shell-sidebar";
  sidebar.className = "fixed left-0 top-[60px] w-[220px] h-[calc(100vh-60px)] bg-white border-r border-gray-200 py-4 overflow-y-auto";

  const homeBtn = document.createElement("button");
  homeBtn.className = "nav-item block w-full py-3 px-6 border-none bg-transparent text-left cursor-pointer text-[0.95rem] text-gray-500 transition-colors duration-200 border-l-[3px] border-l-transparent hover:bg-gray-100";
  homeBtn.dataset.path = "/";
  const homeIcon = document.createElement("span");
  homeIcon.className = "mr-3";
  homeIcon.textContent = "\u{1F3E0}";
  homeBtn.appendChild(homeIcon);
  homeBtn.appendChild(document.createTextNode("Home"));
  homeBtn.addEventListener("click", () => { navigateTo("/"); });
  sidebar.appendChild(homeBtn);

  const main = document.createElement("main");
  main.id = "shell-main";
  main.className = "ml-[220px] mt-[60px] p-8 min-h-[calc(100vh-60px)] bg-[#f0f2f5]";

  root.append(header, sidebar, main);

  return { header, sidebar, main, headerRight };
}

/** Add a nav item to the sidebar dynamically */
export function addNavItem(path: string, icon: string, label: string): void {
  const sidebar = document.getElementById("shell-sidebar");
  if (!sidebar) return;

  const btn = document.createElement("button");
  btn.className = "nav-item block w-full py-3 px-6 border-none bg-transparent text-left cursor-pointer text-[0.95rem] text-gray-500 transition-colors duration-200 border-l-[3px] border-l-transparent hover:bg-gray-100";
  btn.dataset.path = path;

  const iconEl = document.createElement("span");
  iconEl.className = "mr-3";
  iconEl.textContent = icon;
  btn.appendChild(iconEl);
  btn.appendChild(document.createTextNode(label));
  btn.addEventListener("click", () => { navigateTo(path); });

  sidebar.appendChild(btn);
}

export function updateActiveNav(path: string): void {
  document.querySelectorAll(".nav-item").forEach(btn => {
    const isActive = (btn as HTMLElement).dataset.path === path;
    btn.classList.toggle("active", isActive);
    if (isActive) {
      btn.className = "nav-item block w-full py-3 px-6 border-none text-left cursor-pointer text-[0.95rem] transition-colors duration-200 border-l-[3px] bg-[#fef2f4] text-[#e94560] border-l-[#e94560] font-semibold";
    } else {
      btn.className = "nav-item block w-full py-3 px-6 border-none bg-transparent text-left cursor-pointer text-[0.95rem] text-gray-500 transition-colors duration-200 border-l-[3px] border-l-transparent hover:bg-gray-100";
    }
  });
}
