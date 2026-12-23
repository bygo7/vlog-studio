// Vlog Studio site: the video loops, the walkthrough stage, typed prompts, shop links and one reveal.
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
    new IntersectionObserver(([e]) => { const was = s.seen; s.seen = e.isIntersecting; if (was === s.seen) return; if (s.seen) show(s.i); else schedule(); }, { threshold: 0.25 }).observe(stage);
    show(0);
    if (s.held) btn.textContent = 'Play';
  }

  // The muted loops: they play while they are on the screen. One button holds all loops of a group.
  document.querySelectorAll('[data-loops]').forEach((group) => {
    const vids = [...group.querySelectorAll('[data-loop]')];
    const btn = group.querySelector('[data-loops-pause]');
    const what = vids.length > 1 ? 'the videos' : 'the video';
    const seen = new Set();
    let held = reduce;
    const run = (v) => {
      if (v.controls) return;   // the full vlog, with sound: the person plays it
      if (!held && seen.has(v)) v.play().catch(() => {}); else v.pause();
    };
    const sync = () => {
      btn.textContent = held ? 'Play' : 'Pause';
      btn.setAttribute('aria-label', `${held ? 'Play' : 'Pause'} ${what}`);
      vids.forEach(run);
    };
    const look = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target);
      run(e.target);
    }), { threshold: 0.25 });
    vids.forEach((v) => { v.controls = false; look.observe(v); });
    btn.addEventListener('click', () => { held = !held; sync(); });
    sync();

    const full = group.querySelector('[data-film-full]');
    if (full) full.addEventListener('click', () => {
      const [v] = vids;
      const loop = v.getAttribute('src');
      const box = v.closest('.shot') || v.closest('.film__frame');
      box.classList.add('is-full');
      Object.assign(v, { controls: true, loop: false, muted: false, src: v.dataset.full });
      v.focus();
      v.play().catch(() => {});
      v.addEventListener('ended', () => {
        box.classList.remove('is-full');
        Object.assign(v, { controls: false, loop: true, muted: true, src: loop });
        full.focus({ preventScroll: true });
        run(v);
      }, { once: true });
    });
  });

  // The music and sound track under a video: the line follows the video, and what sounds now is bright.
  document.querySelectorAll('[data-track]').forEach((track) => {
    const v = track.closest('[data-loops]').querySelector('video');
    const music = [...track.querySelectorAll('.track__music span')], sfx = [...track.querySelectorAll('.track__sfx span')];
    const part = (e) => parseFloat(e.style.getPropertyValue('--w'));
    const all = music.reduce((a, e) => a + part(e), 0);
    const draw = () => {
      const p = v.duration ? v.currentTime / v.duration : 0;
      track.style.setProperty('--p', p);
      let from = 0;
      music.forEach((e) => { const to = from + part(e) / all; e.classList.toggle('is-on', p >= from && p < to); from = to; });
      sfx.forEach((e) => { const at = parseFloat(e.style.getPropertyValue('--at')) / 100; e.classList.toggle('is-on', p >= at && p < at + 0.07); });
      if (!v.paused) requestAnimationFrame(draw);
    };
    ['play', 'seeked', 'loadedmetadata'].forEach((n) => v.addEventListener(n, draw));
    draw();
  });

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
