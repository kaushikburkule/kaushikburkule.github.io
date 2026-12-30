const root = document.documentElement;
document.getElementById('theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
};
const copy = document.getElementById('copy');
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    copy.textContent = 'Email copied';
  } catch { copy.textContent = copy.dataset.email; }
  setTimeout(() => (copy.textContent = 'Copy email'), 2500);
};
