/* ===== SETTINGS ===== */
const WHATSAPP = '9779847083529'; // your number with country code, no + or spaces
/* ==================== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
/* Moving blurred hero background: list your files from the heroimages/ folder here */
const KINETIC = ['1.jpg','2.jpg','3.jpg','4.jpg'];
(function () {
  const k = $('#kinetic'); if (!k || !KINETIC.length) return;
  for (let r = 0; r < 8; r++) {
    const row = document.createElement('div');
    row.className = 'krow' + (r % 2 ? ' rev' : '');
    row.style.setProperty('--kd', (60 + (r * 7) % 28) + 's');
    const seq = KINETIC.map((_, i) => KINETIC[(i + r * 2) % KINETIC.length]);
    let h = '';
    for (let c = 0; c < 6; c++) h += seq.map(f => `<img src="heroimages/${encodeURI(f)}" alt="">`).join('');
    row.innerHTML = h; k.appendChild(row);
  }
})();
const lb = $('#lb');
$('#grid').onclick = e => {
  const k = e.target.closest('.wk'); if (!k) return;
  $('#lbi').src = k.querySelector('img').src;
  lb.classList.add('open');
};
lb.onclick = e => { if (e.target.id !== 'lbi') lb.classList.remove('open'); };
addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target;
  el.style.transitionDelay = Math.min([...el.parentNode.children].indexOf(el), 5) * 70 + 'ms';
  el.classList.add('in'); io.unobserve(el);
}), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const n = e.target, T = +n.dataset.n, S = n.dataset.s || '', t0 = performance.now(); co.unobserve(n);
  (function f(t) { const p = Math.min((t - t0) / 1500, 1); n.textContent = Math.round(T * (1 - Math.pow(1 - p, 4))) + (p >= 1 ? S : ''); if (p < 1) requestAnimationFrame(f); })(t0);
}), { threshold: .6 });
$$('[data-n]').forEach(n => co.observe(n));
const nav = $('#nav'); let ly = 0;
function onScroll() {
  const y = scrollY;
  $('#bar').style.width = y / (document.documentElement.scrollHeight - innerHeight) * 100 + '%';
  nav.classList.toggle('solid', y > 40); nav.classList.toggle('gone', y > ly && y > 400); ly = y;
  let cur = ''; $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
  $$('#links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
$('#f').onsubmit = e => {
  e.preventDefault(); const d = new FormData(e.target);
  const t = `Hi Sandesh, I'm ${d.get('n')}${d.get('b') ? ' from ' + d.get('b') : ''}.\nI need: ${d.get('w')}.\n${d.get('m') || ''}\nMy WhatsApp: ${d.get('p')}`;
  open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t), '_blank');
};
