export function createStarRating(rating: number): HTMLElement {
  const container = document.createElement("div");
  container.className = "flex items-center justify-center gap-1 mb-2";

  const starsSpan = document.createElement("span");
  starsSpan.className = "text-yellow-400 text-sm";
  let starsText = "";
  for (let i = 1; i <= 5; i++) {
    starsText += i <= Math.floor(rating) ? "\u2605" : (i - 0.5 <= rating ? "\u2605" : "\u2606");
  }
  starsSpan.textContent = starsText;
  container.appendChild(starsSpan);

  const numSpan = document.createElement("span");
  numSpan.className = "text-xs text-gray-500";
  numSpan.textContent = rating.toFixed(1);
  container.appendChild(numSpan);

  return container;
}
