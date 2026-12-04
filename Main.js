// =========================================================
// Portafolio · JavaScript
// 1) Abrir y cerrar el menú en el celular
// 2) Modo claro / modo oscuro
// 3) Mostrar el año actual en el pie de página
// =========================================================

// 1. Menú del celular
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("abierto");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Cierra el menú al elegir una sección
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuButton.setAttribute("aria-expanded", false);
  });
});

// 2. Modo oscuro: sigue el del dispositivo y se puede cambiar con el botón
const themeButton = document.getElementById("tema-btn");
const root = document.documentElement;

function currentTheme() {
  if (root.dataset.theme) return root.dataset.theme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.textContent = dark ? "☀️" : "🌙";
  themeButton.setAttribute("aria-pressed", dark);
  themeButton.setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
}

try {
  const saved = localStorage.getItem("tema");
  if (saved === "dark" || saved === "light") root.dataset.theme = saved;
} catch (e) { /* si el navegador no permite guardar, no pasa nada */ }

applyTheme(currentTheme());

themeButton.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("tema", next); } catch (e) { /* sin guardar */ }
});

// 3. Año actual en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();