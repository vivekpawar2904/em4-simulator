/* EM-4 Simulator — "See it visually": one small SVG engine + 6 visual types reused by the 26 Feynman concept cards.
   Every visual: SVG drawing, sliders/selects, optional drag (pointer events = mouse + touch), live readout, caption, reset. */
(function () {
'use strict';
const V = window.VIZ = { specs: {} };
const f2 = x => (Math.abs(x) < 5e-10 ? 0 : +x.toFixed(2)).toString();
const f3 = x => (Math.abs(x) < 5e-10 ? 0 : +x.toFixed(3)).toString();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const COL = { pri: '#2457d6', org: '#e07000', grn: '#12915b', red: '#d23b3b', vio: '#7a3fd1', mute: '#8a94ad', line: '#dfe4ef', ink: '#1b2437' };
/* ---------- tiny SVG kit on a world window ---------- */
function Kit(W, H, w) { // w = {x0,x1,y0,y1}
  const X = x => (x - w.x0) / (w.x1 - w.x0) * W, Y = y => H - (y - w.y0) / (w.y1 - w.y0) * H;
  const k = { W, H, w, X, Y, out: [] };
  k.add = s => { k.out.push(s); return k; };
  k.line = (x1, y1, x2, y2, c, sw, dash) => k.add(`<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${c || COL.ink}" stroke-width="${sw || 1.5}"${dash ? ' stroke-dasharray="' + dash + '"' : ''}/>`);
  k.arrow = (x1, y1, x2, y2, c, sw) => { const a = Math.atan2(Y(y2) - Y(y1), X(x2) - X(x1)), L = 9; k.line(x1, y1, x2, y2, c, sw || 2.5); return k.add(`<path d="M${X(x2)},${Y(y2)} L${X(x2) - L * Math.cos(a - .4)},${Y(y2) - L * Math.sin(a - .4)} L${X(x2) - L * Math.cos(a + .4)},${Y(y2) - L * Math.sin(a + .4)}Z" fill="${c}"/>`); };
  k.dot = (x, y, r, c, extra) => k.add(`<circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="${c}"${extra || ''}/>`);
  k.ring = (x, y, rx, c, sw, dash, fill) => k.add(`<ellipse cx="${X(x)}" cy="${Y(y)}" rx="${Math.abs(X(x + rx) - X(x))}" ry="${Math.abs(Y(y + rx) - Y(y))}" fill="${fill || 'none'}" stroke="${c}" stroke-width="${sw || 1.5}"${dash ? ' stroke-dasharray="' + dash + '"' : ''}/>`);
  k.text = (x, y, s, c, sz, anchor, bold) => k.add(`<text x="${X(x)}" y="${Y(y)}" fill="${c || COL.ink}" font-size="${sz || 12}" text-anchor="${anchor || 'start'}"${bold ? ' font-weight="700"' : ''}>${esc(s)}</text>`);
  k.textPx = (px, py, s, c, sz, anchor, bold) => k.add(`<text x="${px}" y="${py}" fill="${c || COL.ink}" font-size="${sz || 12}" text-anchor="${anchor || 'start'}"${bold ? ' font-weight="700"' : ''}>${esc(s)}</text>`);
  k.poly = (pts, fill, stroke, op) => k.add(`<path d="${pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}Z" fill="${fill}" fill-opacity="${op == null ? .3 : op}" stroke="${stroke || 'none'}"/>`);
  k.path = (pts, c, sw, dash) => k.add(`<path d="${pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${sw || 2}"${dash ? ' stroke-dasharray="' + dash + '"' : ''}/>`);
  k.axes = (step, lab) => { step = step || 1; for (let x = Math.ceil(w.x0 / step) * step; x <= w.x1; x += step) k.line(x, w.y0, x, w.y1, COL.line, 1); for (let y = Math.ceil(w.y0 / step) * step; y <= w.y1; y += step) k.line(w.x0, y, w.x1, y, COL.line, 1); k.line(w.x0, 0, w.x1, 0, COL.mute, 1.2); k.line(0, w.y0, 0, w.y1, COL.mute, 1.2); if (lab) { k.text(w.x1, 0, lab[0], COL.mute, 11, 'end'); k.textPx(X(0) + 4, 12, lab[1], COL.mute, 11); } return k; };
  k.svg = () => k.out.join('');
  return k;
}
/* ---------- generic mount ---------- */
V.mount = function (root) {
  root.querySelectorAll('.fy-viz[data-viz]:not([data-ready])').forEach(el => {
    const sp = V.specs[el.dataset.viz]; if (!sp) return; el.dataset.ready = 1;
    const T = V.types[sp.type]; const W = sp.W || 340, H = sp.H || 250;
    const ctl = (sp.ctl || []).map(c => c.opts
      ? `<label class="vz-c"><span>${c.label}</span><select data-k="${c.k}">${c.opts.map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('')}</select></label>`
      : `<label class="vz-c"><span>${c.label} <b data-o="${c.k}"></b></span><input type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}"></label>`).join('');
    el.innerHTML = `<div class="vz-h"><span class="fy-k">See it visually</span><span class="chip vz-tag">${sp.drag ? 'interactive · drag' : (sp.ctl && sp.ctl.length ? 'interactive' : 'infographic')}</span></div>` +
      `<svg class="vz-svg${sp.drag ? ' vz-drag' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(sp.title)}"><title>${esc(sp.title)}</title><g class="vz-g"></g></svg>` +
      `<div class="vz-read" aria-live="polite"></div><div class="vz-ctls">${ctl}</div><div class="vz-cap">${sp.cap}</div><button type="button" class="btn sm vz-reset">↺ Reset</button>`;
    const svg = el.querySelector('svg'), g = el.querySelector('.vz-g'), rd = el.querySelector('.vz-read');
    let s;
    const draw = () => { const r = T.draw(s, sp, W, H); g.innerHTML = r.svg; rd.innerHTML = r.read || ''; el.querySelectorAll('[data-o]').forEach(o => { o.textContent = s[o.dataset.o]; }); };
    const reset = () => { s = Object.assign({}, sp.init || {}); (sp.ctl || []).forEach(c => { const i = el.querySelector(`[data-k="${c.k}"]`); if (s[c.k] == null) s[c.k] = c.v != null ? c.v : (c.opts ? c.opts[0][0] : c.min); i.value = s[c.k]; }); if (T.init) T.init(s, sp); draw(); };
    el.querySelectorAll('[data-k]').forEach(i => i.addEventListener('input', () => { s[i.dataset.k] = i.tagName === 'SELECT' ? i.value : +i.value; if (T.onCtl) T.onCtl(s, sp, i.dataset.k); draw(); }));
    el.querySelector('.vz-reset').addEventListener('click', reset);
    if (sp.drag) {
      let on = false;
      const world = e => { const r = svg.getBoundingClientRect(), w = T.world(s, sp); const px = (e.clientX - r.left) / r.width * W, py = (e.clientY - r.top) / r.height * H; return [w.x0 + px / W * (w.x1 - w.x0), w.y0 + (H - py) / H * (w.y1 - w.y0), px, py]; };
      svg.addEventListener('pointerdown', e => { on = true; svg.setPointerCapture(e.pointerId); T.drag(s, sp, ...world(e)); draw(); e.preventDefault(); });
      svg.addEventListener('pointermove', e => { if (!on) return; T.drag(s, sp, ...world(e)); draw(); });
      ['pointerup', 'pointercancel'].forEach(t => svg.addEventListener(t, () => { on = false; }));
      svg.tabIndex = 0; svg.addEventListener('keydown', e => { if (!T.key) return; if (T.key(s, sp, e.key)) { draw(); e.preventDefault(); } });
    }
    reset();
  });
};
V.types = {};
/* ===== M1: 2×2 matrix acting on vectors ===== */
const MATS = { s: [[2, 1], [1, 2]], d: [[3, 0], [0, 1]], f: [[1, 2], [2, 1]], j: [[2, 1], [0, 2]] };
const mv = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
const mm = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
function eig2(A) { const tr = A[0][0] + A[1][1], de = A[0][0] * A[1][1] - A[0][1] * A[1][0], D = tr * tr / 4 - de; if (D < -1e-12) return []; const r = Math.sqrt(Math.max(0, D)); const ls = D < 1e-12 ? [tr / 2] : [tr / 2 + r, tr / 2 - r]; return ls.map(l => { let v = Math.abs(A[0][1]) > 1e-12 ? [A[0][1], l - A[0][0]] : Math.abs(A[1][0]) > 1e-12 ? [l - A[1][1], A[1][0]] : (Math.abs(A[0][0] - l) < 1e-12 ? [1, 0] : [0, 1]); const n = Math.hypot(...v); return { l, v: [v[0] / n, v[1] / n] }; }); }
function pOf(name, A) { const I = [[1, 0], [0, 1]], A2 = mm(A, A), A3 = mm(A2, A), de = A[0][0] * A[1][1] - A[0][1] * A[1][0], Ai = [[A[1][1] / de, -A[0][1] / de], [-A[1][0] / de, A[0][0] / de]];
  const add = (...t) => t.reduce((s, [c, M]) => [[s[0][0] + c * M[0][0], s[0][1] + c * M[0][1]], [s[1][0] + c * M[1][0], s[1][1] + c * M[1][1]]], [[0, 0], [0, 0]]);
  return { A2: [add([1, A2]), l => l * l, 'A²', 'λ²'], A3I: [add([1, A3], [1, I]), l => l ** 3 + 1, 'A³ + I', 'λ³ + 1'], Ai: [Ai, l => 1 / l, 'A⁻¹', '1/λ'], lin: [add([2, A], [3, I]), l => 2 * l + 3, '2A + 3I', '2λ + 3'] }[name]; }
V.types.mat = {
  world: () => ({ x0: -4, x1: 4, y0: -3, y1: 3 }),
  init: s => { if (!s.v) s.v = [1.5, 0.5]; },
  drag: (s, sp, x, y) => { s.v = [Math.max(-3.8, Math.min(3.8, x)), Math.max(-2.8, Math.min(2.8, y))]; if (Math.hypot(...s.v) > 2.2) { const n = 2.2 / Math.hypot(...s.v); s.v = [s.v[0] * n, s.v[1] * n]; } },
  key: (s, sp, k) => { const d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[k]; if (!d) return false; s.v = [s.v[0] + d[0], s.v[1] + d[1]]; return true; },
  draw(s, sp, W, H) {
    const A = MATS[s.m || 's'], k = Kit(W, H, this.world()); k.axes(1);
    const E = eig2(A);
    if (sp.mode === 'grid') { // diagonalisation: grid in chosen basis, morphing I -> A
      const t = s.t / 100, M = [[1 + t * (A[0][0] - 1), t * A[0][1]], [t * A[1][0], 1 + t * (A[1][1] - 1)]];
      const B = s.basis === 'e' && E.length === 2 ? [E[0].v, E[1].v] : [[1, 0], [0, 1]];
      for (let i = -3; i <= 3; i++) { [[0, 1], [1, 0]].forEach(([p, q]) => { const a = [i * B[p][0] - 3 * B[q][0], i * B[p][1] - 3 * B[q][1]], b = [i * B[p][0] + 3 * B[q][0], i * B[p][1] + 3 * B[q][1]]; const A1 = mv(M, a), B1 = mv(M, b); k.line(A1[0], A1[1], B1[0], B1[1], p ? COL.vio : COL.pri, 1, ''); }); }
      const e1 = mv(M, B[0]), e2 = mv(M, B[1]); k.arrow(0, 0, e1[0], e1[1], COL.org, 3); k.arrow(0, 0, e2[0], e2[1], COL.grn, 3);
      const sq = s.basis === 'e' ? 'In the eigenvector grid the squares only stretch along the axes: that is D = diag(' + E.map(e => f2(e.l)).join(', ') + ').' : 'In the ordinary grid the squares get sheared and turned.';
      return { svg: k.svg(), read: `A = [${A[0].join(' ')}; ${A[1].join(' ')}], morph ${s.t}%. ${E.length < 2 ? '<b>Only one eigen-direction: NOT diagonalisable.</b>' : sq}` };
    }
    E.forEach(e => k.line(-4 * e.v[0], -4 * e.v[1], 4 * e.v[0], 4 * e.v[1], COL.grn, 1.5, '5 4'));
    const v = s.v, Av = mv(A, v); k.arrow(0, 0, Av[0], Av[1], COL.org, 3); k.arrow(0, 0, v[0], v[1], COL.pri, 3);
    let extra = '';
    if (sp.mode === 'p') { const P = pOf(s.p || 'A2', A), Pv = mv(P[0], v); const sc = Math.min(1, 3.6 / Math.max(1e-9, Math.hypot(...Pv))); k.arrow(0, 0, Pv[0] * sc, Pv[1] * sc, COL.vio, 2.5); extra = ` · <span style="color:${COL.vio}">${P[2]}v</span>${sc < 1 ? ' (shrunk to fit)' : ''}. Eigenvalues of ${P[2]}: ${E.map(e => P[3].replace('λ', f2(e.l)) + ' = ' + f2(P[1](e.l))).join(', ')}`; }
    k.dot(v[0], v[1], 9, COL.pri, ' fill-opacity=".25"'); k.text(v[0] + .1, v[1] + .15, 'v (drag)', COL.pri, 12, 'start', 1); k.text(Av[0] + .1, Av[1] - .3, 'Av', COL.org, 12, 'start', 1);
    const cr = v[0] * Av[1] - v[1] * Av[0], par = Math.abs(cr) < 0.06 * Math.hypot(...v) * Math.hypot(...Av) + 1e-9;
    const lam = (Av[0] * v[0] + Av[1] * v[1]) / (v[0] * v[0] + v[1] * v[1]);
    return { svg: k.svg(), read: `v = (${f2(v[0])}, ${f2(v[1])}), Av = (${f2(Av[0])}, ${f2(Av[1])}). ` + (par ? `<b style="color:${COL.grn}">v is an eigenvector: Av = ${f2(lam)}·v (λ = ${f2(lam)})</b>` : `Av points a different way, so v is not an eigenvector. Drag v onto a green dashed line.`) + extra };
  }
};
/* Cayley–Hamilton check panel (2×2, integer sliders) */
V.types.ch = {
  draw(s, sp, W, H) {
    const A = [[s.a, s.b], [s.c, s.d]], tr = s.a + s.d, de = s.a * s.d - s.b * s.c, A2 = mm(A, A);
    const Z = [[A2[0][0] - tr * A[0][0] + de, A2[0][1] - tr * A[0][1]], [A2[1][0] - tr * A[1][0], A2[1][1] - tr * A[1][1] + de]];
    const k = Kit(W, H, { x0: 0, x1: 1, y0: 0, y1: 1 }); const M = (x, y, m, lab, c) => { k.textPx(x, y - 30, lab, c, 12, 'middle', 1); k.add(`<rect x="${x - 34}" y="${y - 22}" width="68" height="44" rx="6" fill="#fff" stroke="${c}"/>`); m.forEach((r, i) => r.forEach((v, j) => k.textPx(x - 15 + j * 30, y - 4 + i * 18, f2(v), COL.ink, 13, 'middle'))); };
    M(45, 60, A2, 'A²', COL.pri); k.textPx(88, 64, '−' + (tr < 0 ? '(' + tr + ')' : tr), COL.ink, 13, 'middle', 1); M(135, 60, A, 'A', COL.pri); k.textPx(180, 64, (de < 0 ? '−' + (-de) : '+' + de), COL.ink, 13, 'middle', 1); M(225, 60, [[1, 0], [0, 1]], 'I', COL.pri); k.textPx(268, 64, '=', COL.ink, 15, 'middle', 1); M(305, 60, Z, 'result', COL.grn);
    k.textPx(W / 2, 140, `Characteristic equation: λ² − (${tr})λ + (${de}) = 0`, COL.ink, 13, 'middle', 1);
    k.textPx(W / 2, 168, 'Replace λ by A and the number by number·I …', COL.mute, 12, 'middle');
    k.textPx(W / 2, 196, Z.flat().every(v => Math.abs(v) < 1e-9) ? '… and you always get the zero matrix ✔' : '', COL.grn, 14, 'middle', 1);
    if (de !== 0) k.textPx(W / 2, 226, `So A⁻¹ = (${tr}·I − A) / ${de}`, COL.vio, 13, 'middle', 1); else k.textPx(W / 2, 226, '|A| = 0, so A⁻¹ does not exist', COL.red, 13, 'middle', 1);
    return { svg: k.svg(), read: `Try any numbers with the sliders: A² − (trace)A + |A|·I is <b>always</b> zero. That is Cayley–Hamilton.` };
  }
};
/* ===== M2: complex plane ===== */
const C = { mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]] };
V.types.cplx = {
  world: () => ({ x0: -4.4, x1: 4.4, y0: -3.2, y1: 3.2 }),
  drag: (s, sp, x, y) => { if (sp.mode === 'res') { s.cx = +x.toFixed(1); s.cy = +y.toFixed(1); } },
  key: (s, sp, k) => { const d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[k]; if (!d || sp.mode !== 'res') return false; s.cx = +(s.cx + d[0]).toFixed(1); s.cy = +(s.cy + d[1]).toFixed(1); return true; },
  draw(s, sp, W, H) {
    const k = Kit(W, H, this.world()); k.axes(1, ['Re', 'Im']);
    if (sp.mode === 'res') {
      const r = s.r / 10; let sum = 0, ins = [];
      k.ring(s.cx, s.cy, r, COL.pri, 2.5, '', 'rgba(36,87,214,.08)'); k.dot(s.cx, s.cy, 4, COL.pri);
      sp.poles.forEach(p => { const inside = Math.hypot(p.z[0] - s.cx, p.z[1] - s.cy) < r - 1e-9, on = Math.abs(Math.hypot(p.z[0] - s.cx, p.z[1] - s.cy) - r) < 0.05; if (inside) { sum += p.res; ins.push(p); } k.add(`<g><circle cx="${k.X(p.z[0])}" cy="${k.Y(p.z[1])}" r="${inside ? 11 : 7}" fill="${inside ? COL.org : '#fff'}" stroke="${on ? COL.red : COL.org}" stroke-width="2"/></g>`); k.text(p.z[0], p.z[1] + .35, (p.lab || 'z=' + p.z[0]) + '  Res ' + f2(p.res), inside ? COL.org : COL.mute, 11, 'middle', inside); });
      return { svg: k.svg(), read: `Circle |z − (${f2(s.cx)}${s.cy ? (s.cy > 0 ? '+' : '') + f2(s.cy) + 'i' : ''})| = ${f2(r)}. Poles inside: ${ins.length ? ins.map(p => p.lab || p.z[0]).join(', ') : 'none'} → ∮ f dz = 2πi × (${f2(sum)}) ${ins.length ? '' : '= 0 (Cauchy\'s theorem)'}` };
    }
    if (sp.mode === 'series') {
      const rs = sp.poles.map(p => Math.hypot(...p)).sort((a, b) => a - b), r = s.r / 10;
      const cols = ['rgba(18,145,91,.16)', 'rgba(122,63,209,.14)', 'rgba(224,112,0,.12)'];
      k.add(`<rect x="0" y="0" width="${W}" height="${H}" fill="${cols[rs.length]}"/>`); for (let i = rs.length - 1; i >= 0; i--) k.ring(0, 0, rs[i], COL.mute, 1.5, '4 3', '#fff'), k.ring(0, 0, rs[i], COL.mute, 1, '', cols[i]);
      sp.poles.forEach(p => { k.dot(p[0], p[1], 6, COL.red); k.text(p[0], p[1] + .3, 'pole ' + p[0], COL.red, 11, 'middle', 1); });
      k.ring(0, 0, r, COL.pri, 2.5); const reg = rs.filter(q => q < r).length;
      const names = sp.names; return { svg: k.svg(), read: `Your circle |z| = ${f2(r)} lies in region <b>${names[reg]}</b>. ${reg === 0 ? 'Inside every pole → only positive powers (Taylor series).' : reg === rs.length ? 'Outside every pole → only negative powers.' : 'Between poles → positive AND negative powers (Laurent series).'}` };
    }
    // line integral: walk along a path, accumulate ∫ f dz
    const paths = { yx: t => [t, t], yx2: t => [t, t * t] }, P = paths[s.path || 'yx'], N = 200, T = s.t / 100; let acc = [0, 0];
    const f = (x, y) => [x * x, -y]; // f = x² − iy  (May 2022 Q2B)
    const pts = []; for (let i = 0; i <= N; i++) pts.push(P(i / N));
    for (let i = 0; i < N * T; i++) { const a = P(i / N), b = P((i + 1) / N), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dz = [b[0] - a[0], b[1] - a[1]]; const fd = C.mul(f(...m), dz); acc = [acc[0] + fd[0], acc[1] + fd[1]]; }
    const kk = Kit(W, H, { x0: -0.3, x1: 1.5, y0: -0.25, y1: 1.2 }); kk.axes(0.5, ['x', 'y']); kk.path(pts, COL.mute, 2, '4 3'); kk.path(pts.slice(0, Math.round(N * T) + 1), COL.pri, 3.5);
    const cur = P(T); kk.dot(cur[0], cur[1], 7, COL.org); kk.dot(0, 0, 4, COL.ink); kk.dot(1, 1, 4, COL.ink); kk.text(1, 1.07, '1 + i', COL.ink, 12, 'middle', 1); kk.text(0.02, -0.14, '0', COL.ink, 12);
    return { svg: kk.svg(), read: `∫ (x² − iy) dz along ${s.path === 'yx2' ? 'y = x²' : 'y = x'} so far = <b>${f3(acc[0])} ${acc[1] < 0 ? '−' : '+'} ${f3(Math.abs(acc[1]))}i</b>${s.t == 100 ? (s.path === 'yx2' ? ' (= 5/6 + i/6)' : ' (= 5/6 − i/6)') + '. Switch the path: the answer changes, so f is not analytic.' : ''}` };
  }
};
/* ===== M3: sequences (stems) + z-plane with ROC ===== */
V.types.zt = {
  draw(s, sp, W, H) {
    const k = Kit(W, H, { x0: 0, x1: 1, y0: 0, y1: 1 }); const SW = W * .58, ZW = W - SW;
    let seq = [], poles = [], roc = [0, Infinity], read = '';
    const K = [-6, 10];
    if (sp.mode === 'def') { const a = s.a / 10; for (let i = K[0]; i <= K[1]; i++) seq.push([i, i >= 0 ? a ** i : 0]); poles = [[a, 0]]; roc = [a, Infinity]; read = `f(k) = ${a}ᵏ (k ≥ 0) → F(z) = z/(z − ${a}), ROC |z| > ${a}. ${a > 1 ? 'The stems grow, but the sum Σ (a/z)ᵏ still converges for big |z|.' : 'The stems shrink: the sum converges outside the circle |z| = ' + a + '.'}`; }
    if (sp.mode === 'std') { const c = s.c / 10, al = s.al / 100; for (let i = K[0]; i <= K[1]; i++) seq.push([i, i >= 0 ? c ** i * Math.cos(al * i) : 0]); poles = [[c * Math.cos(al), c * Math.sin(al)], [c * Math.cos(al), -c * Math.sin(al)]]; roc = [c, Infinity]; read = `cᵏ cos(αk) with c = ${c}, α = ${al}: the poles sit at c·e<sup>±iα</sup> (angle α, radius c). ROC |z| > ${c}.`; }
    if (sp.mode === 'conv') { const a = s.a / 10, b = s.b / 10; for (let i = K[0]; i <= K[1]; i++) { let v = 0; for (let m = 0; m <= i; m++) v += a ** m * b ** (i - m); seq.push([i, i >= 0 ? v : 0]); } poles = [[a, 0], [b, 0]]; roc = [Math.max(Math.abs(a), Math.abs(b)), Infinity]; read = `aᵏ * bᵏ (a = ${a}, b = ${b}): each stem is a running mix Σ aᵐbᵏ⁻ᵐ. In the z-world it is just F·G = z²/((z − ${a})(z − ${b})).`; }
    if (sp.mode === 'inv') { const [a, b] = sp.p; const ring = +s.ring; // F(z) = z/((z-a)(z-b)) = [z/(z-a) - z/(z-b)]/(a-b)
      const terms = [[a, 1 / (a - b)], [b, -1 / (a - b)]]; const bounds = [0, Math.min(a, b), Math.max(a, b), Infinity]; roc = [bounds[ring], bounds[ring + 1]];
      for (let i = K[0]; i <= K[1]; i++) { let v = 0; terms.forEach(([p, A]) => { const causal = roc[0] >= p; if (causal && i >= 0) v += A * p ** i; if (!causal && i <= -1) v -= A * p ** i; }); seq.push([i, v]); }
      poles = [[a, 0], [b, 0]]; read = `F(z) = z/((z − ${a})(z − ${b})), ROC ${ring == 0 ? '|z| < ' + bounds[1] : ring == 1 ? bounds[1] + ' < |z| < ' + bounds[2] : '|z| > ' + bounds[2]}: ${terms.map(([p]) => roc[0] >= p ? `pole ${p} → ${p}ᵏ runs forward (k ≥ 0)` : `pole ${p} → ${p}ᵏ runs backward (k ≤ −1)`).join('; ')}.`; }
    // stems
    const mx = Math.max(1e-9, ...seq.map(q => Math.abs(q[1]))), x0 = 22, x1 = SW - 8, yb = H / 2 + 10, sc = (H / 2 - 40) / mx, sx = i => x0 + (i - K[0]) / (K[1] - K[0]) * (x1 - x0);
    k.add(`<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${COL.mute}"/><line x1="${sx(0)}" y1="22" x2="${sx(0)}" y2="${H - 22}" stroke="${COL.line}"/>`);
    seq.forEach(([i, v]) => { const c = i < 0 ? COL.vio : COL.pri; k.add(`<line x1="${sx(i)}" y1="${yb}" x2="${sx(i)}" y2="${yb - v * sc}" stroke="${c}" stroke-width="2"/><circle cx="${sx(i)}" cy="${yb - v * sc}" r="3.5" fill="${v ? c : '#fff'}" stroke="${c}"/>`); });
    k.textPx(x0, 16, 'f(k)', COL.ink, 12, 'start', 1); k.textPx(x1, yb + 16, 'k', COL.mute, 11, 'end'); k.textPx(sx(0), H - 8, 'k = 0', COL.mute, 10, 'middle');
    // z-plane
    const R = Math.max(1.2, ...poles.map(p => Math.hypot(...p)), roc[0] < Infinity ? roc[0] : 0, roc[1] < Infinity ? roc[1] : 0) * 1.25, cx = SW + ZW / 2, cy = H / 2, pr = (ZW / 2 - 6) / R;
    k.add(`<rect x="${SW}" y="${cy - ZW / 2}" width="${ZW}" height="${ZW}" fill="${roc[1] === Infinity ? 'rgba(18,145,91,.18)' : '#fff'}" stroke="${COL.line}"/>`);
    if (roc[1] < Infinity) k.add(`<circle cx="${cx}" cy="${cy}" r="${roc[1] * pr}" fill="rgba(18,145,91,.18)"/>`);
    if (roc[0] > 0) k.add(`<circle cx="${cx}" cy="${cy}" r="${roc[0] * pr}" fill="#fff" stroke="${COL.grn}" stroke-dasharray="4 3"/>`);
    if (roc[1] < Infinity) k.add(`<circle cx="${cx}" cy="${cy}" r="${roc[1] * pr}" fill="none" stroke="${COL.grn}" stroke-dasharray="4 3"/>`);
    k.add(`<line x1="${SW}" y1="${cy}" x2="${W}" y2="${cy}" stroke="${COL.mute}"/><line x1="${cx}" y1="${cy - ZW / 2}" x2="${cx}" y2="${cy + ZW / 2}" stroke="${COL.mute}"/>`);
    poles.forEach(p => k.add(`<text x="${cx + p[0] * pr}" y="${cy - p[1] * pr + 5}" fill="${COL.red}" font-size="16" font-weight="700" text-anchor="middle">×</text>`));
    k.textPx(SW + 4, cy - ZW / 2 + 14, 'z-plane: green = ROC', COL.grn, 11, 'start', 1);
    return { svg: k.svg(), read };
  }
};
/* ===== M4: distributions ===== */
const lgam = x => { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, .1208650973866179e-2, -.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + .5) * Math.log(t); let s = 1.000000000190015; for (const c of g) s += c / ++y; return -t + Math.log(2.5066282746310005 * s / x); };
const npdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const tpdf = (t, n) => Math.exp(lgam((n + 1) / 2) - lgam(n / 2)) / Math.sqrt(n * Math.PI) * (1 + t * t / n) ** (-(n + 1) / 2);
const integ = (f, a, b, N) => { N = N || 400; const h = (b - a) / N; let s = f(a) + f(b); for (let i = 1; i < N; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const chipdf = (x, k) => x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lgam(k / 2));
const chiCrit = { 1: 3.841, 2: 5.991, 3: 7.815, 4: 9.488, 5: 11.07, 6: 12.592, 7: 14.067, 8: 15.507, 9: 16.919 };
V.types.dist = {
  world: (s, sp) => ({ x0: 0, x1: 1, y0: 0, y1: 1 }),
  drag(s, sp, x, y, px, py) { if (sp.mode !== 'chi') return; const D = sp.data[s.ds || 0], n = D.o.length, i = Math.max(0, Math.min(n - 1, Math.floor((px - 30) / (290 / n)))); const top = Math.max(...D.o, ...D.e) * 1.5; s.o[i] = Math.max(0, Math.round((210 - py) / 150 * top)); },
  init: (s, sp) => { if (sp.mode === 'chi') s.o = sp.data[s.ds || 0].o.slice(); },
  onCtl: (s, sp, k) => { if (k === 'ds') s.o = sp.data[s.ds].o.slice(); },
  draw(s, sp, W, H) {
    const k = Kit(W, H, { x0: 0, x1: 1, y0: 0, y1: 1 }), L = 30, R = W - 10, B = H - 40, Tp = 30;
    if (sp.mode === 'poi') {
      const m = s.m / 10, n = 12, P = []; let p = Math.exp(-m); for (let r = 0; r <= n; r++) { P.push(p); p = p * m / (r + 1); }
      const mx = Math.max(...P), bw = (R - L) / (n + 1);
      P.forEach((v, r) => { const h = v / mx * (B - Tp), hi = sp.hi && r >= sp.hi; k.add(`<rect x="${L + r * bw + 2}" y="${B - h}" width="${bw - 4}" height="${h}" fill="${hi ? COL.org : COL.pri}" rx="2"/>`); k.textPx(L + r * bw + bw / 2, B + 14, r, COL.mute, 10, 'middle'); if (v > .03) k.textPx(L + r * bw + bw / 2, B - h - 4, v.toFixed(2), COL.ink, 9, 'middle'); });
      const mxp = L + (m + .5) * bw; k.add(`<line x1="${mxp}" y1="${Tp - 10}" x2="${mxp}" y2="${B}" stroke="${COL.grn}" stroke-dasharray="4 3" stroke-width="2"/>`); k.textPx(mxp, Tp - 14, 'mean m = ' + m, COL.grn, 11, 'middle', 1);
      const ge = 1 - P[0] - P[1];
      return { svg: k.svg(), read: sp.hi ? `m = ${m}: P(X ≥ 2) = 1 − P(0) − P(1) = <b>${ge.toFixed(4)}</b> (orange bars). Mean = variance = ${m}.` : `m = ${m}: mean E(X) = ${m}, variance = ${m}, so E(X²) = Var + mean² = <b>${f3(m + m * m)}</b>.` };
    }
    if (sp.mode === 'nor') {
      const mu = sp.mu, sd = sp.sd, a = s.a / 10, b = s.b / 10, lo = Math.min(a, b), hi = Math.max(a, b);
      const X = z => L + (z + 3.6) / 7.2 * (R - L), Yp = v => B - v / .42 * (B - Tp);
      const pts = []; for (let z = -3.6; z <= 3.6001; z += .05) pts.push([X(z), Yp(npdf(z))]);
      const sh = [[X(lo), B]]; for (let z = lo; z <= hi + 1e-9; z += .02) sh.push([X(z), Yp(npdf(z))]); sh.push([X(hi), B]);
      k.add(`<path d="M${sh.map(p => p.join(',')).join(' L')}Z" fill="${COL.org}" fill-opacity=".35"/><path d="M${pts.map(p => p.join(',')).join(' L')}" fill="none" stroke="${COL.pri}" stroke-width="2.5"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="${COL.mute}"/>`);
      for (let z = -3; z <= 3; z++) { k.add(`<line x1="${X(z)}" y1="${B}" x2="${X(z)}" y2="${B + 4}" stroke="${COL.mute}"/>`); k.textPx(X(z), B + 15, (mu + z * sd), COL.ink, 10, 'middle'); k.textPx(X(z), B + 28, 'z=' + z, COL.mute, 9, 'middle'); }
      const P = integ(npdf, lo, hi); k.textPx((X(lo) + X(hi)) / 2, Yp(npdf((lo + hi) / 2)) + 20 > B - 6 ? B - 8 : Yp(.12), (P * 100).toFixed(1) + '%', COL.ink, 13, 'middle', 1);
      return { svg: k.svg(), read: `x from <b>${f2(mu + lo * sd)}</b> to <b>${f2(mu + hi * sd)}</b> (z = ${f2(lo)} to ${f2(hi)}): area = <b>${P.toFixed(4)}</b> → about <b>${Math.round(P * sp.N)}</b> of ${sp.N} ${sp.unit}.` };
    }
    if (sp.mode === 't') {
      const n = s.n, X = z => L + (z + 4) / 8 * (R - L), Yp = v => B - v / .42 * (B - Tp);
      const np = [], tp = []; for (let z = -4; z <= 4.001; z += .05) { np.push([X(z), Yp(npdf(z))]); tp.push([X(z), Yp(tpdf(z, n))]); }
      let lo = 1.5, hi = 15; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; (2 * integ(t => tpdf(t, n), m, 40, 800) > .05) ? lo = m : hi = m; } const tc = (lo + hi) / 2;
      k.add(`<path d="M${np.map(p => p.join(',')).join(' L')}" fill="none" stroke="${COL.mute}" stroke-width="2" stroke-dasharray="5 4"/><path d="M${tp.map(p => p.join(',')).join(' L')}" fill="none" stroke="${COL.org}" stroke-width="3"/><line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="${COL.mute}"/>`);
      [-tc, tc].forEach(c => k.add(`<line x1="${X(c)}" y1="${Tp}" x2="${X(c)}" y2="${B}" stroke="${COL.red}" stroke-width="2"/>`)); k.textPx(X(tc) + 4, Tp + 10, '±' + tc.toFixed(3), COL.red, 11, 'start', 1);
      for (let z = -4; z <= 4; z += 2) k.textPx(X(z), B + 14, z, COL.mute, 10, 'middle');
      k.textPx(L + 4, Tp, 'orange: t (d.f. ' + n + ')   dashed: normal', COL.ink, 11, 'start', 1);
      return { svg: k.svg(), read: `With d.f. = ${n} the t-curve has fatter tails, so you need |t| > <b>${tc.toFixed(3)}</b> (5%, two-tailed) instead of 1.96. As d.f. grows, t → normal.` };
    }
    if (sp.mode === 'chi') {
      const D = sp.data[s.ds || 0], o = s.o, tot = o.reduce((a, b) => a + b, 0), E = D.ratio ? D.ratio.map(r => r / D.ratio.reduce((a, b) => a + b, 0) * tot) : o.map(() => tot / o.length);
      const chi = o.reduce((a, v, i) => a + (v - E[i]) ** 2 / E[i], 0), df = o.length - 1, cr = chiCrit[df], n = o.length, bw = (R - 10 - L) / n, top = Math.max(...D.o, ...D.e) * 1.5, h = v => v / top * (B - 40 - 30 + 10);
      o.forEach((v, i) => { const x = L + i * bw; k.add(`<rect x="${x + 4}" y="${B - h(v)}" width="${bw - 8}" height="${h(v)}" fill="${COL.pri}" rx="2"/><line x1="${x + 2}" y1="${B - h(E[i])}" x2="${x + bw - 2}" y2="${B - h(E[i])}" stroke="${COL.org}" stroke-width="3"/>`); k.textPx(x + bw / 2, B + 14, D.lab[i], COL.mute, 10, 'middle'); k.textPx(x + bw / 2, B - h(v) - 4, v, COL.ink, 10, 'middle'); });
      k.add(`<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="${COL.mute}"/>`); k.textPx(L, 16, 'blue = observed O (drag a bar)   orange = expected E', COL.ink, 11, 'start', 1);
      return { svg: k.svg(), read: `χ² = Σ(O − E)²/E = <b>${chi.toFixed(3)}</b>, d.f. ${df}, 5% table value ${cr}: <b style="color:${chi < cr ? COL.grn : COL.red}">${chi < cr ? 'accept H₀ (fits)' : 'reject H₀ (does not fit)'}</b>.` };
    }
    return { svg: '' };
  }
};
/* ===== M5: 2-D linear programming ===== */
function lpCorners(cons) { const lines = cons.concat([{ a: 1, b: 0, c: 0, op: '>=' }, { a: 0, b: 1, c: 0, op: '>=' }]), pts = [];
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) { const p = lines[i], q = lines[j], d = p.a * q.b - p.b * q.a; if (Math.abs(d) < 1e-12) continue; pts.push({ x: (p.c * q.b - p.b * q.c) / d, y: (p.a * q.c - p.c * q.a) / d }); }
  const ok = P => P.x > -1e-9 && P.y > -1e-9 && cons.every(c => { const v = c.a * P.x + c.b * P.y; return c.op === '<=' ? v <= c.c + 1e-9 : c.op === '>=' ? v >= c.c - 1e-9 : Math.abs(v - c.c) < 1e-9; });
  const uniq = []; pts.forEach(P => { if (!uniq.some(Q => Math.hypot(P.x - Q.x, P.y - Q.y) < 1e-9)) uniq.push(P); }); uniq.forEach(P => { P.ok = ok(P); }); return uniq; }
