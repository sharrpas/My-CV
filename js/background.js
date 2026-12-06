// Interactive background: draw circuit traces with the mouse (click to solder & fire),
// quiet circuits along the screen edges, and hidden code revealed by the cursor (click a line to run it).
(() => {
  const cv = document.getElementById('bgFx'), x = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = 24, FADE = 2.5, R = 110, MONO = "12.5px ui-monospace, Menlo, monospace";
  const CODE = [
    ["$invoice = Invoice::create($data);", "→ Invoice #1042 created"],
    ["SendInvoice::dispatch($invoice);", "→ queued on 'mail'"],
    ["return response()->json($invoice, 201);", "→ 201 Created"],
    ["err := h.redis.Ping(ctx).Err()", "→ PONG 0.4ms"],
    ["w.Write([]byte(\"ok\"))", "→ 200 ok"],
    ["let cfg = toml::from_str(input)?;", "→ Ok(Config { .. })"],
    ["php artisan queue:work", "→ Processing jobs…"],
    ["cargo build --release", "→ Finished in 4.2s"],
    ["docker compose up -d", "→ 3 containers started"],
    ["go test ./...", "→ ok  api/handlers 0.31s"],
  ];
  const projects = document.getElementById('projects');
  // Code only lives from the Projects section down to the end of the page
  const codeTop = () => projects ? projects.getBoundingClientRect().top : 0;
  const KW = /^(public|function|return|if|let|err|func|go|php|cargo|docker)$/;
  const rnd = (a, b) => a + Math.random() * (b - a);

  let w, h, C, edges, lines, m = null, last = null, next = 0;
  let trail = [], frozen = [], pulses = [], leds = [], runs = [];

  const hex = v => { const n = parseInt(v.trim().slice(1), 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; };
  const col = (c, a) => `rgba(${c},${a})`;
  function colors() {
    const s = getComputedStyle(document.documentElement);
    C = { a: hex(s.getPropertyValue('--accent')), b: hex(s.getPropertyValue('--accent-2')), dot: hex(s.getPropertyValue('--muted')), tx: hex(s.getPropertyValue('--text')) };
    if (still) draw(0);
  }

  const poly = pts => { const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, len, L: len[len.length - 1] }; };
  const at = (tr, s) => {
    let i = 1; while (i < tr.len.length - 1 && tr.len[i] < s) i++;
    const a = tr.pts[i - 1], b = tr.pts[i], f = Math.min(1, Math.max(0, (s - tr.len[i - 1]) / ((tr.len[i] - tr.len[i - 1]) || 1)));
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };
  const stroke = pts => { x.beginPath(); pts.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.stroke(); };
  const dot = (px, py, r) => { x.beginPath(); x.arc(px, py, r, 0, 7); };

  function init() {
    const d = devicePixelRatio || 1; w = innerWidth; h = innerHeight;
    cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    // Edge circuits stay in the side gutters, outside the 1100px content column
    const zone = Math.max(72, (w - 1100) / 2);
    edges = [];
    for (let n = 0, N = Math.round(h / 100) * 2; n < N; n++) {
      const left = n % 2 === 0; let px = left ? 0 : Math.ceil(w / S) * S, py = Math.round(rnd(1, h / S - 1)) * S, dy = 0;
      const pts = [[px, py]];
      for (let k = 0, L = rnd(4, 10) | 0; k < L; k++) {
        if (k > 1 && Math.random() < .35) dy = dy ? 0 : (Math.random() < .5 ? 1 : -1);
        px += (left ? 1 : -1) * S; py = Math.max(S, Math.min(h - S, py + dy * S)); pts.push([px, py]);
        if (left ? px > zone : px < w - zone) break;
      }
      edges.push(poly(pts));
    }
    // Hidden code lines, pre-tokenised for syntax colours
    x.font = MONO; lines = [];
    for (let y = 40, i = 0; y < h - 20; y += 34, i++) {
      const [t, out] = CODE[i % CODE.length]; let dx = 0;
      const toks = t.split(/(\b\w+\b|'[^']*'|"[^"]*"|\$\w+)/).filter(Boolean).map(s => {
        const tok = { s, dx, c: KW.test(s) ? 'a' : /^['"$]/.test(s) ? 'b' : 'tx' }; dx += x.measureText(s).width; return tok;
      });
      lines.push({ x: rnd(16, Math.max(16, w - dx - 200)), y, toks, wd: dx, out });
    }
    colors();
  }

  function click(cx, cy) {
    const T = performance.now() / 1000;
    edges.map((tr, i) => [Math.min(...tr.pts.map(q => Math.hypot(q[0] - cx, q[1] - cy))), i])
      .sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([, i], k) => pulses.push({ i, t0: T + k * .12, dur: .7 }));
    const top = codeTop();
    const ln = lines.find(l => l.y > top && Math.abs(cy - l.y - 6) < 12 && cx > l.x - 8 && cx < l.x + l.wd + 8);
    if (ln) runs.push({ ln, t0: T });
    const live = trail.filter(q => T - q.t < FADE);
    if (live.length > 1) {
      frozen.push({ tr: poly(live.map(q => [q.x, q.y])), t0: T, out: CODE[rnd(0, CODE.length) | 0][1] });
      trail = []; last = null;
    }
  }

  function draw(t) {
    const T = t / 1000;
    x.clearRect(0, 0, w, h); x.lineJoin = 'round';

    // Dot grid
    x.fillStyle = col(C.dot, .16);
    for (let gx = S; gx < w; gx += S) for (let gy = S; gy < h; gy += S) x.fillRect(gx - 1, gy - 1, 2, 2);

    // Edge circuits + idle pulses
    if (!still && T > next) { pulses.push({ i: rnd(0, edges.length) | 0, t0: T, dur: 1.6 }); next = T + rnd(2, 3.5); }
    x.lineWidth = 1.5;
    edges.forEach(tr => {
      const hot = m && tr.pts.some(q => Math.hypot(q[0] - m.x, q[1] - m.y) < 55);
      x.strokeStyle = hot ? col(C.a, .5) : col(C.dot, .2); stroke(tr.pts);
      const e = tr.pts[tr.pts.length - 1]; dot(e[0], e[1], 3.5); x.stroke();
    });
    pulses = pulses.filter(u => {
      const tr = edges[u.i], f = (T - u.t0) / u.dur;
      if (f < 0) return true;
      if (f >= 1) { leds.push({ e: tr.pts[tr.pts.length - 1], t0: T }); return false; }
      for (let k = 0; k < 6; k++) { const [a, b] = at(tr, f * tr.L - k * 4); x.fillStyle = col(C.a, (1 - k / 6) * .95); dot(a, b, 2.6 - k * .3); x.fill(); }
      return true;
    });
    leds = leds.filter(l => {
      const f = T - l.t0; if (f > 1) return false;
      x.fillStyle = col(C.a, 1 - f); dot(l.e[0], l.e[1], 3.5); x.fill();
      x.lineWidth = 1; x.strokeStyle = col(C.a, (1 - f) * .6); dot(l.e[0], l.e[1], 4 + f * 14); x.stroke();
      return true;
    });

    // Hidden code under the cursor flashlight
    x.font = MONO; x.textBaseline = 'top';
    runs = runs.filter(r => T - r.t0 < 2.4);
    const top = codeTop();
    lines.forEach(l => {
      if (l.y < top) return;
      const run = runs.find(r => r.ln === l), rf = run ? (T - run.t0) / 2.4 : 1;
      if (!run && !(m && Math.abs(m.y - l.y) < R)) return;
      if (run) { x.fillStyle = col(C.a, .12 * (1 - rf)); x.fillRect(l.x - 6, l.y - 4, l.wd + 12, 20); }
      l.toks.forEach(k => {
        let al = m ? Math.max(0, 1 - Math.hypot(l.x + k.dx - m.x, l.y + 6 - m.y) / R) * .55 : 0;
        if (run) al = Math.max(al, (1 - rf) * .8);
        if (al > .01) { x.fillStyle = col(C[k.c], al); x.fillText(k.s, l.x + k.dx, l.y); }
      });
      if (run) { x.fillStyle = col(C.b, rf < .15 ? rf / .15 : 1 - Math.max(0, (rf - .6) / .4)); x.fillText('  ' + l.out, l.x + l.wd + 8, l.y); }
    });

    // Trace the mouse draws (snaps to the grid, 90°/45° steps)
    if (m) {
      const g = [Math.round(m.x / S), Math.round(m.y / S)];
      if (!last) { last = g; trail.push({ x: g[0] * S, y: g[1] * S, t: T }); }
      while (last[0] !== g[0] || last[1] !== g[1]) {
        last = [last[0] + Math.sign(g[0] - last[0]), last[1] + Math.sign(g[1] - last[1])];
        trail.push({ x: last[0] * S, y: last[1] * S, t: T });
      }
    }
    trail = trail.filter(q => T - q.t < FADE);
    x.lineWidth = 2;
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1], b = trail[i];
      x.strokeStyle = col(C.dot, (1 - (T - a.t) / FADE) * .55); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
    }
    if (trail.length) { const a = trail[0]; x.lineWidth = 1.5; x.strokeStyle = col(C.dot, .5 * (1 - (T - a.t) / FADE)); dot(a.x, a.y, 4); x.stroke(); }

    // Soldered traces: signal runs to the end, LED pops, output shows
    frozen = frozen.filter(fz => {
      const age = T - fz.t0; if (age > 5) return false;
      const fade = age > 4 ? 5 - age : 1, f = Math.min(1, age / .9), e = fz.tr.pts[fz.tr.pts.length - 1], s0 = fz.tr.pts[0];
      x.lineWidth = 2; x.strokeStyle = col(C.a, .55 * fade); stroke(fz.tr.pts);
      x.lineWidth = 1.5; dot(s0[0], s0[1], 4); x.stroke();
      if (f < 1) {
        for (let k = 0; k < 6; k++) { const [a, b] = at(fz.tr, f * fz.tr.L - k * 4); x.fillStyle = col(C.a, 1 - k / 6); dot(a, b, 3 - k * .35); x.fill(); }
      } else {
        const g = Math.min(1, (age - .9) / .8);
        x.fillStyle = col(C.a, fade); dot(e[0], e[1], 4.5); x.fill();
        x.strokeStyle = col(C.a, (1 - g) * .7); dot(e[0], e[1], 5 + g * 16); x.stroke();
        x.fillStyle = col(C.b, fade * Math.min(1, g * 2)); x.fillText(fz.out, e[0] + 12, e[1] - 7);
      }
      return true;
    });

    if (!still) requestAnimationFrame(draw);
  }

  addEventListener('resize', init);
  new MutationObserver(colors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', colors);
  if (!still) {
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') m = { x: e.clientX, y: e.clientY }; }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => { m = null; last = null; });
    addEventListener('pointerdown', e => { if (!e.target.closest?.('a, button, input, textarea, select, label, dialog')) click(e.clientX, e.clientY); });
  }
  init();
  if (!still) requestAnimationFrame(draw);
})();
