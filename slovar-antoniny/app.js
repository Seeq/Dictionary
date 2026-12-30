{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const list = [...WORDS].sort((a, b) => a.word.localeCompare(b.word, 'ru'));

// Первый экран: прыгающие буквы, звёзды, буквы из книги
$$('[data-pop]').forEach((el, k) => {
  const words = el.textContent.split(' ');
  let i = 0;
  el.innerHTML = words.map(w => `<span style="display:inline-block;white-space:nowrap">${[...w].map(c =>
    `<i style="--a:${[-5, 3, -2, 5, -4, 2][i % 6]}deg;--d:${(k * 1.4 + i++ * .09).toFixed(2)}s">${esc(c)}</i>`).join('')}</span>`).join(' ');
});
$('#stars').innerHTML = Array.from({ length: 80 }, (_, i) =>
  `<circle ${i % 4 ? '' : `class="t" style="animation-delay:-${i % 7 * .5}s"`} cx="${(i * 61.8 + 7) % 100}%" cy="${(i * 37.3 + 3) % 100}%" r="${i % 9 ? 1.3 : 2.8}" fill="${i % 5 ? '#fff' : '#ffd76a'}"/>`).join('');
$$('.abc b').forEach((b, i) => b.style.cssText = `--i:${i};--c:${['#ffd05c', '#ff9db5', '#7fd6c2', '#fff3d9', '#ff8a6b', '#8fc7f2'][i]};--x:${[-120, 95, -45, 135, 35, -85][i]}px;--o:${[-50, 40, 25, 70, -30, -65][i]}deg`);
$('#pal').onclick = () => { const p = $('#pal'); p.classList.remove('yay'); void p.offsetWidth; p.classList.add('yay'); setTimeout(() => p.classList.remove('yay'), 1800); };

// Дождь из котиков: картинки cats/01.webp … cats/NN.webp
const SLOW = .6; // скорость дождя: 1 обычная, меньше значит медленнее
const CATS = 30, pics = [];
const loadCats = () => { if (!pics.length) for (let i = 1; i <= CATS; i++) { const im = new Image; im.src = `cats/${String(i).padStart(2, '0')}.webp`; pics.push(im); } };
addEventListener('load', () => setTimeout(loadCats, 1200));
const sky = $('#cats'), sx = sky.getContext('2d');
let drops = [], queue = 0, bag = [], wait = 0, last = 0, rainId = 0;
const nextPic = () => { // каждый котик выпадает по разу, прежде чем повториться
  bag = bag.length ? bag : pics.filter(p => p.complete && p.naturalWidth);
  return bag.length ? bag.splice(Math.floor(Math.random() * bag.length), 1)[0] : null;
};
const rain = t => {
  const dt = Math.min(.034, (t - last) / 1000 || 0) * SLOW, W = innerWidth, H = innerHeight, D = Math.min(2, devicePixelRatio || 1);
  last = t;
  if (sky.width !== Math.round(W * D) || sky.height !== Math.round(H * D)) { sky.width = Math.round(W * D); sky.height = Math.round(H * D); }
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, sky.width, sky.height);
  wait -= dt;
  if (queue > 0 && wait <= 0) {
    const im = nextPic();
    if (im) {
      const size = Math.min(W * .34, 190) * (.65 + Math.random() * .6), k = size / Math.max(im.naturalWidth, im.naturalHeight);
      const soft = calm.matches;
      drops.push({ im, w: im.naturalWidth * k, h: im.naturalHeight * k, x: Math.random() * W, y: -size, vx: soft ? 0 : (Math.random() - .5) * 120, vy: 120 + Math.random() * 220, a: soft ? 0 : (Math.random() - .5) * 1.2, va: soft ? 0 : (Math.random() - .5) * 4, sq: 0, hops: soft ? 0 : 1 + Math.round(Math.random()), g: soft ? 0 : 1100 });
      queue--;
    } else if (pics.every(p => p.complete)) queue = 0;
    wait = .11;
  }
  for (const d of drops) {
    d.vy += d.g * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.a += d.va * dt; d.sq = Math.max(0, d.sq - dt * 4);
    const floor = H - d.h * .42;
    if (d.hops && d.vy > 0 && d.y > floor) { d.y = floor; d.vy *= -.55; d.va *= -.8; d.sq = 1; d.hops--; }
    const s = Math.sin(d.sq * Math.PI) * .28, v = Math.min(.12, Math.abs(d.vy) / 9000);
    sx.setTransform(D, 0, 0, D, d.x * D, d.y * D);
    sx.scale(1 + s - v, 1 - s + v); sx.rotate(d.a);
    sx.drawImage(d.im, -d.w / 2, -d.h / 2, d.w, d.h);
  }
  drops = drops.filter(d => d.y < H + d.h + d.w);
  $('#rain').classList.toggle('go', queue > 0);
  if (queue > 0 || drops.length) rainId = requestAnimationFrame(rain); else { rainId = 0; sky.hidden = true; }
};
$('#rain').onclick = () => {
  loadCats();
  queue = Math.min(90, queue + 45);
  $('#pal').click();
  if (!rainId) { sky.hidden = false; last = performance.now(); rainId = requestAnimationFrame(rain); }
};