V.types.lp = {
  draw(s, sp, W, H) {
    const w = sp.win, k = Kit(W, H, w), cons = sp.cons; k.axes(sp.step || 1, sp.axl || ['x₁', 'x₂']);
    const pts = lpCorners(cons), feas = pts.filter(p => p.ok), zf = p => sp.obj[0] * p.x + sp.obj[1] * p.y;
    // feasible polygon (clip to window if unbounded)
    const box = [{ x: w.x1, y: 0 }, { x: w.x1, y: w.y1 }, { x: 0, y: w.y1 }].concat(feas).filter(P => P.x > -1e-9 && P.y > -1e-9 && cons.every(c => { const v = c.a * P.x + c.b * P.y; return c.op === '<=' ? v <= c.c + 1e-9 : v >= c.c - 1e-9; }));
    const cx = box.reduce((a, p) => a + p.x, 0) / box.length, cy = box.reduce((a, p) => a + p.y, 0) / box.length; box.sort((p, q) => Math.atan2(p.y - cy, p.x - cx) - Math.atan2(q.y - cy, q.x - cx));
    if (box.length > 2) k.poly(box.map(p => [p.x, p.y]), COL.grn, COL.grn, .22);
    cons.forEach((c, i) => { const P = c.b ? [[w.x0, (c.c - c.a * w.x0) / c.b], [w.x1, (c.c - c.a * w.x1) / c.b]] : [[c.c / c.a, w.y0], [c.c / c.a, w.y1]]; k.path(P, COL.mute, 1.5); });
    const best = feas.reduce((b, p) => (b == null || (sp.max ? zf(p) > zf(b) : zf(p) < zf(b))) ? p : b, null);
    if (sp.mode === 'basic') { pts.forEach(p => { if (p.x < w.x0 || p.y < w.y0 || p.x > w.x1 || p.y > w.y1) return; k.dot(p.x, p.y, 6, p.ok ? COL.grn : COL.red); }); }
    else feas.forEach(p => k.dot(p.x, p.y, 5, COL.grn));
    // objective line at level Z
    const Z = s.z / 100 * (best ? zf(best) * 1.25 : 10) + (sp.max ? 0 : 0);
    const OL = sp.obj[1] ? [[w.x0, (Z - sp.obj[0] * w.x0) / sp.obj[1]], [w.x1, (Z - sp.obj[0] * w.x1) / sp.obj[1]]] : [[Z / sp.obj[0], w.y0], [Z / sp.obj[0], w.y1]];
    k.path(OL, COL.org, 2.5, '7 4');
    let read = '';
    if (sp.mode === 'walk') { const path = sp.path; const st = Math.min(s.st, path.length - 1); for (let i = 1; i <= st; i++) k.arrow(path[i - 1][0], path[i - 1][1], path[i][0], path[i][1], COL.vio, 3); const P = path[st]; k.dot(P[0], P[1], 9, COL.vio, ' fill-opacity=".85"'); read = `Step ${st}: at corner (${f2(P[0])}, ${f2(P[1])}), z = <b>${f2(sp.obj[0] * P[0] + sp.obj[1] * P[1])}</b>. ${st === path.length - 1 ? '<b>No neighbouring corner is better, so this is optimal.</b>' : (sp.dual ? 'Cheap, but still outside the green region (a constraint is broken). Fix the worst broken constraint →' : 'Move to the better neighbouring corner →')}`; }
    else if (sp.mode === 'basic') read = `Every crossing of two lines is a basic solution: <b style="color:${COL.grn}">green</b> = feasible (all ≥ 0 and obeys every constraint), <b style="color:${COL.red}">red</b> = infeasible. The best green one is optimal: (${f2(best.x)}, ${f2(best.y)}), z = ${f2(zf(best))}.`;
    else read = `Objective line ${sp.obj[0]}${sp.axv[0]} + ${sp.obj[1]}${sp.axv[1]} = <b>${f2(Z)}</b>. ${sp.max ? 'Slide it up' : 'Slide it down'}: the last green corner it touches is the optimum (${f2(best.x)}, ${f2(best.y)}), ${sp.max ? 'max' : 'min'} = <b>${f2(zf(best))}</b>.${sp.note ? ' ' + sp.note : ''}`;
    if (best && sp.mode !== 'basic') { k.dot(best.x, best.y, 9, 'none', ` stroke="${COL.org}" stroke-width="3"`); }
    return { svg: k.svg(), read };
  }
};
/* ===== M6: contour plots (quadratic f) ===== */
V.types.nlp = {
  world: (s, sp) => sp.win,
  init: (s, sp) => { s.p = sp.p0.slice(); },
  drag(s, sp, x, y) { let p = [x, y]; if (sp.mode === 'lag') { const [a, b, c] = sp.g, t = (c - a * x - b * y) / (a * a + b * b); p = [x + a * t, y + b * t]; } if (sp.mode === 'kt') { const [a, b, c] = sp.g; const v = a * x + b * y - c; if (v > 0) { const t = -v / (a * a + b * b); p = [x + a * t, y + b * t]; } } s.p = [Math.max(sp.win.x0, Math.min(sp.win.x1, p[0])), Math.max(sp.win.y0, Math.min(sp.win.y1, p[1]))]; },
  key(s, sp, k) { const d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[k]; if (!d) return false; this.drag(s, sp, s.p[0] + d[0], s.p[1] + d[1]); return true; },
  draw(s, sp, W, H) {
    const k = Kit(W, H, sp.win); k.axes(1, ['x₁', 'x₂']);
    const [A, B, Cc, D, E] = sp.f; // f = A x² + B y² + C xy + D x + E y + F
    const f = (x, y) => A * x * x + B * y * y + Cc * x * y + D * x + E * y + (sp.F || 0), gr = (x, y) => [2 * A * x + Cc * y + D, 2 * B * y + Cc * x + E];
    const det = 4 * A * B - Cc * Cc, cx = (Cc * E - 2 * B * D) / det, cy = (Cc * D - 2 * A * E) / det, fc = f(cx, cy);
    if (sp.mode === 'kt') { const [a, b, c] = sp.g, w = sp.win; const P = [[w.x0, (c - a * w.x0) / b], [w.x1, (c - a * w.x1) / b], [w.x1, w.y0 - 50], [w.x0, w.y0 - 50]]; k.poly(P, COL.grn, 'none', .14); }
    sp.levels.forEach((L, i) => { const pts = []; for (let t = 0; t <= 2 * Math.PI + 1e-9; t += Math.PI / 60) { const u = [Math.cos(t), Math.sin(t)], q = A * u[0] * u[0] + B * u[1] * u[1] + Cc * u[0] * u[1], r2 = (L - fc) / q; if (r2 <= 0) return; pts.push([cx + Math.sqrt(r2) * u[0], cy + Math.sqrt(r2) * u[1]]); } k.path(pts, i === sp.hl ? COL.org : COL.vio, i === sp.hl ? 2.5 : 1.2, i === sp.hl ? '' : ''); });
    k.add(`<text x="${k.X(cx)}" y="${k.Y(cy) + 5}" fill="${COL.vio}" font-size="15" font-weight="700" text-anchor="middle">+</text>`);
    if (sp.g) { const [a, b, c] = sp.g, w = sp.win; k.path(b ? [[w.x0, (c - a * w.x0) / b], [w.x1, (c - a * w.x1) / b]] : [[c / a, w.y0], [c / a, w.y1]], COL.grn, 3); }
    const p = s.p, g = gr(...p), gn = Math.hypot(...g), sc = gn > 1e-9 ? 0.9 / gn : 0; if (gn > 1e-6) k.arrow(p[0], p[1], p[0] + g[0] * sc, p[1] + g[1] * sc, COL.red, 2.5);
    let read = `f(${f2(p[0])}, ${f2(p[1])}) = <b>${f3(f(...p))}</b>. Red arrow = ∇f (uphill).`;
    if (sp.g) { const [a, b] = sp.g, n = Math.hypot(a, b); k.arrow(p[0], p[1], p[0] + a / n * .9, p[1] + b / n * .9, COL.grn, 2.5); const cr = g[0] * b - g[1] * a, par = Math.abs(cr) < 0.04 * gn * n + 1e-6; const lam = (g[0] * a + g[1] * b) / (n * n); if (sp.mode === 'lag') read += par ? ` <b style="color:${COL.grn}">∇f ∥ ∇g: the level curve just touches the line. λ = ${f2(lam)}. Optimum!</b>` : ' Slide the point along the green line until the red and green arrows line up.'; else { const onB = Math.abs(sp.g[0] * p[0] + sp.g[1] * p[1] - sp.g[2]) < 1e-6; read += onB ? (par && lam >= 0 ? ` <b style="color:${COL.grn}">On the fence, ∇f = λ∇h with λ = ${f2(lam)} ≥ 0: KT point.</b>` : ` On the fence: λ = ${f2(lam)}${lam < 0 ? ' (< 0, rejected)' : ''}. Slide along it.`) : ' Inside the region (λ = 0); the peak (+) is outside, so you get pushed onto the fence.'; } }
    else read += gn < 0.05 ? ` <b style="color:${COL.grn}">∇f = 0: stationary point (the bottom of the bowl).</b>` : ' Drag the point to where the arrow vanishes.';
    k.dot(p[0], p[1], 9, COL.pri, ' fill-opacity=".85"');
    return { svg: k.svg(), read };
  }
};
/* ---------- per-concept specs ---------- */
const S = V.specs;
const matCtl = [{ k: 'm', label: 'Matrix A', opts: [['s', '[2 1; 1 2] (symmetric)'], ['d', '[3 0; 0 1] (diagonal)'], ['f', '[1 2; 2 1] (one λ negative)'], ['j', '[2 1; 0 2] (repeated λ)']] }];
S['m1.eig'] = { type: 'mat', drag: 1, title: 'Drag a vector v and watch Av; eigenvectors are where they line up', ctl: matCtl, cap: 'Drag the blue arrow v. Most of the time Av (orange) turns away from it. On the green dashed lines Av points along v: those are the eigenvectors, and the stretch is λ.' };
S['m1.pA'] = { type: 'mat', mode: 'p', drag: 1, title: 'Eigenvalues of p(A)', ctl: matCtl.concat([{ k: 'p', label: 'p(A)', opts: [['A2', 'A²'], ['A3I', 'A³ + I'], ['Ai', 'A⁻¹'], ['lin', '2A + 3I']] }]), cap: 'Put v on a green line (an eigenvector). The purple arrow p(A)v stays on the same line, stretched by p(λ). Same eigenvectors, eigenvalues pushed through the formula.' };
S['m1.ch'] = { type: 'ch', title: 'Cayley–Hamilton check panel', ctl: [['a', 2], ['b', 1], ['c', 1], ['d', 2]].map(([k, v]) => ({ k, label: k, min: -3, max: 3, step: 1, v })), cap: 'Pick any 2×2 matrix. A² − (trace)·A + |A|·I comes out as the zero matrix every time: the matrix obeys its own characteristic equation.' };
S['m1.diag'] = { type: 'mat', mode: 'grid', title: 'Diagonalisation as changing the axes', ctl: [{ k: 'm', label: 'Matrix A', opts: matCtl[0].opts }, { k: 'basis', label: 'Grid', opts: [['std', 'ordinary x, y grid'], ['e', 'eigenvector grid']] }, { k: 't', label: 'Apply A:', min: 0, max: 100, step: 5, v: 100 }], cap: 'Switch the grid to the "eigenvector grid": A then only stretches each axis (no shear, no turn). That is M⁻¹AM = D. With a repeated λ ([2 1; 0 2]) there is only one eigen-direction, so it cannot be diagonalised.' };
S['m2.line'] = { type: 'cplx', mode: 'line', title: 'Walking along a path and adding f dz', ctl: [{ k: 'path', label: 'Path', opts: [['yx', 'y = x'], ['yx2', 'y = x²']] }, { k: 't', label: 'Walk', min: 0, max: 100, step: 1, v: 100 }], cap: 'Slide "Walk" to move along the path from 0 to 1 + i while the running total of f dz updates (May 2022 Q2B). The two paths give different answers because x² − iy is not analytic.' };
const poles1 = [{ z: [1, 0], res: -1 }, { z: [2, 0], res: 4 }];
S['m2.cauchy'] = { type: 'cplx', mode: 'res', drag: 1, title: 'A contour and the poles it encloses', init: { cx: 0, cy: 0 }, poles: poles1, ctl: [{ k: 'r', label: 'Radius (×0.1)', min: 2, max: 40, step: 1, v: 5 }], cap: 'f = z²/((z − 1)(z − 2)). Drag the circle\'s centre and change its radius. No pole inside means the integral is 0 (Cauchy). Each pole inside adds 2πi × its residue.' };
S['m2.series'] = { type: 'cplx', mode: 'series', title: 'Taylor disc and Laurent rings', poles: [[-1, 0], [-3, 0]], names: ['|z| < 1', '1 < |z| < 3', '|z| > 3'], ctl: [{ k: 'r', label: 'Your |z| (×0.1)', min: 2, max: 42, step: 1, v: 5 }], cap: 'f = 1/(z² + 4z + 3), with poles at −1 and −3 (Dec 2022 Q3b). The poles cut the plane into a disc and rings, and each one has its own series. Move the blue circle between them.' };
S['m2.res'] = { type: 'cplx', mode: 'res', drag: 1, title: 'Residue theorem', init: { cx: 0, cy: 0 }, poles: [{ z: [1, 0], res: 2 }, { z: [-1, 0], res: -1 }], ctl: [{ k: 'r', label: 'Radius (×0.1)', min: 2, max: 40, step: 1, v: 20 }], cap: 'f = (3z² + z)/(z² − 1) (May 2025 Q5a). With |z| = 2 both poles are inside: 2πi(2 − 1) = 2πi. Shrink or move the circle to leave a pole out.' };
S['m3.def'] = { type: 'zt', mode: 'def', title: 'Sequence aᵏ and its ROC', ctl: [{ k: 'a', label: 'a (×0.1)', min: 2, max: 25, step: 1, v: 8 }], cap: 'Left: the sequence as stems. Right: the z-plane with the pole × at z = a. The sum Σ aᵏz⁻ᵏ only converges where |z| > |a|, shown as the green ROC outside the dashed circle.' };
S['m3.props'] = { type: 'zt', mode: 'conv', title: 'Convolution of aᵏ and bᵏ', ctl: [{ k: 'a', label: 'a (×0.1)', min: -10, max: 12, step: 1, v: 5 }, { k: 'b', label: 'b (×0.1)', min: -10, max: 12, step: 1, v: -10 }], cap: 'The stems are the running mix (aᵏ * bᵏ)(k) = Σ aᵐbᵏ⁻ᵐ. Default a = 1/2, b = −1 (cos πk) is Dec 2022 Q5a. Its transform is simply F(z)·G(z).' };
S['m3.std'] = { type: 'zt', mode: 'std', title: 'Damped cosine cᵏ cos αk', ctl: [{ k: 'c', label: 'c (×0.1)', min: 3, max: 20, step: 1, v: 9 }, { k: 'al', label: 'α (×0.01 rad)', min: 0, max: 314, step: 1, v: 79 }], cap: 'The stems swing back and forth (cos αk) and shrink or grow with cᵏ. The two poles sit at radius c and angle ±α, and the ROC is |z| > c.' };
S['m3.inv'] = { type: 'zt', mode: 'inv', p: [1, 2], title: 'Inverse Z: the ROC decides direction', init: { ring: '2' }, ctl: [{ k: 'ring', label: 'ROC', opts: [['2', '|z| > 2'], ['1', '1 < |z| < 2'], ['0', '|z| < 1']] }], cap: 'F(z) = z/((z − 1)(z − 2)) (May 2022 Q4C). Change the ROC: the same F(z) gives forward-running (blue, k ≥ 0) or backward-running (purple, k ≤ −1) pieces.' };
S['m3.roc2'] = { type: 'zt', mode: 'inv', p: [2, 3], title: 'Same F(z), three ROCs', init: { ring: '1' }, ctl: [{ k: 'ring', label: 'ROC', opts: [['0', '|z| < 2'], ['1', '2 < |z| < 3'], ['2', '|z| > 3']] }], cap: 'F(z) = z/((z − 2)(z − 3)), the shape asked 4 times. Inside both poles everything runs backward, in the ring it is two-sided, and outside everything runs forward.' };
S['m4.rv'] = { type: 'dist', mode: 'poi', title: 'Mean, variance and E(X²)', ctl: [{ k: 'm', label: 'mean m (×0.1)', min: 1, max: 60, step: 1, v: 20 }], cap: 'The green line is the mean (the balance point of the bars). For Poisson the variance equals m too, so E(X²) = m + m². At m = 2 this gives 6 (May 2022 MCQ).' };
S['m4.poi'] = { type: 'dist', mode: 'poi', hi: 2, title: 'Poisson bar chart', ctl: [{ k: 'm', label: 'm (×0.1)', min: 1, max: 60, step: 1, v: 10 }], cap: 'Small m piles the bars up at 0 and 1; bigger m spreads them out. The orange bars are "2 or more", i.e. 1 − P(0) − P(1).' };
S['m4.nor'] = { type: 'dist', mode: 'nor', mu: 68, sd: 4, N: 500, unit: 'students', title: 'Normal curve with a shaded area', ctl: [{ k: 'a', label: 'from z (×0.1)', min: -35, max: 35, step: 0.5, v: -7.5 }, { k: 'b', label: 'to z (×0.1)', min: -35, max: 35, step: 0.5, v: 7.5 }], cap: 'Heights of 500 students, μ = 68, σ = 4 (asked 3 times). Move the two sliders: the shaded area is the probability, and × 500 gives "how many students".' };
S['m4.t'] = { type: 'dist', mode: 't', title: 't-distribution vs normal', ctl: [{ k: 'n', label: 'degrees of freedom', min: 1, max: 30, step: 1, v: 11 }], cap: 'Small samples are noisier, so the t-curve has fatter tails than the normal. The red lines show the 5% two-tailed cut-off, which drops towards 1.96 as d.f. grows.' };
S['m4.chi'] = { type: 'dist', mode: 'chi', drag: 1, title: 'Observed vs expected bars', data: [{ o: [15, 20, 25, 15, 29, 28], e: [22, 22, 22, 22, 22, 22], lab: ['1', '2', '3', '4', '5', '6'] }, { o: [882, 313, 287, 118], e: [900, 300, 300, 100], ratio: [9, 3, 3, 1], lab: ['RY', 'WY', 'RG', 'WG'] }, { o: [13, 15, 9, 11, 12, 10, 14], e: [12, 12, 12, 12, 12, 12, 12], lab: ['M', 'T', 'W', 'Th', 'F', 'Sa', 'Su'] }], init: { ds: '0' }, ctl: [{ k: 'ds', label: 'Data', opts: [['0', 'Die, 132 throws (Dec 2025)'], ['1', 'Mendel 9:3:3:1 (May 2023)'], ['2', 'Accidents per day (May 2022)']] }], cap: 'Drag a blue bar up or down. χ² adds up the squared gaps between the blue bars and the orange lines. Big gaps mean a big χ², which means reject H₀.' };
const LP1 = { cons: [{ a: 1, b: 2, c: 6, op: '<=' }, { a: 4, b: 3, c: 12, op: '<=' }], obj: [7, 5], max: 1, win: { x0: -0.5, x1: 6.5, y0: -0.5, y1: 4.5 }, axv: ['x₁', 'x₂'] };
S['m5.basic'] = Object.assign({ type: 'lp', mode: 'basic', title: 'Basic solutions are line crossings', ctl: [{ k: 'z', label: 'objective level %', min: 0, max: 100, step: 1, v: 80 }], cap: 'Max 7x₁ + 5x₂, x₁ + 2x₂ ≤ 6, 4x₁ + 3x₂ ≤ 12 (May 2022 Q2E). Every crossing of two boundary lines is a basic solution. Only the green ones are feasible, and the best green one wins.' }, LP1);
S['m5.smx'] = Object.assign({ type: 'lp', mode: 'walk', path: [[0, 0], [3, 0]], title: 'Simplex walks corner to corner', ctl: [{ k: 'st', label: 'Simplex step', min: 0, max: 1, step: 1, v: 0 }, { k: 'z', label: 'objective level %', min: 0, max: 100, step: 1, v: 80 }], cap: 'Simplex starts at the origin (all slacks) and moves to the neighbouring corner that raises z most. Here one step reaches (3, 0), z = 21, and no neighbour is better.' }, LP1);
S['m5.bigm'] = { type: 'lp', title: 'A ≥ constraint cuts the origin off', cons: [{ a: 2, b: 1, c: 2, op: '<=' }, { a: 1, b: 3, c: 3, op: '>=' }], obj: [3, -2], max: 1, win: { x0: -0.3, x1: 3.3, y0: -0.3, y1: 2.5 }, step: 0.5, axv: ['x₁', 'x₂'], ctl: [{ k: 'z', label: 'objective level %', min: -200, max: 100, step: 1, v: 0 }], note: 'The origin is NOT in the green region, so simplex has no natural start; artificial variables with penalty −M get it started.', cap: 'Dec 2023 Q3c: max 3x₁ − 2x₂, 2x₁ + x₂ ≤ 2, x₁ + 3x₂ ≥ 3. The ≥ constraint pushes the region away from the origin, which is why Big-M is needed.' };
S['m5.dual'] = { type: 'lp', title: 'The dual of May 2022 Q2E', cons: [{ a: 1, b: 4, c: 7, op: '>=' }, { a: 2, b: 3, c: 5, op: '>=' }], obj: [6, 12], max: 0, win: { x0: -0.5, x1: 7.5, y0: -0.4, y1: 3.2 }, axl: ['y₁', 'y₂'], axv: ['y₁', 'y₂'], ctl: [{ k: 'z', label: 'objective level %', min: 0, max: 100, step: 1, v: 100 }], note: 'Primal max = 21 = dual min: the same number from both sides.', cap: 'Dual: min 6y₁ + 12y₂, y₁ + 4y₂ ≥ 7, 2y₁ + 3y₂ ≥ 5. Rows became columns: the primal\'s right-hand sides 6, 12 are now the costs. Slide the line down to the minimum, 21.' };
S['m5.dsx'] = { type: 'lp', mode: 'walk', dual: 1, path: [[0, 0], [0, 2], [0.6, 1.2]], title: 'Dual simplex: from cheap-but-infeasible to feasible', cons: [{ a: 3, b: 1, c: 3, op: '>=' }, { a: 4, b: 3, c: 6, op: '>=' }, { a: 1, b: 2, c: 3, op: '<=' }], obj: [2, 1], max: 0, win: { x0: -0.2, x1: 3.3, y0: -0.2, y1: 3.3 }, step: 0.5, axv: ['x₁', 'x₂'], ctl: [{ k: 'st', label: 'Dual simplex step', min: 0, max: 2, step: 1, v: 0 }, { k: 'z', label: 'objective level %', min: 0, max: 100, step: 1, v: 80 }], cap: 'May 2024 Q6c: min 2x₁ + x₂. Dual simplex starts at the origin (cheapest, but it breaks the ≥ constraints) and fixes the worst broken constraint each step, ending at (3/5, 6/5), z = 12/5.' };
S['m6.unc'] = { type: 'nlp', drag: 1, title: 'Bowl-shaped f: where the slope is zero', f: [1, 1, 0, -8, -10], F: 100 - 36, win: { x0: -0.5, x1: 8.5, y0: -0.5, y1: 8.5 }, p0: [1.5, 2], levels: [25, 29, 36, 45, 56], cap: 'A 2-D slice of May 2022 Q3F: f = (x₁ − 4)² + (x₂ − 5)² + 23. Drag the blue point. The red ∇f arrow shrinks to nothing at the bottom (4, 5): set all partial derivatives to 0.' };
S['m6.lag'] = { type: 'nlp', mode: 'lag', drag: 1, title: 'Lagrange: a level curve touching the constraint', f: [-1, -1, 0, 4, 8], win: { x0: -1, x1: 5.5, y0: -0.5, y1: 6 }, g: [1, 1, 4], p0: [3.5, 0.5], levels: [10, 14, 16, 18, 19.5], hl: 3, cap: 'May 2023 Q5a: max 4x₁ + 8x₂ − x₁² − x₂² on x₁ + x₂ = 4. The point can only slide along the green line. At (1, 3) the orange level curve just touches it and ∇f = λ∇g with λ = 2.' };
S['m6.kt'] = { type: 'nlp', mode: 'kt', drag: 1, title: 'Kuhn–Tucker: the fence binds', f: [-2, -1, 0, 10, 4], win: { x0: -0.5, x1: 4, y0: -0.5, y1: 4.5 }, g: [2, 1, 5], p0: [0.8, 0.8], levels: [8, 12, 14, 91 / 6, 16.5], hl: 3, cap: 'May 2022 Q2F: max 10x₁ + 4x₂ − 2x₁² − x₂² with 2x₁ + x₂ ≤ 5 (green = allowed). The peak (+) is outside, so the best point sits on the fence at (11/6, 4/3) with λ ≥ 0.' };
})();
