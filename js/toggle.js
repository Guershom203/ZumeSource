// theme-toggle.js

// =========================
// PCM CONSTRUCTION - DARK MODE TOGGLE
// =========================

// Select the toggle button
const themeToggleBtn = document.getElementById("theme-toggle");

// =========================
// THEME COLORS
// =========================
const themes = {
  light: {
    "--bg-light": "#f6f4fa",
    "--bg-dark": "#ffffff",
    "--text-light": "#ffffff",
    "--text-dark": "#1f1f1f",
    "--navbar-bg": "#5c2d91",
    "--btn-bg": "#5c2d91",
    "--btn-text": "#ffffff",
    "--card-bg": "#ffffff",
    "--map-overlay": "rgba(244, 180, 26, 0.05)"
  },
  dark: {
    "--bg-light": "#1f1f1f",
    "--bg-dark": "#0a0a0a",
    "--text-light": "#ffffff",
    "--text-dark": "#e0e0e0",
    "--navbar-bg": "#3b176f",
    "--btn-bg": "#8c5abe",
    "--btn-text": "#ffffff",
    "--card-bg": "#2a1f3f",
    "--map-overlay": "rgba(92, 45, 145, 0.1)"
  }
};

// =========================
// APPLY THEME FUNCTION
// =========================
function applyTheme(themeName) {
  const theme = themes[themeName];
  for (const key in theme) {
    document.documentElement.style.setProperty(key, theme[key]);
  }
  document.body.classList.toggle("dark-mode", themeName === "dark");
  updateButtonIcon(themeName === "dark");
}

// =========================
// BUTTON ICON FUNCTION
// =========================
function updateButtonIcon(isDark) {
  themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
  themeToggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// =========================
// TOGGLE FUNCTION
// =========================
function toggleTheme() {
  const isCurrentlyDark = document.body.classList.contains("dark-mode");
  const newTheme = isCurrentlyDark ? "light" : "dark";
  applyTheme(newTheme);
  localStorage.setItem("pcm-theme", newTheme);
}

// =========================
// INITIALIZE THEME
// =========================
function initTheme() {
  // 1. Check saved theme in localStorage
  const savedTheme = localStorage.getItem("pcm-theme");
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    // 2. Detect system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
}

// =========================
// SMOOTH TRANSITION FUNCTION
// =========================
function addSmoothTransition() {
  const elements = document.querySelectorAll("body, .navbar, .btn, .service-card, .contact-form, footer, .maps iframe");
  elements.forEach(el => {
    el.style.transition = "all 0.35s ease";
  });
}

// =========================
// SECTION SPECIFIC UPDATES
// =========================
function adjustSectionsForTheme(themeName) {
  const cards = document.querySelectorAll(".service-card, .contact-info, .contact-form");
  const maps = document.querySelectorAll(".maps iframe");

  cards.forEach(card => {
    card.style.backgroundColor = themes[themeName]["--card-bg"];
    card.style.color = themes[themeName]["--text-dark"];
  });

  maps.forEach(map => {
    // Optional: adjust map overlay color if needed
    // map.style.filter = themeName === "dark" ? "grayscale(10%) brightness(0.9)" : "grayscale(0%) brightness(1)";
  });
}

// =========================
// EVENT LISTENER
// =========================
themeToggleBtn.addEventListener("click", () => {
  toggleTheme();
  adjustSectionsForTheme(document.body.classList.contains("dark-mode") ? "dark" : "light");
});

// =========================
// INIT
// =========================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  addSmoothTransition();
  adjustSectionsForTheme(document.body.classList.contains("dark-mode") ? "dark" : "light");
});

// =========================
// OPTIONAL: AUTO SWITCH BASED ON SYSTEM
// =========================
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => {
  const savedTheme = localStorage.getItem("pcm-theme");
  if (!savedTheme) {
    applyTheme(e.matches ? "dark" : "light");
    adjustSectionsForTheme(e.matches ? "dark" : "light");
  }
});

// =========================
// ACCESSIBILITY ENHANCEMENTS
// =========================
themeToggleBtn.addEventListener("keyup", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleTheme();
    adjustSectionsForTheme(document.body.classList.contains("dark-mode") ? "dark" : "light");
  }
});
