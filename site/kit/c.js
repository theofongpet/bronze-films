/* C, Daylight: seven small bronzes are one wingbeat, so scrolling (or moving the pointer) makes them fly. */
(function () {
  'use strict';
  const { $, $$, clamp } = NF, stage = $('.beat .stage'), big = $$('.flip img'), row = $$('.flip-row img'); let hand = 0, hx = 0, now = -1, lastP = 0;
  const show = i => { if (i === now) return; now = i; big.forEach((n, k) => { n.style.visibility = k === i ? 'visible' : 'hidden'; }); row.forEach((n, k) => n.classList.toggle('on', k === i)); };
  const at = p => { const u = (p * 3) % 1, t = u < .5 ? u * 2 : 2 - u * 2; return Math.round(clamp(t) * 6); };   // three wingbeats from top to bottom of the scene
  NF.scene('beat', (p, s) => { if (s.hold != null) { show(2); return; } if (p !== lastP) hand = 0; lastP = p; if (!hand) show(at(p)); });
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; hand = 1; hx = clamp((e.clientX / innerWidth - .1) / .8); show(Math.round(hx * 6)); });
  show(0);

  /* phones: in the resting picture the head stands clear of the name or clearly in front of it, never just touching the "g" */
  const name = $('.title canvas'), fig = $('.rise canvas[data-seq]');
  const clear = () => {
    name.style.removeProperty('--drop'); fig.style.translate = ''; if (innerWidth > 560) return;
    const top = fig.parentElement.getBoundingClientRect(), r = fig.getBoundingClientRect(), W = top.width, H = top.height, drop = parseFloat(getComputedStyle(name).getPropertyValue('--drop')) || 0;
    const head = r.bottom - top.top - .6975 * Math.max(r.height, r.width * 4 / 3), tail = .25 * H + drop + .0361 * W, need = 14 - (head - tail); if (need <= 0 || need > 32) return;
    const up = Math.min(need, drop ? 12 : 6); name.style.setProperty('--drop', (drop - up).toFixed(1) + 'px'); if (need > up) fig.style.translate = `0 ${(need - up).toFixed(1)}px`;
  };
  addEventListener('resize', clear); clear();
})();
