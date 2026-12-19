// 1. Mobile menu
const burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
burger?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

// 2. Workshop category filter
document.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
  chip.classList.add('on');
  const f = chip.dataset.f;
  document.querySelectorAll('.ws').forEach(w => w.classList.toggle('hide', f !== 'all' && w.dataset.cat !== f));
}));

// 3. Client-side form validation (the server validates again in PHP)
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your full name (at least 2 characters).',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email, for example anna@mail.com.',
  phone: v => v === '' || /^\+?[0-9 ()-]{7,20}$/.test(v) || 'Use digits, spaces and + only.',
  subject: v => v.trim().length >= 3 || 'Add a short subject.',
  message: v => v.trim().length >= 10 || 'Write at least 10 characters.',
  session: v => v !== '' || 'Choose a date.',
  n: v => (v >= 1 && v <= 8) || 'You can book 1 to 8 seats.'
};
document.querySelectorAll('#regForm, #contactForm').forEach(form => {
  const check = el => {
    const rule = rules[el.name]; if (!rule) return true;
    const res = rule(el.value), msg = el.closest('label')?.querySelector('.err');
    el.classList.toggle('bad', res !== true);
    if (msg) msg.textContent = res === true ? '' : res;
    return res === true;
  };
  form.querySelectorAll('input,select,textarea').forEach(el => el.addEventListener('blur', () => check(el)));
  form.addEventListener('submit', e => {
    let ok = true;
    form.querySelectorAll('input,select,textarea').forEach(el => { if (!check(el)) ok = false; });
    const agree = form.querySelector('[name=agree]');
    if (agree && !agree.checked) { ok = false; agree.focus(); }
    if (!ok) e.preventDefault();
  });
});

// 4. Seats counter: total price preview on booking page
const seats = document.querySelector('[name=n]');
seats?.addEventListener('input', () => { if (+seats.value > 8) seats.value = 8; if (+seats.value < 1) seats.value = 1; });
document.getElementById('toastX')?.addEventListener('click',()=>document.getElementById('toast').classList.add('off'));

// Static demo: after validation passes, save to localStorage instead of MySQL
document.querySelectorAll('#regForm, #contactForm').forEach(form => form.addEventListener('submit', e => {
  if (e.defaultPrevented) return;
  e.preventDefault();
  const key = form.id === 'regForm' ? 'bookings' : 'messages';
  try { const all = JSON.parse(localStorage.getItem(key) || '[]'); all.push({...Object.fromEntries(new FormData(form)), at: new Date().toISOString()}); localStorage.setItem(key, JSON.stringify(all)); } catch (_) {}
  form.hidden = true; document.getElementById('okBox').classList.remove('hidden'); window.scrollTo({top: 0, behavior: 'smooth'});
}));
// Preselect workshop from ?w=ID
const w = new URLSearchParams(location.search).get('w'), sel = document.querySelector('select[name=session]');
if (w && sel) sel.value = w;
