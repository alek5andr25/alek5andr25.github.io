// Новогодний снег на первом экране (z219 30.11, набросок на выбор Александру). Лёгкий: холст поверх первого экрана,
// 40 снежинок на телефоне и 80 на компьютере; рисует, только пока первый экран виден и вкладка открыта; при «уменьшить движение»
// и экономии трафика не включается.
(() => {
  const hero = document.querySelector('.cut-hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
  const c = document.createElement('canvas');
  c.className = 'sneg'; c.setAttribute('aria-hidden', 'true');
  hero.appendChild(c);
  const ctx = c.getContext('2d');
  let w = 0, h = 0, flakes = [], raf = 0, last = 0, inView = false;
  const kolvo = () => (innerWidth < 700 ? 40 : 80);
  const nova = y => ({ x: Math.random() * w, y: y ?? Math.random() * h, r: .8 + Math.random() * 2.1,
    v: 16 + Math.random() * 30, f: Math.random() * 6.3, a: .35 + Math.random() * .5 });
  function razmer() {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    c.width = Math.round(w * d); c.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.fillStyle = '#fff';
    while (flakes.length < kolvo()) flakes.push(nova());
    flakes.length = kolvo();
  }
  function kadr(t) {
    const dt = Math.min(.05, last ? (t - last) / 1000 : 0); last = t;
    ctx.clearRect(0, 0, w, h);
    for (const s of flakes) {
      s.y += s.v * dt; s.f += dt * .9; s.x += Math.sin(s.f) * 14 * dt;
      if (s.y > h + 4) Object.assign(s, nova(-4));
      ctx.globalAlpha = s.a; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
    }
    raf = requestAnimationFrame(kadr);
  }
  function pusk() {
    const nado = inView && !document.hidden;
    if (nado && !raf) { last = 0; raf = requestAnimationFrame(kadr); }
    if (!nado && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  razmer();
  new ResizeObserver(razmer).observe(hero);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; pusk(); }).observe(hero);
  document.addEventListener('visibilitychange', pusk);
})();
