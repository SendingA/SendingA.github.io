/* Whale profile, swimming motion and Möbius ribbon adapted from Rongsheng Wang's
 * ascii-ocean.js and academic-glass.js at https://github.com/w-r-s/w-r-s.github.io
 */
(() => {
  const water = document.getElementById('whale-water');
  const pen = water?.getContext('2d');
  if (!pen) return;

  const home = document.querySelector('.monogram');
  const canvas = home?.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = Math.PI * 2;
  const clamp = n => Math.min(1, Math.max(0, n));
  const ripples = [];
  let w, h, gutter, small, whales, bubbles;
  let clock = 0, phase = 0, speed = 1;
  let last = 0, frame = 0;

  // Sample the silhouette once. Its gray levels select the characters for each fin,
  // the back, belly, mouth and eye.
  const mask = document.createElement('canvas');
  mask.width = 400;
  mask.height = 210;
  const g = mask.getContext('2d');
  function shape(path, gray) {
    g.fillStyle = 'rgb(' + [gray, gray, gray].join(',') + ')';
    g.fill(new Path2D(path));
  }
  shape('M294 108 Q292 151 250 175 Q260 149 254 113Z', 112);
  shape('M36 56 C89 94 126 74 174 70 Q188 69 191 50 Q206 54 217 66 C279 54 357 49 390 91 Q402 109 373 133 C311 177 209 141 162 121 Q99 101 39 81Z', 185);
  shape('M43 88 C21 85 6 64 3 39 Q24 40 45 62 Q55 26 96 19 Q79 59 53 81Z', 191);
  shape('M127 109 C215 118 270 158 389 107 Q344 177 211 139Z', 65);
  shape('M249 104 C246 135 196 181 151 181 Q176 162 196 124 Q211 103 249 104Z', 150);
  shape('M298 111 Q346 117 395 98 Q367 119 298 116Z', 236);
  shape('M278 98 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0', 255);
  const pixels = g.getImageData(0, 0, 400, 210).data;

  function whale(length, direction, offset) {
    const size = Math.max(7, Math.min(10, length / 34));
    const scale = length / 400;
    const glyphs = [];
    for (let y = 0; y < 210; y += size * .92 / scale) {
      for (let x = 0; x < 400; x += size * .63 / scale) {
        const i = 4 * (Math.floor(y) * 400 + Math.floor(x));
        if (pixels[i + 3] < 115) continue;
        const tone = pixels[i];
        const set = tone > 240 ? '●' : tone > 210 ? '#' : tone > 175 ? 'WM8#%&' : tone > 100 ? 'rxSxo+' : '·:;~';
        const seed = Math.random();
        glyphs.push({
          x: (x - 200) * scale, y: (y - 100) * scale,
          flex: length * (1 - x / 400) ** 2,
          beat: x / 400 * 5.1 + offset,
          letter: set[Math.floor(seed * set.length)],
          alpha: tone > 230 ? 1.55 : .56 + seed * .35
        });
      }
    }
    return { length, direction, offset, glyphs, size };
  }

  function resize() {
    const width = water.clientWidth;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    h = water.clientHeight;
    water.width = Math.round(width * ratio);
    water.height = Math.round(h * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    // Mobile browsers resize vertically when their toolbar folds away.
    if (w !== width) {
      w = width;
      small = w <= 760;
      const contentWidth = document.querySelector('.academic-home')?.clientWidth || Math.min(w, 900);
      gutter = Math.max(84, (w - contentWidth) / 2);
      const length = small ? Math.min(220, w * .52) : Math.min(350, Math.max(215, gutter * .99));
      whales = [whale(length, 1, 0)];
      if (!small) whales.push(whale(length * .81, -1, 2.7));
    }
    bubbles = Array.from({ length: Math.min(125, Math.floor(w * h / 11500)) }, () => ({
      x: Math.random() * w, y: Math.random() * h, speed: 3 + Math.random() * 9,
      letter: Math.random() < .8 ? '·' : '°'
    }));
    refresh();
  }

  // Fade each character as it passes under the reading column.
  function shade(x) {
    const edge = Math.min(x, w - x);
    if (small) return .075 + .15 * clamp(1 - edge / (w * .26));
    return .055 + .38 * clamp((gutter + 55 - edge) / 106);
  }

  function swim({ length, direction, offset, glyphs, size }) {
    const angle = direction > 0 ? clock * .177 - 2.08 : clock * .212 + 1.06;
    const margin = Math.max(114, gutter);
    const dx = margin * .27, dy = h * .275;
    const along = margin * .52 + dx * Math.cos(angle);
    const cx = small ? (clock * 22 + w * .24 + length / 2) % (w + length) - length / 2
      : direction > 0 ? along : w - along;
    const cy = small ? h * (.56 + .13 * Math.sin(clock * .46)) : h * .51 - dy * Math.sin(angle);
    const tilt = small ? .29 * Math.cos(clock * .46)
      : Math.atan2(-dy * .57 * Math.cos(angle), -dx * Math.sin(angle));
    const cos = Math.cos(tilt), sin = Math.sin(tilt);
    pen.font = '600 ' + size + 'px ui-monospace, Menlo, monospace';
    for (const glyph of glyphs) {
      const beat = clock * 2.38 + glyph.beat;
      const y = glyph.y * direction + .078 * glyph.flex * Math.sin(beat);
      const x = glyph.x + .027 * glyph.flex * Math.cos(beat);
      const px = cx + direction * (x * cos - y * sin);
      pen.globalAlpha = shade(px) * glyph.alpha;
      pen.fillText(glyph.letter, px, cy + x * sin + y * cos);
    }
    for (let i = 0; i < 7; i++) {
      const age = (clock * .24 + i / 7 + offset) % 1;
      const x = cx + direction * length * (.23 * cos + .13 * sin * direction - age * .1) + 5 * Math.sin(age * 11 + i);
      pen.globalAlpha = shade(x) * Math.sin(age * Math.PI) * .83;
      pen.fillText(i % 3 ? '°' : 'o', x, cy + length * (.23 * sin - .13 * cos * direction - .38 * age));
    }
  }

  function drawWater() {
    pen.clearRect(0, 0, w, h);
    pen.font = '12px monospace';
    for (const b of bubbles) {
      pen.globalAlpha = shade(b.x) * .55;
      pen.fillText(b.letter, b.x + 6 * Math.sin(clock * .4 + b.speed), (b.y - clock * b.speed % h + h) % h);
    }
    whales.forEach(swim);
    for (let i = ripples.length - 1; i >= 0; i--) {
      const ripple = ripples[i];
      const age = clock - ripple.time;
      if (age > 1.25) {
        ripples.splice(i, 1);
        continue;
      }
      pen.globalAlpha = .34 * (1 - age / 1.25) ** 2;
      const radius = 110 * Math.sqrt(age);
      for (let j = 0; j < 34; j++) {
        const a = tau * j / 34;
        pen.fillText(j % 3 ? '·' : '°', ripple.x + radius * Math.cos(a), ripple.y + .65 * radius * Math.sin(a));
      }
    }
  }

  function drawRibbon() {
    if (!ctx) return;
    ctx.clearRect(0, 0, 48, 48);
    const tilt = .15 * Math.sin(phase);
    for (let i = 0; i < 56; i++) {
      const t = tau * i / 56 + phase;
      const x = Math.cos(t), z = Math.sin(t);
      const twist = t / 2 - phase + .4;
      const light = (1 + z) / 2;
      for (let j = -2; j <= 2; j++) {
        const width = j * 1.84;
        const radius = 17.6 + width * Math.cos(twist);
        const px = radius * x;
        const py = radius * z * (x * .91 + tilt) + width * Math.sin(twist);
        ctx.globalAlpha = .32 + light * .68;
        ctx.beginPath();
        ctx.arc(24 + px, 24 + py - px * .13, .59 + .18 * light, 0, tau);
        ctx.fill();
      }
    }
  }

  function animate(now) {
    if (now - last >= 32) {
      const elapsed = last ? Math.min(100, now - last) / 1000 : 0;
      last = now;
      clock += elapsed;
      const fast = home?.matches(':hover, :focus-visible');
      speed += ((fast ? 2.6 : 1) - speed) * .14;
      phase += elapsed * .53 * speed;
      drawWater();
      drawRibbon();
    }
    frame = requestAnimationFrame(animate);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    last = 0;
    if (document.hidden || document.body.matches('.modal-open, .searching, .fancybox-active')) return;
    if (reduced.matches) ripples.length = 0;
    pen.fillStyle = document.body.classList.contains('dark') ? '#89d5ff' : '#216589';
    // The link color may still be transitioning when the theme class changes.
    if (ctx) ctx.fillStyle = getComputedStyle(home).getPropertyValue('--ink').trim();
    drawWater();
    drawRibbon();
    if (!reduced.matches) frame = requestAnimationFrame(animate);
  }

  if (ctx) {
    ctx.scale(canvas.width / 48, canvas.height / 48);
    canvas.hidden = false;
  }
  window.addEventListener('pointerdown', e => {
    if (reduced.matches || e.button !== 0 || e.target.closest('a, button, input, select, textarea, .modal, #map, #search')) return;
    if (ripples.length >= 4) ripples.shift();
    ripples.push({ x: e.clientX, y: e.clientY, time: clock });
  }, { passive: true });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', refresh);
  reduced.addEventListener('change', refresh);
  new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  resize();
})();
