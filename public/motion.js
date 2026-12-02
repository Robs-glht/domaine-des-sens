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
  .mo-veil img{width:min(200px,44vw);height:auto;clip-path:inset(100% 0 0 0);animation:moLogo 1.3s .2s cubic-bezier(.2,.7,.2,1) forwards}
  .mo-veil p{font:400 12px/1 system-ui,sans-serif;letter-spacing:.32em;text-transform:uppercase;opacity:0;animation:moFade .9s .9s ease forwards}
  .mo-veil i{position:absolute;left:50%;bottom:48px;width:120px;height:1px;margin-left:-60px;background:rgba(255,255,255,.18);overflow:hidden}
  .mo-veil i::after{content:"";position:absolute;inset:0;background:#fff;transform:scaleX(0);transform-origin:left;animation:moBar 1.7s .1s cubic-bezier(.6,0,.2,1) forwards}
  @keyframes moLogo{to{clip-path:inset(0 0 0 0)}}
  @keyframes moFade{to{opacity:.75}}
  @keyframes moBar{to{transform:scaleX(1)}}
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

  /* Intro d'ouverture : une fois par version et par session, jamais dans les aperçus */
  const key = 'dds-intro:' + location.pathname;
  if (framed || sessionStorage.getItem(key)) { start(); return; }
  sessionStorage.setItem(key, '1');
  const veil = document.createElement('div');
  veil.className = 'mo-veil'; veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<img src="/img/DDS_Logotype-blanc-small.png" alt=""><p>Eygalières · Alpilles</p><i></i>';
  document.body.appendChild(veil);
  d.style.overflow = 'hidden';
  let done = false;
  const open = () => {
    if (done) return; done = true;
    veil.classList.add('out'); d.style.overflow = '';
    setTimeout(start, 250);
    setTimeout(() => veil.remove(), 1200);
  };
  veil.addEventListener('click', open);
  setTimeout(open, 1900);
})();
