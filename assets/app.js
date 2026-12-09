// Shared helpers for all portals (theme helpers live in theme.js, loaded in <head>)
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function toast(msg) { const t = $('.toast'); t.textContent = msg; t.style.display = 'block'; clearTimeout(t._h); t._h = setTimeout(() => (t.style.display = 'none'), 3200); }
function openModal(id) { $('#' + id).classList.add('open'); }
function closeModal(el) { el.closest('.modal').classList.remove('open'); }

// Calls /api/<path>. With a body it POSTs JSON. Returns parsed JSON (errors come back as { error }).
async function api(path, body) {
  try {
    const r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
    const data = await r.json().catch(() => ({}));
    if (r.status === 401 && !path.startsWith('auth/') && !signingOut) location.href = '/login';
    return r.ok ? data : { error: data.error || 'Request failed (' + r.status + ')' };
  } catch { return { error: 'Cannot reach the server. Check your connection.' }; }
}

// Auth guard: server session must exist and match this portal's role.
async function guard(role) {
  const u = await api('auth/me');
  if (u.error || u.role !== role) { location.replace('/login?role=' + role); return null; }
  $$('[data-name]').forEach(e => (e.textContent = u.name));
  $$('[data-init]').forEach(e => (e.textContent = u.name[0]));
  userMenu(u);
  return u;
}
let signingOut = false;
// Sign out goes to the landing page; replace() so Back does not reopen the portal.
function logout() { signingOut = true; location.replace('/api/auth/logout'); } // server clears the session and redirects to sign-in

document.addEventListener('click', e => {
  if (e.target.closest('.ham')) $('.side').classList.toggle('open');
  else if (!e.target.closest('.side')) $('.side')?.classList.remove('open');
  if (e.target.classList.contains('modal')) e.target.classList.remove('open');
});


// Sidebar views: each menu item (href="#view") shows the elements whose data-v lists that view.
// Hash-based, so the browser Back button works. #vt (optional) shows the current view's title.
function initViews(VIEWS, home) {
  function show() {
    const v = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : home;
    $$('[data-v]').forEach(e => (e.hidden = !e.dataset.v.split(' ').includes(v)));
    $$('.main .grid:not([data-v])').forEach(g => { const n = [...g.children].filter(c => !c.hidden).length; g.hidden = !n; g.style.gridTemplateColumns = n === 1 ? '1fr' : ''; });
    $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + v));
    $('.side').classList.remove('open');
    if ($('#vt')) $('#vt').textContent = VIEWS[v];
    document.title = VIEWS[v] + ' · Vanguard';
    scrollTo(0, 0);
  }
  addEventListener('hashchange', show); show();
}

// Avatar menu: click the avatar to see account details and sign out
function userMenu(u) {
  const av = $('.top .avatar'); if (!av) return;
  const wrap = document.createElement('div'); wrap.className = 'umenu';
  av.replaceWith(wrap);
  const initials = u.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, '').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const roleName = u.role[0].toUpperCase() + u.role.slice(1);
  wrap.innerHTML = `<button class="acct" aria-haspopup="true" aria-expanded="false" aria-label="Account menu"><span class="av">${esc(initials)}<i class="online"></i></span><span class="meta"><b>${esc(u.name)}</b><small>${esc(roleName)}</small></span><i class="ti ti-chevron-down chev"></i></button>
    <div class="drop" role="menu"><div class="who"><span class="av lg">${esc(initials)}</span><b>${esc(u.name)}</b><span class="sub">${esc(u.email)}</span><span class="tag" style="margin-top:6px">${esc(u.role[0].toUpperCase() + u.role.slice(1))}</span></div>
    <div class="seg" role="group" aria-label="Theme"><button data-theme="light" onclick="setTheme('light')"><i class="ti ti-sun"></i> Light</button><button data-theme="dark" onclick="setTheme('dark')"><i class="ti ti-moon"></i> Dark</button></div>
    <button role="menuitem" class="out" onclick="logout()"><i class="ti ti-logout"></i> Sign out</button></div>`;
  setTheme(getTheme(), false);
  const btn = wrap.firstElementChild;
  btn.onclick = e => { e.stopPropagation(); const o = wrap.classList.toggle('open'); btn.setAttribute('aria-expanded', o); };
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') wrap.classList.remove('open'); });
}

