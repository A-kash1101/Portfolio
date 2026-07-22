const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");
const techZone = document.querySelector(".tech-zone");

// 1. Constantly track the coordinates globally
window.addEventListener("mousemove", (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  cursorOutline.style.left = `${posX}px`;
  cursorOutline.style.top = `${posY}px`;
});

// 2. Reveal the custom cursor layers when entering the target div
techZone.addEventListener("mouseenter", () => {
  cursorDot.classList.add("cursor-active");
  cursorOutline.classList.add("cursor-active");
});

// 3. Hide the custom cursor layers when leaving the target div
techZone.addEventListener("mouseleave", () => {
  cursorDot.classList.remove("cursor-active");
  cursorOutline.classList.remove("cursor-active");
});
