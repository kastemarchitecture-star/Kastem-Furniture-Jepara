// Menu HP
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
const setDrawer = (open) => {
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('no-scroll', open);
};
burger.addEventListener('click', () => setDrawer(true));
document.getElementById('drawerClose').addEventListener('click', () => setDrawer(false));
drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });

// Form -> pesan WhatsApp (tidak ada data yang disimpan)
const WA = '6282147777570';
const nilai = (g) => {
  const teks = g.querySelector('.f-in');
  if (teks) return teks.value.trim();
  return [...g.querySelectorAll('input:checked')].map(i => i.value).join(', ');
};
const susun = (form) => {
  const baris = [...form.querySelectorAll('.f-group')]
    .map(g => [g.dataset.label.replace(/[?]$/, ''), nilai(g)])
    .filter(([, v]) => v)
    .map(([l, v]) => `${l}: ${v}`);
  return [form.dataset.title, ...(baris.length ? ['', ...baris] : [])].join('\n');
};
const wajib = (g) => g.hasAttribute('data-req') || !!g.querySelector('[data-req]');
const setErr = (g, salah) => {
  g.querySelector('.f-err')?.remove();
  const el = g.querySelector('.f-in');
  if (el) { el.setAttribute('aria-invalid', String(salah)); el.removeAttribute('aria-describedby'); }
  if (!salah) return;
  const p = document.createElement('p');
  p.className = 'f-err';
  p.id = 'err-' + (el ? el.id : g.querySelector('input').name);
  p.textContent = el ? `${g.dataset.label} perlu diisi.` : `Pilih ${g.dataset.label.toLowerCase()} dulu.`;
  g.append(p);
  if (el) el.setAttribute('aria-describedby', p.id);
};
document.querySelectorAll('.wa-form').forEach(form => {
  const bubble = form.querySelector('.chat-bubble');
  const segarkan = () => { bubble.textContent = susun(form); };
  form.addEventListener('input', (e) => {
    segarkan();
    const g = e.target.closest('.f-group');
    if (g && g.querySelector('.f-err') && nilai(g)) setErr(g, false);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const kosong = [...form.querySelectorAll('.f-group')].filter(g => {
      const salah = wajib(g) && !nilai(g);
      setErr(g, salah);
      return salah;
    });
    if (kosong.length) {
      const f = kosong[0].querySelector('input,textarea');
      f.focus({ preventScroll: true });
      kosong[0].scrollIntoView({ block: 'center' });
      return;
    }
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(susun(form))}`, '_blank', 'noopener');
  });
  segarkan();
});

// Pilihan pengrajin / desainer
const tabs = [...document.querySelectorAll('[role=tab]')];
if (tabs.length) {
  const pilih = (tab, fokus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (fokus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { pilih(t); history.replaceState(null, '', '#' + t.id.slice(2)); });
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') pilih(tabs[(i + 1) % tabs.length], true);
    });
  });
  const dariHash = () => {
    const t = document.getElementById('t-' + location.hash.slice(1));
    if (t) { pilih(t); document.getElementById('daftar').scrollIntoView(); }
  };
  document.querySelectorAll('a[href="#pengrajin"],a[href="#desainer"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    history.replaceState(null, '', a.getAttribute('href'));
    dariHash();
  }));
  window.addEventListener('hashchange', dariHash);
  dariHash();
}
