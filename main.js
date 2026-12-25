// Dark mode: follows the visitor's system setting until they press the button.
const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

setTheme(localStorage.getItem('theme') ||
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  setTheme(next);
});

// The address is assembled here so that it is not in the HTML for spam bots.
document.querySelectorAll('.email').forEach((link) => {
  link.href = `mailto:${link.dataset.user}@${link.dataset.host}`;
});
