(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header đổ bóng khi cuộn
  const hdr = $('.hdr');
  const onScroll = () => hdr.classList.toggle('stuck', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Menu di động
  const burger = $('.burger'), nav = $('#nav');
  const closeNav = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach(a => a.addEventListener('click', closeNav));

  // Hiện dần các khối khi cuộn tới
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  // Đếm số ở thanh thống kê
  $$('[data-count]').forEach(el => {
    if (reduce) return;
    const end = +el.dataset.count, suf = el.dataset.suf || '';
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0' + suf;
    setTimeout(() => requestAnimationFrame(tick), 500);
  });

  // Tô sáng mục menu theo vị trí cuộn
  const links = $$('.nav a[href^="#"]:not(.btn)');
  const spy = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) spy.observe(s); });
})();
