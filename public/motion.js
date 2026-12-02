/* Couche d'animation commune aux propositions : intro d'ouverture, apparitions au scroll, parallaxe du visuel d'entrée.
   <script src="/motion.js" data-veil="#0d0d0d" data-hero=".hero>img" defer></script> */
(() => {
  const me = document.currentScript || document.querySelector('script[src$="motion.js"]');
  const veilColor = me?.dataset.veil || '#0d0d0d';
  const heroSel = me?.dataset.hero || '';
  const d = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const framed = self !== top;
  if (reduce) return;
  d.classList.add('mo');

  const css = `
  .mo .rv{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform 1.1s cubic-bezier(.2,.7,.2,1);transition-delay:var(--dl,0ms)}
  .mo .rv.rv-img{transform:none;clip-path:inset(12% 0 0 0);transition:opacity .9s cubic-bezier(.2,.7,.2,1),clip-path 1.3s cubic-bezier(.2,.7,.2,1);transition-delay:var(--dl,0ms)}
  .mo .rv.in{opacity:1;transform:none;clip-path:inset(0 0 0 0)}
  .mo-veil{position:fixed;inset:0;z-index:9999;background:${veilColor};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;color:#fff;cursor:pointer;
    clip-path:inset(0 0 0 0);transition:clip-path 1.1s cubic-bezier(.76,0,.24,1)}
  .mo-veil.out{clip-path:inset(0 0 100% 0)}
  .mo-logo{width:min(240px,52vw);color:#fff;transform-origin:center}
  .mo-logo svg{display:block;width:100%;height:auto}
  .mo-skip{position:absolute;right:24px;bottom:20px;font:400 12px/1 system-ui,sans-serif;color:rgba(255,255,255,.45);letter-spacing:.04em}
  .mo-hero{transform:scale(1.14);transition:transform 2.6s cubic-bezier(.2,.7,.2,1)}
  .mo-hero.go{transform:scale(1)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* Visuel d'entrée : léger dézoom à l'ouverture, puis parallaxe */
  const hero = heroSel ? document.querySelector(heroSel) : null;
  const heroWrap = hero && hero.parentElement;
  if (hero) hero.classList.add('mo-hero');

  /* Éléments qui apparaissent au scroll */
  const skip = 'header, footer, nav, .pbar, .toast, .mo-veil, [data-norv], .cart-drawer';
  const pick = [...document.querySelectorAll('main :is(h1,h2,h3,p,img,article,figure,li,dl,blockquote,address,.btn,.rv-me)')]
    .filter(el => !el.closest(skip) && el !== hero && !el.parentElement.closest('article,figure,li,dl,blockquote,.rv-me,.product,.tile'));
  pick.forEach(el => el.classList.add('rv', ...(el.tagName === 'IMG' || el.tagName === 'FIGURE' ? ['rv-img'] : [])));

  let started = false;
  const io = new IntersectionObserver(entries => {
    const hits = entries.filter(e => e.isIntersecting).map(e => e.target)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    hits.forEach((el, i) => { el.style.setProperty('--dl', Math.min(i * 80, 480) + 'ms'); el.classList.add('in'); io.unobserve(el); });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  const start = () => {
    if (started) return; started = true;
    if (hero) requestAnimationFrame(() => hero.classList.add('go'));
    pick.forEach(el => io.observe(el));
  };

  if (hero && heroWrap) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY, h = heroWrap.offsetHeight;
        if (y < h * 1.2) hero.style.translate = `0 ${y * 0.22}px`;
        ticking = false;
      });
    }, { passive: true });
  }

  /* Intro d'ouverture : le logo animé, une fois par version et par session, jamais dans les aperçus */
  const key = 'dds-intro:' + location.pathname;
  if (framed || sessionStorage.getItem(key) || location.search.includes('nointro')) { start(); return; }
  sessionStorage.setItem(key, '1');
  const veil = document.createElement('div');
  veil.className = 'mo-veil'; veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<div class="mo-logo"></div><span class="mo-skip">Passer</span>';
  document.body.appendChild(veil);
  d.style.overflow = 'hidden';
  let done = false;
  const land = me?.dataset.land ? document.querySelector(me.dataset.land) : null;
  const open = () => {
    if (done) return; done = true;
    d.style.overflow = '';
    const logo = veil.querySelector('.mo-logo');
    if (land && land.getBoundingClientRect().width) {
      // le logo vient se poser à sa place dans la page pendant que le noir s'efface
      const a = logo.getBoundingClientRect(), b = land.getBoundingClientRect();
      const s = b.width / a.width, dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
      land.style.opacity = 0;
      logo.animate([{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 1100, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' });
      veil.animate([{ backgroundColor: getComputedStyle(veil).backgroundColor }, { backgroundColor: 'transparent' }], { duration: 900, delay: 250, easing: 'ease', fill: 'forwards' });
      setTimeout(start, 300);
      setTimeout(() => { land.style.transition = 'none'; land.style.opacity = 1; veil.remove(); }, 1150);
    } else {
      veil.classList.add('out');
      setTimeout(start, 250);
      setTimeout(() => veil.remove(), 1200);
    }
  };
  veil.addEventListener('click', open);
  const boot = () => {
    if (!window.DDSLogo) { setTimeout(open, 1200); return; }
    DDSLogo.mount(veil.querySelector('.mo-logo')).then(L => L.play()).then(() => setTimeout(open, 350), () => open());
  };
  if (window.DDSLogo) boot();
  else { const sc = document.createElement('script'); sc.src = '/logo-anim.js'; sc.onload = boot; sc.onerror = () => open(); document.head.appendChild(sc); }
  setTimeout(open, 6000);
})();
