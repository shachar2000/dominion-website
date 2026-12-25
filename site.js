'use strict';
const $ = (s, of = document) => of.querySelector(s), $$ = (s, of = document) => [...of.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, saving = navigator.connection && navigator.connection.saveData;

// The bar gets a ground once the picture is behind it.
const bar = $('.bar'), solid = () => bar.classList.toggle('solid', scrollY > innerHeight * .6);
addEventListener('scroll', solid, { passive: true }); solid();

// Films load when they come near and run only while they are seen.
function run(video, source) { if (!video.src) video.src = source; const p = video.play(); if (p) p.catch(() => {}); }
if (!calm && !saving) {
  const watch = new IntersectionObserver(all => all.forEach(e => e.isIntersecting ? run(e.target, 'assets/video/' + e.target.dataset.src + '.mp4') : e.target.pause()), { rootMargin: '120px' });
  $$('video[data-src]').forEach(v => watch.observe(v));
  const sky = $('.scene video'), tall = matchMedia('(max-aspect-ratio: 1/1)');
  sky.addEventListener('playing', () => sky.classList.add('on'));
  tall.addEventListener('change', () => { sky.classList.remove('on'); sky.removeAttribute('src'); run(sky, tall.matches ? sky.dataset.tall : sky.dataset.wide); });
  new IntersectionObserver(([e]) => e.isIntersecting ? run(sky, tall.matches ? sky.dataset.tall : sky.dataset.wide) : sky.pause()).observe(sky);
}

// Embers from the tear.
(() => {
  const c = $('.scene canvas'); if (calm) return; const g = c.getContext('2d'); let w, h, seen = true, dots = [];
  const born = (d, first) => Object.assign(d, { x: Math.random() * w, y: first ? Math.random() * h : h + 8, r: .6 + Math.random() * 1.8, up: 14 + Math.random() * 40, sway: Math.random() * 6, life: Math.random() });
  const size = () => { const k = Math.min(devicePixelRatio, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * k; c.height = h * k; g.setTransform(k, 0, 0, k, 0, 0); dots = Array.from({ length: Math.min(70, w / 14) }, () => born({}, true)); };
  addEventListener('resize', size); size(); new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = true; last = performance.now(); requestAnimationFrame(draw); } seen = e.isIntersecting; }).observe(c);
  let last = performance.now();
  function draw(now) {
    if (!seen) return; const dt = Math.min(.05, (now - last) / 1000); last = now; g.clearRect(0, 0, w, h); g.fillStyle = '#ffb27a';
    for (const d of dots) { d.y -= d.up * dt; d.x += Math.sin(now / 900 + d.sway) * 12 * dt; if (d.y < h * .1) born(d); g.globalAlpha = Math.min(1, (d.y / h - .1) * 2.4) * (.45 + .4 * Math.sin(now / 260 + d.sway * 9)); g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

// The twelve.
(() => {
  const all = window.FIGHTERS, stage = $('.stage'), rail = $('.rail'), figure = $('.figure'); let now = -1;
  const row = (name, text, word) => `<div><dt>${name}</dt><dd>${text}</dd></div>`;
  all.forEach((f, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', f.name + ', ' + f.year); b.innerHTML = `<img src="assets/img/fighters/${f.id}-face.webp" alt="" width="160" height="160" loading="lazy">${f.year}`; b.onclick = () => show(i); rail.append(b); });
  function show(i, quiet) {
    i = (i + all.length) % all.length; if (i === now) return; now = i; const f = all[i]; figure.src = `assets/img/fighters/${f.id}.webp`; figure.alt = f.name + ' with the ' + f.gun.toLowerCase();
    $('.when').textContent = `${f.place}, ${f.year} · ${f.role[0] + f.role.slice(1).toLowerCase()}`; $('.card h3').textContent = f.name; $('.says').textContent = f.text; $('.gun img').src = `assets/img/weapons/${f.art}.webp`; $('.gun span').textContent = f.gun;
    $('.stats').innerHTML = ['Damage', 'Range', 'Speed', 'Toughness'].map((n, k) => `<div><dt>${n}</dt><dd style="--v:${f.stats[k] * 10}%" aria-label="${f.stats[k]} of 10"></dd></div>`).join('');
    $('.powers').innerHTML = row(f.habit[0], f.habit[1]) + row(f.skill[0], f.skill[1]) + row(f.power[0], f.power[1]);
    $$('button', rail).forEach((b, k) => b.setAttribute('aria-pressed', k === i)); if (quiet) return;
    const b = rail.children[i]; rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap'); new Image().src = `assets/img/fighters/${all[(i + 1) % all.length].id}.webp`;
  }
  rail.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); show(now + d); rail.children[now].focus(); } });
  let from = null; stage.addEventListener('touchstart', e => from = [e.touches[0].clientX, e.touches[0].clientY], { passive: true });
  stage.addEventListener('touchend', e => { if (!from) return; const x = e.changedTouches[0].clientX - from[0], y = e.changedTouches[0].clientY - from[1]; from = null; if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.6) show(now + (x < 0 ? 1 : -1)); }, { passive: true });
  show(1, true);
})();

// Strongholds: the one you point at gets the room.
(() => { const all = $$('.fronts article'), open = a => all.forEach(x => x.classList.toggle('open', x === a)); all.forEach(a => ['pointerenter', 'focus', 'click'].forEach(e => a.addEventListener(e, () => open(a)))); open(all[1]); })();

// The clock: eight pictures of one place, blended.
(() => {
  const hours = [5.6, 6.6, 9, 13, 17.2, 18.6, 19.7, 23], sky = $('.sky'), slider = $('#hour'), out = $('.clock output'), wet = $('[data-rain]'); let rain = null, loaded = false;
  const pictures = hours.map(h => { const i = new Image(); i.alt = ''; i.dataset.src = `assets/img/day/${h}.webp`; sky.append(i); return i; });
  function set() {
    const v = +slider.value, a = Math.min(6, Math.floor(v)), t = v - a, h = hours[a] + (hours[a + 1] - hours[a]) * t, m = Math.round(h * 60 / 5) * 5; out.textContent = String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    pictures.forEach((p, i) => p.style.opacity = i === a ? 1 : i === a + 1 ? t : 0);
  }
  const load = () => { if (loaded) return; loaded = true; pictures.forEach(p => p.src = p.dataset.src); };
  new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { load(); me.disconnect(); } }, { rootMargin: '600px' }).observe(sky);
  slider.addEventListener('input', set); set();
  wet.onclick = () => { const on = wet.getAttribute('aria-pressed') !== 'true'; wet.setAttribute('aria-pressed', on); if (!rain) { rain = new Image(); rain.alt = ''; rain.src = 'assets/img/day/storm.webp'; sky.append(rain); } rain.style.transition = 'opacity .8s'; requestAnimationFrame(() => requestAnimationFrame(() => rain.style.opacity = on ? 1 : 0)); };
  slider.addEventListener('input', () => { if (rain && wet.getAttribute('aria-pressed') === 'true') wet.click(); });
})();

// The trailer.
(() => { const box = $('.trailer'), film = $('video', box); $('[data-trailer]').onclick = () => { if (!film.src) film.src = film.dataset.film; box.showModal(); film.currentTime = 0; film.play().catch(() => {}); }; $('[data-close]').onclick = () => box.close(); box.addEventListener('close', () => film.pause()); box.addEventListener('click', e => { if (e.target === box) box.close(); }); })();
