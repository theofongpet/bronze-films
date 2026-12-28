/* B, Foundry: the name is a mould full of lava. Scrolling empties it, the metal falls on the figure, the figure cools. */
(function () {
  'use strict';
  const { $, $$, clamp, ramp, ease } = NF, P = window.NF_POSTER, BG = '#070403';
  const melt = $('.melt'), cut = $('.melt-cut'), rim = $('.melt-rim path'), film = $('.melt-film'); let top = 0, bot = 1;
  function draw() { if (!cut.isConnected) return;   // black sheet, letters and the furnace door cut out of it, the figure standing in the door
    const W = melt.clientWidth, H = melt.clientHeight, q = Math.min(2, devicePixelRatio || 1); cut.width = Math.round(W * q); cut.height = Math.round(H * q);
    const c = cut.getContext('2d'), side = Math.max(16, W * .03), tall = W / H < .8, bar = $('.bar').offsetHeight, foot = $('.cast-copy').offsetHeight; c.scale(q, q); c.fillStyle = BG; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000';
    const a = new Path2D(P.nickson.d), b = new Path2D(P.fong.d), s = new Path2D(P.cloak.d); let door;
    if (!tall) {
      const y0 = bar + H * .02, gap = Math.max(10, W * .009), room = H - y0 - Math.max(foot + H * .075, H * .15); let k = Math.min((W - side * 2) / P.nickson.w, (room - gap) / 200); const kx = (W - side * 2) / P.nickson.w;   // letters may be stretched a little sideways to fill a very wide window
      c.save(); c.translate(side, y0 + 100 * k); c.scale(kx, k); c.fill(a, 'evenodd'); c.restore(); c.save(); c.translate(side, y0 + 200 * k + gap); c.scale(kx, k); c.fill(b, 'evenodd'); c.restore();
      door = { x: side + P.fong.w * kx + gap * 1.4, y: y0 + 100 * k + gap }; door.w = W - side - door.x; door.h = H - door.y; top = y0; bot = H;
    } else {   // portrait: the two words stand upright and read downwards
      const y0 = bar + H * .008, room = H - y0 - foot - Math.max(34, H * .035), gap = Math.max(8, W * .02), k = room / P.nickson.w, cap = (W - side * 2 - gap) / 2, ky = cap / 100;
      c.save(); c.translate(side, y0); c.rotate(Math.PI / 2); c.scale(k, ky); c.fill(a, 'evenodd'); c.restore(); c.save(); c.translate(side + cap + gap, y0); c.rotate(Math.PI / 2); c.scale(k, ky); c.fill(b, 'evenodd'); c.restore();
      door = { x: side + cap + gap, y: y0 + P.fong.w * k + gap, w: cap, h: room - P.fong.w * k - gap }; top = y0; bot = y0 + room;
    }
    c.fillRect(door.x, door.y, door.w, door.h); c.globalCompositeOperation = 'source-over'; c.fillStyle = BG; const sw = tall ? door.w * 1.02 : Math.min(door.w * .98, door.h * 1.12), sk = sw / P.cloak.w; c.save(); if (tall) { c.beginPath(); c.rect(0, 0, W, bot); c.clip(); } c.translate(door.x + (door.w - sw) / 2, door.y + door.h - P.cloak.h * sk + 1); c.scale(sk, sk); c.fill(s); c.restore();
    film.style.top = top + 'px'; film.style.height = (bot - top) + 'px';
  }
  NF.onResize(draw); if (document.fonts) document.fonts.ready.then(draw); NF.onLang(draw);
  NF.scene('cast', (p, sc) => {
    const t = ramp(p, .07, .4), H = melt.clientHeight, W = melt.clientWidth; sc.cv.style.opacity = ease(ramp(p, .13, .3)); if (t <= 0) { melt.style.clipPath = 'none'; melt.style.visibility = 'visible'; rim.setAttribute('d', ''); return; } if (t >= 1) { melt.style.visibility = 'hidden'; return; }
    melt.style.visibility = 'visible'; const A = H * .03 * Math.sin(Math.PI / 2 * Math.min(1, t * 5)), lv = top - A + (H - top + A * 2.4) * t, pts = []; for (let i = 0; i <= 48; i++) { const x = i / 48; pts.push([x, lv + A * (Math.sin(x * 7.3 + t * 9) * .6 + Math.sin(x * 17 - t * 13) * .28 + Math.sin(x * 31 + t * 21) * .12)]); }
    melt.style.clipPath = `polygon(${pts.map(([x, y]) => `${(x * 100).toFixed(2)}% ${y.toFixed(1)}px`).join(',')},100% 100%,0% 100%)`; rim.setAttribute('d', 'M' + pts.map(([x, y]) => `${(x * 1000).toFixed(1)} ${(y / H * 1000).toFixed(1)}`).join('L'));
  });
  const pics = $$('.st-pics img'), line = $('.st-line'), li = $$('.stages li'), cuts = [[.1, .3], [.38, .58], [.66, .86]];
  NF.scene('stages', p => {
    let on = 0, edge = null; cuts.forEach(([a, b], i) => { const t = ease(ramp(p, a, b)); pics[i + 1].style.clipPath = t >= 1 ? 'none' : `inset(${((1 - t) * 100).toFixed(2)}% 0 0 0)`; pics[i + 1].style.visibility = t <= 0 ? 'hidden' : 'visible'; if (t > 0 && t < 1) edge = 1 - t; if (t > .5) on = i + 1; });
    line.style.opacity = edge == null ? 0 : 1; if (edge != null) line.style.top = (edge * 100).toFixed(2) + '%'; li.forEach((n, i) => { n.classList.toggle('on', i === on); if (i === on) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current'); });
  });
  const cols = $$('.col'); let hand = -1, last = -1; const open = i => cols.forEach((o, k) => o.classList.toggle('on', k === i));   // scrolling opens the three works in turn; the pointer or the keyboard can open one at any time
  NF.scene('works', (p, s) => { const i = clamp(Math.floor((p - .02) * 3.1), 0, 2); if (s.hold != null) { open(i); return; } if (i !== last) { last = i; hand = -1; } if (hand < 0) open(i); });
  cols.forEach((c, k) => { c.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && hand !== k) { hand = k; open(k); } }); c.addEventListener('focus', () => { hand = k; open(k); }); });
})();
