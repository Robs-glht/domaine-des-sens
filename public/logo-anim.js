/* Logo animé du Domaine des Sens.
   DDSLogo.mount(el) charge /img/logo-dds.svg dans el et renvoie { svg, play(), breathe() }.
   play() : le sol se trace, le tronc pousse, les feuilles éclosent depuis les branches, les fleurs s'ouvrent, puis les lettres arrivent. */
window.DDSLogo = (() => {
  let cache;
  const load = () => cache || (cache = fetch('/img/logo-dds.svg').then(r => r.text()));
  const ease = { out: 'cubic-bezier(.2,.7,.2,1)', pop: 'cubic-bezier(.34,1.5,.64,1)', grow: 'cubic-bezier(.6,0,.2,1)' };
  const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

  async function mount(el) {
    el.innerHTML = await load();
    const svg = el.querySelector('svg');
    svg.style.overflow = 'visible';
    const parts = [...svg.querySelectorAll('path')].map((p, i) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      p.replaceWith(g); g.appendChild(p);
      g.style.transformBox = 'fill-box';
      return { g, k: p.dataset.k, cx: +p.dataset.cx, cy: +p.dataset.cy, x0: +p.dataset.x0, i };
    });
    const by = (k) => parts.filter(p => p.k === k);
    const hideAll = () => parts.forEach(p => { p.g.style.opacity = 0; });

    function play({ speed = 1 } = {}) {
      const T = (s) => s * 1000 / speed;
      const anims = [];
      const run = (p, frames, delay, dur, easing) => {
        anims.push(p.g.animate(frames, { delay: T(delay), duration: T(dur), easing, fill: 'both' }));
      };
      // Le sol se trace depuis le centre
      by('ground').forEach(p => { p.g.style.transformOrigin = 'center'; p.g.style.opacity = 1;
        run(p, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 0, 0.9, ease.grow); });
      // Le tronc pousse depuis le sol
      by('trunk').forEach(p => { p.g.style.transformOrigin = '50% 100%'; p.g.style.opacity = 1;
        run(p, [{ transform: 'scale(.55,0)', opacity: 0 }, { transform: 'scale(.8,.5)', opacity: 1, offset: .45 }, { transform: 'scale(1,1)', opacity: 1 }], 0.35, 1.1, ease.grow); });
      // Les feuilles éclosent du centre de l'arbre vers l'extérieur
      const ox = 310, oy = 300;
      const leaves = by('leaf'), maxd = Math.max(...leaves.map(p => Math.hypot(p.cx - ox, p.cy - oy)));
      leaves.forEach(p => {
        const d = Math.hypot(p.cx - ox, p.cy - oy) / maxd;
        const ang = Math.atan2(p.cy - oy, p.cx - ox) * 180 / Math.PI;
        p.g.style.transformOrigin = 'center'; p.g.style.opacity = 1;
        run(p, [{ transform: `rotate(${ang > 90 || ang < -90 ? 40 : -40}deg) scale(0)`, opacity: 0 }, { transform: 'rotate(0) scale(1)', opacity: 1 }],
          0.9 + d * 0.85 + rnd(p.i) * 0.15, 0.65, ease.pop);
      });
      // Les fleurs s'ouvrent ensuite
      by('flower').forEach(p => { p.g.style.transformOrigin = 'center'; p.g.style.opacity = 1;
        run(p, [{ transform: 'rotate(-150deg) scale(0)', opacity: 0 }, { transform: 'rotate(0) scale(1)', opacity: 1 }], 1.75 + rnd(p.i + 7) * 0.55, 0.7, ease.pop); });
      // Les lettres
      const letters = (k, start, step, from) => by(k).sort((a, b) => a.x0 - b.x0).forEach((p, j) => {
        p.g.style.opacity = 1;
        run(p, [{ transform: from, opacity: 0 }, { transform: 'none', opacity: 1 }], start + j * step, 0.8, ease.out);
      });
      letters('txt-since', 1.4, 0.035, 'translateY(8px)');
      letters('txt-name', 1.75, 0.05, 'translateY(28px)');
      letters('txt-des', 2.1, 0.05, 'translateY(16px)');
      letters('txt-sens', 2.15, 0.06, 'translateY(28px)');
      letters('txt-place', 2.45, 0.045, 'translateX(-10px)');
      return Promise.all(anims.map(a => a.finished)).then(() => { parts.forEach(p => { p.g.getAnimations().forEach(a => a.cancel()); p.g.style.opacity = 1; }); });
    }

    // Le feuillage respire doucement (utilisé quand le logo reste à l'écran)
    function breathe() {
      [...by('leaf'), ...by('flower')].forEach(p => {
        const a = 2 + rnd(p.i + 3) * 3;
        p.g.style.transformOrigin = 'center';
        p.g.animate([{ transform: `rotate(${-a}deg)` }, { transform: `rotate(${a}deg)` }], { duration: 2600 + rnd(p.i) * 1800, delay: -rnd(p.i + 1) * 3000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
      });
    }
    return { svg, parts, play, breathe, hideAll };
  }
  return { mount, load };
})();
