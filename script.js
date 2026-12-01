(() => {
  'use strict';
  const C = window.INVITE || {};
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Build the two cover panels from one template (so markup isn't duplicated)
  const card = $('#card'), tpl = $('#cover-tpl');
  ['left', 'right'].forEach(side => {
    const p = document.createElement('div');
    p.className = 'panel ' + side;
    p.setAttribute('aria-hidden', 'true');
    p.innerHTML = '<div class="front"></div><div class="back"></div>';
    p.firstChild.appendChild(tpl.content.cloneNode(true));
    card.appendChild(p);
  });

  // 2. Bind config text
  document.querySelectorAll('[data-k]').forEach(el => { el.textContent = C[el.dataset.k] ?? ''; });
  const ini = n => (String(n || '').replace(/[\[\]_\s]/g, '')[0] || '•').toUpperCase();
  $('#ini-g').textContent = ini(C.groomName); $('#ini-b').textContent = ini(C.brideName);
  document.title = `${C.groomName || ''} & ${C.brideName || ''} · Engagement Invitation`;

  // 3. Google Maps
  const hasLink = C.googleMapsLink && !/^\[/.test(C.googleMapsLink);
  $('#map').href = hasLink ? C.googleMapsLink
    : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${C.venueName || ''} ${C.venueAddress || ''}`.trim());

  // 4. Petals
  function startPetals() {
    if (reduce) return;
    const box = $('#petals'), cols = [['#F8DDE3', '#F4B8C8'], ['#F9D9CB', '#F5C3AA'], ['#ffffff', '#F8DDE3']];
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('span'), c = cols[i % 3], s = 10 + Math.random() * 14;
      el.className = 'petal';
      el.style.cssText = `--x:${Math.random() * 100}%;--s:${s.toFixed(1)}px;--t:${(9 + Math.random() * 8).toFixed(1)}s;--d:${(-Math.random() * 6).toFixed(1)}s;--dr:${(Math.random() * 120 - 60).toFixed(0)}px;--c1:${c[0]};--c2:${c[1]}`;
      box.appendChild(el);
    }
  }
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  // 5. Open invitation (guarded against repeat clicks)
  let opening = false;
  const openBtn = $('#open');
  openBtn.addEventListener('click', () => {
    if (opening) return;
    opening = true; openBtn.disabled = true;
    card.classList.add('open'); startPetals();
    setTimeout(() => {
      card.classList.add('done');
      document.body.classList.remove('locked');
    }, reduce ? 300 : 1900);
  });

  // 6. Countdown
  const target = Date.parse(C.countdownISO), pad = n => String(n).padStart(2, '0');
  const set = (d, h, m, s) => { $('#cd-d').textContent = d; $('#cd-h').textContent = h; $('#cd-m').textContent = m; $('#cd-s').textContent = s; };
  let timer;
  function tick() {
    if (isNaN(target)) { set('--', '--', '--', '--'); $('#cd-note').textContent = 'Set countdownISO in config.js'; clearInterval(timer); return; }
    const ms = Math.max(0, target - Date.now()), t = Math.floor(ms / 1000);
    set(Math.floor(t / 86400), pad(Math.floor(t % 86400 / 3600)), pad(Math.floor(t % 3600 / 60)), pad(t % 60));
    if (ms === 0) { clearInterval(timer); $('#cd-note').textContent = 'The celebration has begun! 🌸'; }
  }
  tick(); timer = setInterval(tick, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

  // 7. Gallery (2–3 photos, lazy, graceful placeholders)
  const gal = $('#gallery');
  (C.photos || []).slice(0, 3).forEach(p => {
    const f = document.createElement('figure'), img = new Image();
    f.className = 'frame'; img.loading = 'lazy'; img.decoding = 'async'; img.alt = p.alt || ''; img.src = p.src;
    img.width = 400; img.height = 500;
    img.onerror = () => { img.remove(); f.classList.add('empty'); f.setAttribute('role', 'img'); f.setAttribute('aria-label', p.alt || 'Photo placeholder'); };
    f.appendChild(img); gal.appendChild(f);
  });

  // 8. Music (opt-in only)
  const mb = $('#music'), audio = new Audio();
  audio.loop = true; audio.preload = 'none'; audio.src = C.music || '';
  const unavailable = () => { mb.disabled = true; mb.title = 'Music file not found'; mb.setAttribute('aria-label', 'Music unavailable'); };
  const state = on => { mb.setAttribute('aria-pressed', on); mb.setAttribute('aria-label', on ? 'Pause background music' : 'Play background music'); mb.title = on ? 'Pause music' : 'Play music'; };
  audio.addEventListener('error', unavailable);
  mb.addEventListener('click', () => {
    if (audio.paused) audio.play().then(() => state(true)).catch(unavailable);
    else { audio.pause(); state(false); }
  });

  // 9. Scroll reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    items.forEach(i => io.observe(i));
  } else items.forEach(i => i.classList.add('in'));
})();