// Список слов
$('#grid').innerHTML = list.map((w, i) => `<li><a href="#${esc(w.id)}" style="--c:${esc(w.color)};--a:${[-1.4, 1.1, -.7, 1.6][i % 4]}deg"><span class="pic"><img src="${esc(w.img)}" alt="${esc(w.word)}" width="1000" height="1000" loading="lazy"></span></a></li>`).join('');

// Карточки
const view = $('#view'), track = $('#track');
track.innerHTML = list.map(w => `<article class="slide" style="--c:${esc(w.color)}"><div class="in"><div class="art"><img src="${esc(w.img)}" alt="${esc(w.word)}" loading="lazy"></div><div class="txt"><h3>${esc(w.word)}</h3>${w.real ? `<p class="lab">Что это значит</p><p class="real">${esc(w.real)}</p>` : ''}${w.text ? `<p class="def">${esc(w.text)}</p>` : ''}</div></div></article>`).join('');
const slides = $$('.slide');
let cur = -1, y = 0, back = null;
const mark = i => {
  if (i === cur) return;
  slides[cur]?.classList.remove('on');
  cur = i;
  slides[i].classList.add('on');
  $('#num').textContent = `${i + 1} из ${list.length}`;
  $('#prev').disabled = $('#next').disabled = list.length < 2;
};
const go = (i, smooth) => track.scrollTo({ left: i * track.clientWidth, behavior: smooth && !calm.matches ? 'smooth' : 'instant' });
const step = d => { const i = (cur + d + list.length) % list.length; go(i, Math.abs(i - cur) === 1); };
track.addEventListener('scroll', () => {
  if (view.hidden || !track.clientWidth) return;
  const i = Math.min(list.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
  if (i !== cur) { mark(i); history.replaceState(null, '', '#' + list[i].id); }
}, { passive: true });
const ro = new ResizeObserver(() => { if (!view.hidden && cur >= 0) go(cur); });
ro.observe(track);

const show = i => {
  if (view.hidden) {
    y = scrollY; back = document.activeElement;
    view.hidden = false; $('#home').inert = true; document.documentElement.style.overflow = 'hidden';
    cur = -1; track.focus({ preventScroll: true });
  }
  mark(i); go(i);
};
const hide = () => {
  if (view.hidden) return;
  slides[cur]?.classList.remove('on');
  view.hidden = true; $('#home').inert = false; document.documentElement.style.overflow = '';
  scrollTo({ top: y, behavior: 'instant' }); back?.focus?.({ preventScroll: true });
};

// Гиперпрыжок между списком и словом
const cv = $('#warp'), cx = cv.getContext('2d');
let raf = 0;
const warp = mid => {
  if (calm.matches) return mid();
  cancelAnimationFrame(raf);
  const W = cv.width = innerWidth, H = cv.height = innerHeight, R = Math.hypot(W, H) / 2, T = 720;
  const s = Array.from({ length: 90 }, (_, i) => ({ a: i * 2.399, r: Math.random(), w: 2 + Math.random() * 5, c: ['#fff3d9', '#ffd05c', '#ff9db5', '#7fd6c2'][i % 4] }));
  let t0 = 0, done = false;
  cv.hidden = false;
  const f = t => {
    t0 ||= t;
    const p = Math.min(1, (t - t0) / T), hole = p > .5 ? (p - .5) * 2 : 0;
    cx.globalCompositeOperation = 'source-over';
    cx.clearRect(0, 0, W, H);
    cx.globalAlpha = Math.min(1, p * 3.2); cx.fillStyle = '#1a0b4d'; cx.fillRect(0, 0, W, H);
    cx.globalAlpha = 1; cx.lineCap = 'round';
    for (const k of s) {
      const a = ((k.r + p * 1.7) % 1) ** 2 * R + 20, b = a + 30 + p * R * .45;
      cx.strokeStyle = k.c; cx.lineWidth = k.w; cx.beginPath();
      cx.moveTo(W / 2 + Math.cos(k.a) * a, H / 2 + Math.sin(k.a) * a); cx.lineTo(W / 2 + Math.cos(k.a) * b, H / 2 + Math.sin(k.a) * b); cx.stroke();
    }
    if (p >= .5 && !done) { done = true; mid(); }
    if (hole) { cx.globalCompositeOperation = 'destination-out'; cx.beginPath(); cx.arc(W / 2, H / 2, hole ** 2 * R * 1.1, 0, 7); cx.fill(); }
    if (p < 1) raf = requestAnimationFrame(f); else cv.hidden = true;
  };
  raf = requestAnimationFrame(f);
};

const route = first => {
  const i = list.findIndex(w => '#' + w.id === location.hash);
  if (i < 0) { hide(); return; }
  if (!view.hidden && i === cur) return;
  first === true ? show(i) : warp(() => show(i));
};
addEventListener('hashchange', route);
$('#close').onclick = () => { location.hash = 'all'; };
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
const glide = top => scrollTo({ top, behavior: calm.matches ? 'instant' : 'smooth' });
$('#up').onclick = e => { e.preventDefault(); glide(0); };
addEventListener('keydown', e => {
  if (view.hidden) return;
  if (e.key === 'Escape') location.hash = 'all';
  if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
});
route(true);
}
