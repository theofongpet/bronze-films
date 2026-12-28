/* The sculpture page: a wall of photographs that you walk along while the page scrolls. Words fade out before they reach the edge of the screen, so none is ever cut. */
(function () {
  'use strict';
  const wall = NF.$('.wall'), stage = NF.$('.walk .stage'), words = [...wall.children].filter(n => n.tagName !== 'FIGURE'); let far = 0, vw = 0, side = 1, at = [];
  const draw = (p, s) => {   // out: the last words are gone before the leaving wall carries them under the menu
    const x = -far * p, out = s.hold != null ? 1 : NF.clamp(((s.top + s.h - scrollY) / innerHeight - .2) / .22); wall.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    words.forEach((n, i) => { if (!at[i]) return; const l = at[i][0] + x, o = Math.min(NF.ramp(l, 0, side * .9), NF.ramp(vw - l - at[i][1], 0, side * .9), out); n.style.opacity = o.toFixed(3); n.style.visibility = o > .01 ? 'visible' : 'hidden'; });
  };
  NF.onResize(() => { vw = stage.clientWidth; far = Math.max(0, wall.scrollWidth - vw); side = parseFloat(getComputedStyle(wall).paddingLeft) || 1; at = words.map(n => [n.offsetLeft, n.offsetWidth]); });
  NF.scene('walk', draw);
})();
