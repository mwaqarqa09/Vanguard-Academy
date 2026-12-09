// Light/dark theme for every page. Loaded in <head> so the saved theme applies before the page paints.
function getTheme() { let t; try { t = localStorage.getItem('vea-theme'); } catch {} return t || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
function setTheme(t, save = true) {
  document.documentElement.dataset.theme = t;
  if (save) try { localStorage.setItem('vea-theme', t); } catch {}
  document.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b.dataset.theme === t));
  document.querySelectorAll('.theme-btn').forEach(b => { b.innerHTML = `<i class="ti ti-${t === 'dark' ? 'sun' : 'moon'}"></i>`; b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); });
}
function toggleTheme() { setTheme(getTheme() === 'dark' ? 'light' : 'dark'); }
document.documentElement.dataset.theme = getTheme();
addEventListener('DOMContentLoaded', () => setTheme(getTheme(), false));

// Ripple effect on button clicks (all pages)
addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn,.theme-btn,.seg button');
  if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), el = document.createElement('span');
  el.className = 'ripple'; el.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(el); setTimeout(() => el.remove(), 650);
});
