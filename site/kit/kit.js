/* Shared behaviour of the three styles. Classic script on purpose: every page must also work when it is opened by double-click.
   Content lives in content.js, looks live in a.css / b.css / c.css. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const qs = new URLSearchParams(location.search);
  const safeState = (...a) => { try { history.replaceState(...a); } catch (e) { } };   // some viewers refuse it
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ramp = (p, a, b) => a === b ? (p >= b ? 1 : 0) : clamp((p - a) / (b - a)), ease = t => t * t * (3 - 2 * t);
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const k in attrs) { const v = attrs[k]; if (v == null || v === false) continue; if (k === 'class') n.className = v; else if (k === 'html') n.innerHTML = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v); } kids.flat().forEach(c => c != null && n.append(c)); return n; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ROOT = document.documentElement;
  const still = qs.has('still') || qs.has('hold');                     // measuring mode: nothing waits for a scroll
  if (still) ROOT.classList.add('still');
  const NF = window.NF = { $, $$, el, clamp, ramp, ease, calm, qs };

  /* ---------- words ---------- */
  const C = window.NF_CONTENT, CFG = window.NF_CONFIG || {};
  let lang = qs.get('lang') || store.get('nf-lang') || 'en'; if (lang !== 'zh') lang = 'en';
  const t = NF.t = k => { const v = C.t[k]; if (!v) { console.error('missing text: ' + k); return k; } return lang === 'zh' ? v[1] : v[0]; };
  function speak(root = document) {
    ROOT.lang = lang === 'zh' ? 'zh-Hant' : 'en'; ROOT.classList.toggle('zh', lang === 'zh');
    $$('[data-t]', root).forEach(n => { n.innerHTML = t(n.dataset.t); });
    $$('[data-ta]', root).forEach(n => n.dataset.ta.split(',').forEach(p => { const [a, k] = p.split(':'); n.setAttribute(a, t(k)); }));
    $$('[data-lang]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (document.body.dataset.title) document.title = t(document.body.dataset.title);
  }
  NF.setLang = l => { lang = l; store.set('nf-lang', l); speak(); listeners.lang.forEach(f => f()); measure(); };
  const listeners = { lang: [], resize: [] };
  NF.onLang = f => listeners.lang.push(f);

  /* ---------- his father's lettering, as vectors ---------- */
  NF.mark = (words, gap = 52) => {
    const L = window.NF_LETTERS; let x = 0, d = '';
    words.split(' ').forEach((w, i) => { if (i) x += gap; const o = L[w]; d += `<g transform="translate(${x} 0)">${o.d.map(p => `<path d="${p}"/>`).join('')}</g>`; x += o.w; });
    return `<svg viewBox="-3 -106 ${(x + 6).toFixed(0)} 112" fill="currentColor" fill-rule="evenodd" aria-hidden="true" focusable="false">${d}</svg>`;
  };
  NF.card = () => { const c = window.NF_LETTERS.card; return `<svg viewBox="84 36 956 476" fill="currentColor" fill-rule="evenodd" aria-hidden="true" focusable="false">${c.d.map(p => `<path d="${p}"/>`).join('')}</svg>`; };

  /* ---------- frame sequences (packs are plain scripts, so they load from a folder as well as from a server) ---------- */
  const SEQ = {};
  window.NFSEQ = (id, m, frames) => { const s = seq(id); s.n = m.n; s.w = m.w; s.h = m.h; for (const i in frames) s.src[i] = frames[i]; s.parts[m.part] = true; s.ready.forEach(f => f(m.part)); };
  const BASE = (document.currentScript.src || '').replace(/kit\/kit\.js.*$/, ''); NF.base = BASE;
  function seq(id) { return SEQ[id] || (SEQ[id] = { id, n: 0, w: 0, h: 0, src: {}, bmp: new Map(), busy: new Set(), parts: [], asked: [], ready: [], around: 0 }); }
  function pack(s, part) { if (s.asked[part]) return; s.asked[part] = true; const j = document.createElement('script'); j.async = true; j.src = `${BASE}assets/seq/${s.id}-${part}.js`; j.onerror = () => console.error('frames missing: ' + j.src); document.head.append(j); }
  function load(s) { pack(s, 0); if (s.parts[0]) pack(s, 1); else s.ready.push(p => { if (p === 0) pack(s, 1); }); }
  const toBlob = b => { const r = atob(b), a = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return new Blob([a], { type: 'image/webp' }); };
  function decode(s, i, done) {
    if (s.bmp.has(i) || s.busy.has(i) || !s.src[i]) return; s.busy.add(i);
    createImageBitmap(toBlob(s.src[i])).then(b => { s.busy.delete(i); s.bmp.set(i, b); done(); }, () => s.busy.delete(i));
  }
  const KEY = i => i % 8 === 0;
  function tend(s, pos, dir, done) {   // keep the frames around the current one decoded, every 8th always, drop the rest
    const c = Math.round(pos), want = []; for (let d = 0; d <= 12; d++) { want.push(c + d * dir); if (d <= 5) want.push(c - d * dir); }
    let room = 5 - s.busy.size; for (const i of want) { if (room <= 0) break; if (i >= 0 && i < s.n && s.src[i] && !s.bmp.has(i) && !s.busy.has(i)) { decode(s, i, done); room--; } }
    if (room > 0) for (let i = 0; i < s.n && room > 0; i += 8) if (s.src[i] && !s.bmp.has(i) && !s.busy.has(i)) { decode(s, i, done); room--; }
    for (const [i, b] of s.bmp) if (!KEY(i) && i !== s.n - 1 && (i < c - 14 || i > c + 14)) { b.close(); s.bmp.delete(i); }
  }
  function letGo(s) { for (const [i, b] of s.bmp) if (i !== 0) { b.close(); s.bmp.delete(i); } }
  const nearest = (s, i) => { if (s.bmp.has(i)) return i; for (let d = 1; d < s.n; d++) { if (s.bmp.has(i - d)) return i - d; if (s.bmp.has(i + d)) return i + d; } return -1; };

  /* ---------- scenes: a tall section with a stage that stays on screen while the page scrolls ---------- */
  const scenes = [], hooks = {}; NF.scene = (name, f) => { hooks[name] = f; };
  const holds = {}; (qs.get('hold') || '').split(',').filter(Boolean).forEach(x => { const [n, v] = x.split(':'); holds[n] = +v; });
  const tall = () => innerWidth / innerHeight < .8;
  class Scene {
    constructor(sec) {
      this.sec = sec; this.name = sec.dataset.scene; this.stage = $('.stage', sec); this.p = 0; this.shown = -1; this.on = false;
      this.layers = $$('[data-at]', sec).map(n => ({ n, a: n.dataset.at.split(' ').map(Number), dy: +(n.dataset.dy || 26) }));
      this.cv = $('canvas[data-seq]', sec); this.key = this.cv && this.cv.dataset.seq; this.map = (this.cv && this.cv.dataset.map || '0 0 1 1').split(' ').map(Number); this.pos = 0; this.goal = 0; this.dir = 1; this.mix = !!this.cv && 'mix' in this.cv.dataset;
      this.title = $('canvas[data-title]', sec); this.hold = this.name in holds ? holds[this.name] : ('*' in holds ? holds['*'] : (still ? 0 : null));
      if (this.hold != null) { sec.style.height = '100svh'; sec.classList.add('held'); }
    }
    pick() {   // landscape or portrait set
      if (!this.cv) return; const v = tall() ? 'p' : 'l'; if (v === this.v) return; this.v = v; if (this.s) letGo(this.s);
      this.s = seq(`${this.key}-${v}`); this.m = this.title ? seq(`${this.key}-${v}m`) : null; this.drawn = null; this.ctx = null;
      [this.s, this.m].forEach(s => s && !s.wired && (s.wired = true, s.ready.push(() => kick())));
    }
    near(d) { if (!this.cv) return; if (d && !this.on) { this.on = true; load(this.s); if (this.m) load(this.m); } }
    frame(p) { const m = this.map; for (let i = 0; i + 3 < m.length; i += 2) if (p <= m[i + 2] || i + 4 >= m.length) return m[i + 1] + (m[i + 3] - m[i + 1]) * ramp(p, m[i], m[i + 2]); return 1; }
    tick(y, vh, dt) {
      const span = this.h - vh, p = this.hold != null ? this.hold : clamp((y - this.top) / (span || 1)); const dist = y + vh < this.top ? this.top - y - vh : y > this.top + this.h ? y - this.top - this.h : 0;
      if (dist < vh * 2.2 || still) this.near(true); let live = false; const seen = dist < vh * .1 || still;
      if (this.cv && this.s && this.s.n) {
        const s = this.s; let goal = this.frame(p) * (s.n - 1);
        if (this.cv.dataset.intro && this.hold == null && !calm) { const T = performance.now(); if (!this.t0 && s.bmp.size > 3) this.t0 = T; const k = this.t0 ? clamp((T - this.t0) / this.cv.dataset.intro) : 0; goal *= 1 - Math.pow(1 - k, 1.35); live = k < 1; }   // the first screen moves by itself once, then the scroll takes over
         if (goal !== this.goal) this.dir = goal >= this.goal ? 1 : -1; this.goal = goal;
        if (this.hold != null || !seen) this.pos = goal; else { const d = goal - this.pos; this.pos = Math.abs(d) < .02 ? goal : this.pos + d * (1 - Math.exp(-dt / 85)); live = live || this.pos !== goal; }
        if (dist < vh * 1.2 || still) { tend(s, this.pos, this.dir, kick); if (this.m && this.m.n) tend(this.m, this.pos, this.dir, kick); } else if (dist > vh * 3 && s.bmp.size > 1) { letGo(s); if (this.m) letGo(this.m); }
        if (seen) this.paint();
      }
      if (seen || this.shown < 0 || p !== this.p) { this.p = p; this.shown = 1; this.stage.style.setProperty('--p', p.toFixed(4)); const away = still || this.hold != null ? 1 : clamp(((this.top + this.h - y) / vh - .55) / .3); this.layers.forEach(l => this.layer(l, p, away)); if (hooks[this.name]) hooks[this.name](p, this); }
      return live;
    }
    layer(l, p, away) {   // away: 1 while the scene is pinned, 0 when it has half left the screen, so that no text slides under the menu
      const [a, b, c, d] = l.a, i = ease(ramp(p, a, b)), o = c == null ? 0 : ease(ramp(p, c, d)), v = i * (1 - o) * away, key = Math.round(v * 200) + ':' + Math.round((i - o) * 100); if (key === l.k) return; l.k = key;
      l.n.style.opacity = v.toFixed(3); l.n.style.visibility = v < .01 ? 'hidden' : 'visible'; l.n.style.transform = calm || v > .995 ? 'none' : `translate3d(0,${((1 - i) * l.dy - o * l.dy * .7).toFixed(1)}px,0)`;
    }
    paint() {
      // data-mix fades from one frame to the next: only for shots that hardly move. Anything faster would show two sculptures at once, so it gets whole frames.
      const s = this.s, cv = this.cv, i = this.mix ? Math.floor(this.pos) : Math.round(this.pos), f = this.pos - i, a = nearest(s, i); if (a < 0) return;
      if (!this.ctx || cv.width !== s.w || cv.height !== s.h) { cv.width = s.w; cv.height = s.h; this.ctx = cv.getContext('2d', { alpha: false }); this.drawn = null; }
      const two = this.mix && a === i && f > .04 && s.bmp.has(i + 1), k = a + (two ? '+' + f.toFixed(2) : ''); if (k !== this.drawn) {
        this.ctx.globalAlpha = 1; this.ctx.drawImage(s.bmp.get(a), 0, 0, s.w, s.h); if (two) { this.ctx.globalAlpha = f; this.ctx.drawImage(s.bmp.get(i + 1), 0, 0, s.w, s.h); }
        this.drawn = k; if (!this.lit) { this.lit = true; cv.classList.add('lit'); }
      }
      if (this.title) this.letters(two ? this.pos : a);
    }
    letters(at) {   // letters that stand behind the ink: drawn sharp, then cut out with the ink's own shape
      const cv = this.title, W = this.stage.clientWidth, H = this.stage.clientHeight, q = Math.min(2, devicePixelRatio || 1) * (W > 2400 ? .8 : 1), m = this.m; const i = Math.round(at), a = m && m.n ? nearest(m, i) : -1;
      const ink = (this.tcs || (this.tcs = getComputedStyle(cv))).getPropertyValue('--letters'), drop = parseFloat(this.tcs.getPropertyValue('--drop')) || 0, k = [W, H, q, a, ink, this.v, drop].join(); if (k === this.tk) return; this.tk = k;
      const s = this.s, pic = this.place(W, H, s), box = cv.dataset.fit === 'view' ? { x: 0, y: 0, w: W, h: H } : pic, c = this.tx || (this.tx = cv.getContext('2d')); if (cv.width !== Math.round(W * q) || cv.height !== Math.round(H * q)) { cv.width = Math.round(W * q); cv.height = Math.round(H * q); }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, cv.width, cv.height); c.fillStyle = ink;
      const lines = (this.v === 'p' ? cv.dataset.tall : cv.dataset.title).split('|');   // "words x y width" in the picture's own coordinates (0..1)
      const edge = Math.max(18, W * .042); let k0 = 1; lines.forEach(l => { const [, x, , wd] = l.trim().split(',').map(Number); k0 = Math.min(k0, (W - edge - box.x - x * box.w) / (wd * box.w)); });   // never closer to the screen edge than the page margin
      lines.forEach(l => { const [w, x, y, wd] = l.trim().split(','), P = glyphs(w.trim()), k2 = k0 * (+wd * box.w) / P.w; c.setTransform(k2 * q, 0, 0, k2 * q, (box.x + +x * box.w) * q, (box.y + +y * box.h + drop) * q); P.p.forEach(o => c.fill(o, 'evenodd')); });
      if (a >= 0) { c.setTransform(q, 0, 0, q, 0, 0); c.globalCompositeOperation = 'destination-out'; c.drawImage(m.bmp.get(a), pic.x, pic.y, pic.w, pic.h); }
      if (!this.tlit) { this.tlit = true; cv.classList.add('lit'); }
    }
    place(W, H, s) {   // where object-fit: cover puts the frame
      const r = this.cv.getBoundingClientRect(), o = this.stage.getBoundingClientRect(), w = r.width, h = r.height, k = Math.max(w / s.w, h / s.h), pos = getComputedStyle(this.cv).objectPosition.split(' ').map(v => parseFloat(v) / 100);
      return { w: s.w * k, h: s.h * k, x: r.left - o.left + (w - s.w * k) * pos[0], y: r.top - o.top + (h - s.h * k) * pos[1] };
    }
  }
  const gl = {}; function glyphs(words) { if (gl[words]) return gl[words]; const L = window.NF_LETTERS || {}; let x = 0; const p = []; words.split(' ').forEach((w, i) => { if (i) x += 62; const o = L[w] || window.NF_POSTER[w], m = new DOMMatrix().translate(x, 0); [].concat(o.d).forEach(d => { const q = new Path2D(); q.addPath(new Path2D(d), m); p.push(q); }); x += o.w; }); return gl[words] = { p, w: x }; }

  let vh = innerHeight, raf = 0, last = 0;
  function measure() { vh = innerHeight; scenes.forEach(s => { const r = s.sec.getBoundingClientRect(); s.top = r.top + scrollY; s.h = r.height; s.pick(); s.tk = null; s.tcs = null; s.layers.forEach(l => { l.k = null; }); }); listeners.resize.forEach(f => f()); kick(); }
  NF.onResize = f => listeners.resize.push(f); NF.measure = () => measure();
  const tickers = []; NF.onTick = f => tickers.push(f);
  function loop(now) { raf = 0; const dt = Math.min(60, now - last || 16); last = now; const y = scrollY; let live = false; for (const s of scenes) live = s.tick(y, vh, dt) || live; for (const f of tickers) live = f(y, vh, dt) || live; if (live) kick(); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); } NF.kick = kick;

  /* ---------- films: silent and always moving on the page, one click plays them large with sound ---------- */
  const eye = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const v = e.target; v._see = e.isIntersecting; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!calm && !document.hidden) v.play().catch(() => { }); } else if (!v.paused) v.pause(); }), { rootMargin: '25% 0px' }) : null;
  document.addEventListener('visibilitychange', () => $$('video[data-src]').forEach(v => { if (document.hidden) v.pause(); else if (v._see && !calm) v.play().catch(() => { }); }));
  NF.loop = (src, poster, cls = '') => { const v = el('video', { class: cls, muted: true, loop: true, playsinline: true, preload: 'none', poster: BASE + 'assets/film/' + poster, 'data-src': BASE + 'assets/film/' + src, 'aria-hidden': 'true', tabindex: '-1' }); v.muted = true; if (eye) eye.observe(v); return v; };
  let cinema;
  NF.play = id => {
    const f = C.films[id]; if (!cinema) { cinema = el('dialog', { class: 'cinema', 'aria-modal': 'true', 'aria-label': 'Film' }); cinema.addEventListener('close', () => { const v = $('video', cinema); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } cinema.replaceChildren(); ROOT.classList.remove('locked'); }); cinema.addEventListener('click', e => { if (e.target === cinema) cinema.close(); }); document.body.append(cinema); }
    const v = el('video', { src: BASE + 'assets/film/' + f.file, poster: BASE + 'assets/film/' + f.poster, controls: true, playsinline: true, autoplay: true }); if (qs.has('mute')) v.muted = true;
    cinema.replaceChildren(el('div', { class: 'cinema-top' }, el('p', { html: t('film.' + id) }), el('button', { class: 'plain', type: 'button', onclick: () => cinema.close(), html: t('ui.close') })), v);
    ROOT.classList.add('locked'); cinema.showModal(); v.play().catch(() => { });
  };
  function films() { $$('[data-film]').forEach(b => { if (b.dataset.done) return; b.dataset.done = 1; const f = C.films[b.dataset.film]; b.type = 'button'; b.classList.add('film'); if (f.wide) b.classList.add('wide'); const cap = el('span', { class: 'film-cap' }, el('span', { class: 'film-name', 'data-t': 'film.' + b.dataset.film }), el('span', { class: 'film-play', html: '<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z"/></svg><span data-t="cta.film"></span>' })); b.append(el('span', { class: 'film-pic' }, NF.loop(f.loop || f.file, f.loopPoster || f.poster)), cap); b.addEventListener('click', () => NF.play(b.dataset.film)); }); $$('[data-loop]').forEach(n => { if (n.dataset.done) return; n.dataset.done = 1; const f = n.dataset.loop; n.prepend(NF.loop(f + '.mp4', f + '.webp')); }); }

  /* ---------- a picture, large ---------- */
  let zoom; NF.zoom = (src, alt) => { if (!zoom) { zoom = el('dialog', { class: 'zoom', 'aria-modal': 'true' }); zoom.addEventListener('click', () => zoom.close()); zoom.addEventListener('close', () => { zoom.replaceChildren(); ROOT.classList.remove('locked'); }); document.body.append(zoom); } zoom.replaceChildren(el('img', { src, alt }), el('button', { class: 'plain', type: 'button', html: t('ui.close') })); ROOT.classList.add('locked'); zoom.showModal(); };

  /* ---------- request a private viewing: three questions, nothing leaves the page ---------- */
  let ask; const answer = { work: null, how: null };
  NF.ask = (work, at = 0) => {
    if (work) { answer.work = work; } if (!ask) { ask = el('dialog', { class: 'ask', 'aria-modal': 'true', 'aria-labelledby': 'ask-title' }); ask.addEventListener('close', () => { ROOT.classList.remove('locked'); if (location.hash === '#viewing') safeState(null, '', location.pathname + location.search); }); document.body.append(ask); NF.onLang(() => ask.open && step(ask._at)); }
    step(work && !at ? 1 : at); ROOT.classList.add('locked'); if (!ask.open) ask.showModal();
  };
  const PIC = { cloak: 'cloak-shadow', caped: 'caped-true', flight: 'flight-side', beat: 'seven-row', all: 'signature-near' };
  function step(n) {
    ask._at = n; const W = C.works.map(w => w.id), at = answer.work && answer.work !== 'all' ? answer.work : 'cloak', pic = PIC[at];
    const head = (k, sub) => [el('h2', { id: 'ask-title', tabindex: '-1', html: t(k) }), sub && el('p', { class: 'ask-sub', html: t(sub) })];
    const back = () => el('button', { class: 'plain', type: 'button', onclick: () => step(n - 1), html: t('ui.back') });
    let body;
    if (n === 0) body = [head('ask.which'), el('div', { class: 'ask-works' }, [...W, 'all'].map(id => el('button', { type: 'button', class: 'ask-work', 'aria-pressed': String(answer.work === id), onclick: () => { answer.work = id; step(1); } }, el('img', { src: `${BASE}assets/img/${PIC[id]}${id === 'all' ? '' : '-s'}.webp`, alt: '' }), el('span', { html: t(id === 'all' ? 'ask.all' : `work.${id}.name`) }))))];
    if (n === 1) body = [head('ask.how'), el('div', { class: 'ask-two' }, ['person', 'video'].map(id => el('button', { type: 'button', class: 'ask-how', 'aria-pressed': String(answer.how === id), onclick: () => { answer.how = id; step(2); } }, el('strong', { html: t(`ask.${id}`) }), el('span', { html: t(`ask.${id}.sub`) })))), el('div', { class: 'ask-row' }, back())];
    if (n === 2) {
      const f = el('form', { class: 'ask-form', novalidate: true, onsubmit: e => { e.preventDefault(); let ok = true; $$('input[required]', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value.trim())); i.setAttribute('aria-invalid', String(bad)); i.parentNode.classList.toggle('bad', bad); if (bad && ok) { i.focus(); ok = false; } }); if (ok) { answer.name = f.elements.name.value.trim(); step(3); } } },
        el('label', {}, el('span', { html: t('ask.name') }), el('input', { name: 'name', type: 'text', autocomplete: 'off', required: true }), el('em', { html: t('ask.name.bad') })), el('label', {}, el('span', { html: t('ask.email') }), el('input', { name: 'email', type: 'email', autocomplete: 'off', required: true }), el('em', { html: t('ask.email.bad') })),
        el('label', { class: 'full' }, el('span', { html: t('ask.note') }), el('textarea', { name: 'note', rows: 3 })), el('div', { class: 'ask-row full' }, back(), el('button', { class: 'btn solid', type: 'submit', html: t('ask.send') })));
      body = [head('ask.where'), el('p', { class: 'ask-sum', html: `${t(answer.work && answer.work !== 'all' ? `work.${answer.work}.name` : 'ask.all')}<br>${t('ask.' + (answer.how || 'person'))}` }), f];
    }
    if (n === 3) body = [head('ask.done'), el('p', { class: 'ask-sub', html: t('ask.done.sub') }), el('p', { class: 'ask-draft', html: t('ask.draft') }), el('div', { class: 'ask-row' }, el('button', { class: 'btn', type: 'button', onclick: () => ask.close(), html: t('ask.return') }))];
    ask.replaceChildren(el('div', { class: 'ask-pic', 'data-work': at }, el('img', { src: `${BASE}assets/img/${pic}.webp`, alt: '' })), el('div', { class: 'ask-main' }, el('div', { class: 'ask-top' }, el('p', { html: n < 3 ? t('ask.step').replace('#', n + 1) : '' }), el('button', { class: 'plain', type: 'button', onclick: () => ask.close(), html: t('ui.close') })), el('div', { class: 'ask-body' }, body.flat())));
    ask.dataset.step = n; ask.scrollTop = 0; const h = $('#ask-title', ask); if (h && ask.open) h.focus({ preventScroll: true });
  }

  /* ---------- optional: how sealed offers would look (sample data only; switch it off in content.js) ---------- */
  function offers() {
    $$('[data-offers]').forEach(sec => {
      if (!CFG.sealedOffers) { sec.remove(); return; } const S = C.sample, days = Math.max(0, Math.ceil((new Date(S.closes) - new Date()) / 864e5));
      const paint = () => { const d = new Date(S.closes).toLocaleDateString(lang === 'zh' ? 'zh-TW' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
        const out = el('p', { class: 'offer-out', role: 'status' }), f = el('form', { class: 'offer-form', novalidate: true, onsubmit: e => { e.preventDefault(); out.innerHTML = t('offer.none'); } }, el('label', {}, el('span', { html: t('offer.amount') }), el('input', { name: 'amount', inputmode: 'numeric', autocomplete: 'off', placeholder: 'US$' })), el('button', { class: 'btn', type: 'submit', html: t('offer.send') }), out);
        sec.replaceChildren(el('div', { class: 'offer-text' }, el('p', { class: 'offer-tag', html: t('offer.tag') }), el('h2', { html: t('offer.title') }), el('p', { html: t('offer.body') })), el('div', { class: 'offer-sheet' }, el('dl', {}, el('div', {}, el('dt', { html: t('offer.work') }), el('dd', { html: t('work.cloak.name') })), el('div', {}, el('dt', { html: t('offer.closes') }), el('dd', { html: d })), el('div', {}, el('dt', { html: t('offer.left') }), el('dd', { html: t('offer.days').replace('#', days) }))), f)); };
      paint(); NF.onLang(paint);
    });
  }

  /* ---------- start ---------- */
  function start() {
    $$('[data-mark]').forEach(n => { n.innerHTML = NF.mark(n.dataset.mark, +(n.dataset.gap || 52)); if (!n.hasAttribute('aria-hidden')) { n.setAttribute('role', 'img'); n.setAttribute('aria-label', n.dataset.say || 'Nickson Fong'); } });
    $$('[data-card]').forEach(n => { n.innerHTML = NF.card(); n.setAttribute('role', 'img'); n.setAttribute('aria-label', 'Made in “Ink”. Cinematic Sculptures by Nickson Fong'); });
    const menu = $('.bar nav'), foot = $('.foot'); if (menu && foot) { const m = menu.cloneNode(true); m.className = 'foot-nav'; foot.prepend(m); }   // small screens: the menu stands at the end of the page
    films(); offers(); speak();
    $$('[data-away]').forEach(n => { const sec = n.closest('section'), lo = +n.dataset.away || .55; let end = 1e9, was = 1; NF.onResize(() => { end = sec.getBoundingClientRect().bottom + scrollY; }); NF.onTick((y, vh) => { const v = still ? 1 : clamp(((end - y) / vh - lo) / Math.min(.3, 1 - lo)); if (v !== was) { was = v; n.style.opacity = v; n.style.visibility = v ? '' : 'hidden'; } return false; }); });   // gone before it reaches the menu
    $$('.bar[data-solid-from]').forEach(b => { const n = document.getElementById(b.dataset.solidFrom); let top = 1e9; NF.onResize(() => { top = n.isConnected ? n.getBoundingClientRect().top + scrollY - b.offsetHeight - (b.dataset.solidLead || 0) * innerHeight : 1e9; }); NF.onTick(y => { b.classList.toggle('solid', y > top); return false; }); });
    document.addEventListener('click', e => { const a = e.target.closest('[data-ask]'); if (a) { e.preventDefault(); NF.ask(a.dataset.ask || null); return; } const l = e.target.closest('[data-lang]'); if (l) { NF.setLang(l.dataset.lang); return; } const p = e.target.closest('[data-play]'); if (p) { e.preventDefault(); NF.play(p.dataset.play); return; } const z = e.target.closest('[data-zoom]'); if (z) { e.preventDefault(); const i = $('img', z); NF.zoom(z.dataset.zoom || i.currentSrc || i.src, i.alt); } });
    $$('[data-scene]').forEach(s => scenes.push(new Scene(s)));
    if ('IntersectionObserver' in window) { const early = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { early.unobserve(e.target); $$('img[loading=lazy]', e.target).forEach(i => { i.loading = 'eager'; }); } }), { rootMargin: '300% 0px' }); $$('main > section').forEach(s => early.observe(s)); }   // photographs are fetched three screens ahead
    addEventListener('scroll', kick, { passive: true }); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(measure, 90); }); if ('ResizeObserver' in window) new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(measure, 60); }).observe(document.body);
    measure(); (window.NF_READY || []).forEach(f => f(NF)); window.NF_READY = { push: f => f(NF) };
    if (location.hash === '#viewing' || qs.has('ask')) NF.ask(qs.get('ask') || null, +(qs.get('step') || 0)); if (qs.get('play')) NF.play(qs.get('play'));
    if (location.hash && location.hash !== '#viewing') setTimeout(() => { const n = document.getElementById(location.hash.slice(1)); if (n) n.scrollIntoView(); }, 60);
    ROOT.classList.add('ready');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