// If a portal is restored from the browser's Back cache after signing out, send the visitor to sign-in.
addEventListener('pageshow', e => { if (e.persisted && document.querySelector('.app')) api('auth/me').then(u => { if (u.error) location.replace('/login'); }); });

// Custom dropdowns: every <select> gets a styled, keyboard-friendly menu.
// The real <select> stays in the page (hidden) so forms, validation and onchange keep working.
function enhanceSelect(sel) {
  if (sel._cs) return; sel._cs = true;
  const w = document.createElement('div'); w.className = 'cselect' + (sel.classList.contains('lang') ? ' cs-lang' : '');
  sel.before(w); w.appendChild(sel); sel.classList.add('cs-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cs-btn'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
  const label = sel.closest('.field')?.querySelector('label'); if (label) { label.onclick = () => btn.focus(); btn.setAttribute('aria-label', label.textContent); } else if (sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
  const list = document.createElement('ul'); list.className = 'cs-list'; list.setAttribute('role', 'listbox');
  w.append(btn, list);
  let hi = 0;
  const render = () => {
    const o = sel.options[sel.selectedIndex];
    btn.innerHTML = `${w.classList.contains('cs-lang') ? '<i class="ti ti-world"></i>' : ''}<span>${esc(o?.dataset.short || o?.text || '')}</span><i class="ti ti-chevron-down cs-chev"></i>`;
    list.innerHTML = [...sel.options].map((o, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel.selectedIndex}" aria-disabled="${o.disabled}">${esc(o.text)}<i class="ti ti-check"></i></li>`).join('');
  };
  const mark = () => $$('li', list).forEach((li, i) => li.classList.toggle('hi', i === hi));
  const open = o => {
    if (o) $$('.cselect.open').forEach(x => x !== w && x.classList.remove('open'));
    w.classList.toggle('open', o); btn.setAttribute('aria-expanded', o);
    if (o) { hi = sel.selectedIndex; mark(); const r = btn.getBoundingClientRect(); w.classList.toggle('up', innerHeight - r.bottom < 240 && r.top > 240); }
  };
  const choose = i => {
    if (sel.options[i].disabled) return;
    sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true })); render(); open(false); btn.focus();
  };
  const move = d => { const n = sel.options.length; for (let k = 1; k <= n; k++) { const j = (hi + d * k + n) % n; if (!sel.options[j].disabled) { hi = j; break; } } mark(); list.children[hi]?.scrollIntoView({ block: 'nearest' }); };
  btn.onclick = () => open(!w.classList.contains('open'));
  list.onclick = e => { const li = e.target.closest('li'); if (li) choose(+li.dataset.i); };
  list.onmousemove = e => { const li = e.target.closest('li'); if (li && li.getAttribute('aria-disabled') !== 'true') { hi = +li.dataset.i; mark(); } };
  w.onkeydown = e => {
    const isOpen = w.classList.contains('open');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!isOpen) open(true); else move(e.key === 'ArrowDown' ? 1 : -1); }
    else if ((e.key === 'Enter' || e.key === ' ') && isOpen) { e.preventDefault(); choose(hi); }
    else if (e.key === 'Escape' && isOpen) { e.stopPropagation(); open(false); btn.focus(); }
    else if (e.key === 'Tab') open(false);
  };
  document.addEventListener('click', e => { if (!w.contains(e.target)) open(false); });
  sel.addEventListener('change', render);
  sel.form?.addEventListener('reset', () => setTimeout(render));
  render();
}
$$('select').forEach(enhanceSelect);
