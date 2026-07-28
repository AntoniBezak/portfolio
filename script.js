const storageKey = 'prototype-theme';
const themeToggle = document.querySelector('[data-theme-toggle]');
const yearNode = document.querySelector('[data-year]');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  localStorage.setItem(storageKey, theme);
}

function getPreferredTheme() {
  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const initialTheme = getPreferredTheme();
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (!localStorage.getItem(storageKey)) {
    applyTheme(event.matches ? 'dark' : 'light');
  }
});
