// Vlog Studio site: the walkthrough stage, typed prompts, shop links and one reveal.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Typing: fills a [data-type] element letter by letter when its parent becomes active.
  const type = (el) => {
    const text = el.dataset.type;
    const box = el.parentElement;
    if (reduce) { el.textContent = text; return; }
    clearInterval(el._t);
    el.textContent = '';
    box.classList.add('is-typing');
    let i = 0;
    el._t = setInterval(() => {
      i += 1;
      el.textContent = text.slice(0, i);
      if (i >= text.length) { clearInterval(el._t); setTimeout(() => box.classList.remove('is-typing'), 3000); }
    }, 16);
  };

  // The stage: four screens, auto-advancing, paused on focus, off-screen or by the button.
  const stage = document.querySelector('[data-stage]');
  if (stage) {
    const tabs = [...stage.querySelectorAll('[role="tab"]')];
    const screens = [...stage.querySelectorAll('[data-screen]')];
    const btn = stage.querySelector('[data-stage-pause]');
    const STEP = 3500;
    stage.style.setProperty('--step', STEP + 'ms');
    const s = { i: 0, seen: false, focus: false, held: reduce, p: 0, last: 0, raf: 0 };

    // One clock moves the line under the tabs and changes the screen, so they always agree.
    // s.p is how much of the current screen is over (0 to 1). Pause keeps it.
    const draw = () => tabs.forEach((t, k) => {
      const p = k < s.i ? 1 : k > s.i ? 0 : s.held && !s.p ? 1 : s.p;
      t.querySelector('i').style.transform = `scaleX(${p})`;
    });
    const tick = (now) => {
      s.p += Math.min(now - s.last, 100) / STEP;
      s.last = now;
      if (s.p >= 1) { show(s.i + 1); return; }
      draw();
      s.raf = requestAnimationFrame(tick);
    };

    const show = (i, moveFocus) => {
      s.i = (i + screens.length) % screens.length;
      tabs.forEach((t, k) => {
        const on = k === s.i;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
      });
      screens.forEach((sc, k) => {
        const on = k === s.i;
        sc.classList.toggle('is-on', on);
        sc.inert = !on;
        if (on) sc.querySelectorAll('[data-type]').forEach(type);
      });
      s.p = 0;
      if (moveFocus) tabs[s.i].focus();
      schedule();
    };
    const running = () => s.seen && !s.focus && !s.held;
    const schedule = () => {
      cancelAnimationFrame(s.raf);
      draw();
      if (running()) { s.last = performance.now(); s.raf = requestAnimationFrame(tick); }
    };
    const sync = () => {
      btn.textContent = s.held ? 'Play' : 'Pause';
      btn.setAttribute('aria-label', s.held ? 'Play the walkthrough' : 'Pause the walkthrough');
      schedule();
    };

    tabs.forEach((t, k) => {
      t.addEventListener('click', () => show(k));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); show(k + 1, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); show(k - 1, true); }
      });
    });
    btn.addEventListener('click', () => { s.held = !s.held; sync(); });
    stage.addEventListener('focusin', (e) => { if (!e.target.closest('[role="tab"], [data-stage-pause]')) { s.focus = true; sync(); } });
    stage.addEventListener('focusout', () => { s.focus = false; sync(); });
    new IntersectionObserver(([e]) => { const was = s.seen; s.seen = e.isIntersecting; if (was === s.seen) return; if (s.seen) show(s.i); else schedule(); }, { threshold: 0.35 }).observe(stage);
    show(0);
    if (s.held) btn.textContent = 'Play';
  }

  // Feature rows and the runs: start their small animations and prompts when they come into view.
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    e.target.querySelectorAll('[data-type]').forEach(type);
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -15% 0px' });
  document.querySelectorAll('.row, .run, [data-reveal]').forEach((el) => io.observe(el));

  // Shop and download links. Fill these in at launch: the Polar checkout link of each pack and the app download.
  // Until a link is set, its button says so instead of going nowhere.
  const LINKS = { pack1: '', pack5: '', pack12: '', pack30: '', download: '' };
  const status = document.querySelector('.plans__status');
  document.querySelectorAll('[data-link]').forEach((a) => {
    const url = LINKS[a.dataset.link];
    if (url) { a.href = url; return; }
    a.setAttribute('aria-disabled', 'true');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (status) status.textContent = 'Vlog Studio is not on sale yet. This opens at launch.';
    });
  });
})();
