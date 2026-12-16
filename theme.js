const themeToggle = document.getElementById('themeToggle');

function applyTheme(mode) {
  document.body.classList.remove('bg_dark', 'bg_light');
  document.body.classList.add(mode === 'light' ? 'bg_light' : 'bg_dark');
  themeToggle.textContent = mode === 'light' ? 'Dark Theme' : 'Light Theme';
}

let savedTheme = 'dark';
try {
  savedTheme = localStorage.getItem('theme') || 'dark';
} catch (e) {}

applyTheme(savedTheme);

themeToggle.addEventListener('click', function () {
  const next = document.body.classList.contains('bg_light') ? 'dark' : 'light';
  applyTheme(next);
  try {
    localStorage.setItem('theme', next);
  } catch (e) {}
});