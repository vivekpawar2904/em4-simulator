/* EM-4 Simulator — Module 2: Complex integration (line integrals, Cauchy integral formula, residues, Laurent series) */
(function (E) {
'use strict';
const { Q, C } = E; const q = E.q;
const m2 = E.m2 = {};
const TWO_PI_I = new C(0, 2 * Math.PI);

/* integrate a complex function of real t on [a,b] (composite Simpson) */
m2.simpson = function (F, a, b, n = 4000) {
  if (n % 2) n++; const h = (b - a) / n; let s = F(a).add(F(b));
  for (let k = 1; k < n; k++) s = s.add(F(a + k * h).scale(k % 2 ? 4 : 2));
  return s.scale(h / 3);
};
/* numeric Cauchy-Riemann test: is f(x,y) analytic at a few points? */
m2.isAnalytic = function (f) {
  const pts = [[0.31, 0.27], [0.73, -0.41], [-0.52, 0.66], [1.13, 0.9]]; const h = 1e-5;
  try {
    for (const [x, y] of pts) {
      const v = (X, Y) => f({ x: X, y: Y, z: new C(X, Y) });
      const fx = v(x + h, y).sub(v(x - h, y)).scale(1 / (2 * h)), fy = v(x, y + h).sub(v(x, y - h)).scale(1 / (2 * h));
      const d = fy.sub(fx.mul(new C(0, 1))).abs(); if (!(d < 1e-5 * Math.max(1, fx.abs()))) return false;
    }
    return true;
  } catch (e) { return false; }
};

/* path: {type:'line', z1, z2} | {type:'yx', g:'x^2', x1, x2} | {type:'xy', g:'y^2', y1, y2} | {type:'arc', c, r, t1, t2} | {type:'poly', pts:[...]} */
m2.lineIntegral = function (fsrc, path) {
  const f = E.parseExpr(fsrc); const F = (x, y) => f({ x, y, z: new C(x, y) });
  const steps = []; let total = new C(0, 0);
  const analytic = m2.isAnalytic(f);
  const seg = (zt, dzt, a, b) => m2.simpson(t => { const z = zt(t); return F(z.re, z.im).mul(dzt(t)); }, a, b);
  const d = 1e-3; const D5 = (G, x) => (-G(x + 2 * d) + 8 * G(x + d) - 8 * G(x - d) + G(x - 2 * d)) / (12 * d);
  if (path.type === 'line' || path.type === 'poly') {
    const pts = path.type === 'line' ? [path.z1, path.z2] : path.pts;
    for (let k = 0; k + 1 < pts.length; k++) {
      const A = E.parseComplex(pts[k]), B = E.parseComplex(pts[k + 1]), D = B.sub(A);
      const I = seg(t => A.add(D.scale(t)), () => D, 0, 1); total = total.add(I);
      steps.push('Segment ' + (k + 1) + ': from \\(' + E.ctex(A) + '\\) to \\(' + E.ctex(B) + '\\): put \\(z = ' + E.ctex(A) + ' + (' + E.ctex(D) + ')t,\\; 0 \\le t \\le 1\\), so \\(x = ' + E.fmt(A.re) + (D.re ? ' + ' + E.fmt(D.re) + 't' : '') + ',\\; y = ' + E.fmt(A.im) + (D.im ? ' + ' + E.fmt(D.im) + 't' : '') + ',\\; dz = (' + E.ctex(D) + ')\\,dt\\). Integral over this segment \\(= ' + E.ctex(I, 4) + '\\)');
    }
  } else if (path.type === 'yx') {
    const g = E.parseExpr(path.g), G = x => g({ x }).re, x1 = E.evalReal(path.x1), x2 = E.evalReal(path.x2);
    total = seg(x => new C(x, G(x)), x => new C(1, D5(G, x)), x1, x2);
    steps.push('Along \\(y = ' + path.g + '\\): put \\(x = t\\), \\(y = ' + path.g.replace(/x/g, 't') + '\\), so \\(z = t + i(' + path.g.replace(/x/g, 't') + ')\\) and \\(dz = (1 + i\\,\\tfrac{dy}{dt})\\,dt\\), with t from ' + E.fmt(x1) + ' to ' + E.fmt(x2) + '.');
  } else if (path.type === 'xy') {
    const g = E.parseExpr(path.g), G = y => g({ y }).re, y1 = E.evalReal(path.y1), y2 = E.evalReal(path.y2);
    total = seg(y => new C(G(y), y), y => new C(D5(G, y), 1), y1, y2);
    steps.push('Along \\(x = ' + path.g + '\\): put \\(y = t\\), \\(x = ' + path.g.replace(/y/g, 't') + '\\), so \\(dz = (\\tfrac{dx}{dt} + i)\\,dt\\), with t from ' + E.fmt(y1) + ' to ' + E.fmt(y2) + '.');
  } else if (path.type === 'arc') {
    const c = E.parseComplex(path.c), r = E.evalReal(path.r), t1 = E.evalReal(path.t1), t2 = E.evalReal(path.t2);
    total = seg(t => c.add(new C(r * Math.cos(t), r * Math.sin(t))), t => new C(-r * Math.sin(t), r * Math.cos(t)), t1, t2);
    steps.push('On the circle \\(|z - ' + E.ctex(c) + '| = ' + E.fmt(r) + '\\): \\(z = ' + (c.abs() ? E.ctex(c) + ' + ' : '') + E.fmt(r) + 'e^{i\\theta}\\), \\(dz = ' + E.fmt(r) + 'ie^{i\\theta}d\\theta\\), θ from ' + E.fmt(t1) + ' to ' + E.fmt(t2) + ' (radians).');
  } else throw new Error('unknown path');
  if (path.type === 'yx' || path.type === 'xy' || path.type === 'arc') steps.push('Substitute into \\(\\int f\\,dz\\) and integrate (computed numerically to 10+ digits).');
  steps.push(analytic ? 'Note: this integrand is <b>analytic</b> (satisfies Cauchy–Riemann), so by Cauchy\'s theorem the value depends only on the end points, not on the path.' : 'Note: this integrand is <b>not analytic</b> (Cauchy–Riemann fails), so the value depends on the path.');
  steps.push('\\[\\int_C f(z)\\,dz = ' + E.ctex(total, 6) + (E.ctex(total, 6) !== E.cdec(total, 6) ? ' \\approx ' + E.cdec(total, 6) : '') + '\\]');
  return { value: total, analytic, steps };
};

/* polynomial coefficients of an expression in z by DFT sampling (degree < N) */
m2.polyCoeffs = function (f, N = 32) {
  const vals = []; for (let j = 0; j < N; j++) { const w = new C(Math.cos(2 * Math.PI * j / N), Math.sin(2 * Math.PI * j / N)); vals.push(f({ z: w })); }
  const c = []; for (let k = 0; k < N; k++) { let s = new C(0, 0); for (let j = 0; j < N; j++) s = s.add(vals[j].mul(new C(Math.cos(-2 * Math.PI * j * k / N), Math.sin(-2 * Math.PI * j * k / N)))); c.push(s.scale(1 / N)); }
  let deg = -1; const mx = Math.max(...c.map(x => x.abs()));
  for (let k = 0; k < N; k++) if (c[k].abs() > 1e-9 * Math.max(1, mx)) deg = k;
  if (deg > N / 2) throw new Error('the denominator must be a polynomial in z (degree ≤ 12)');
  // check at an off-circle point
  const t = new C(0.37, -1.3); let pv = new C(0, 0); for (let k = deg; k >= 0; k--) pv = pv.mul(t).add(c[k]);
  if (pv.sub(f({ z: t })).abs() > 1e-6 * Math.max(1, pv.abs())) throw new Error('the denominator must be a polynomial in z');
  return c.slice(0, deg + 1).map(x => new C(Math.abs(x.re) < 1e-12 ? 0 : x.re, Math.abs(x.im) < 1e-12 ? 0 : x.im));
};
m2.polyRoots = function (c) {
  const d = c.length - 1; if (d < 1) return [];
  const lead = c[d], co = c.map(x => x.div(lead));
  const P = x => { let r = new C(0, 0); for (let i = d; i >= 0; i--) r = r.mul(x).add(co[i]); return r; };
  let z = Array.from({ length: d }, (_, k) => new C(0.4, 0.9).pow(k).scale(1 + 0.1 * k));
  for (let it = 0; it < 2000; it++) z = z.map((zi, i) => { let den = new C(1, 0); z.forEach((zj, j) => { if (j !== i) den = den.mul(zi.sub(zj)); }); return den.abs() < 1e-300 ? zi : zi.sub(P(zi).div(den)); });
  // cluster + snap to simple values
  const used = new Array(d).fill(false), out = [];
  for (let i = 0; i < d; i++) {
    if (used[i]) continue; const grp = [i]; used[i] = true;
    for (let j = i + 1; j < d; j++) if (!used[j] && z[j].sub(z[i]).abs() < 2e-3) { grp.push(j); used[j] = true; }
    let m = new C(0, 0); grp.forEach(k => { m = m.add(z[k]); }); m = m.scale(1 / grp.length);
    const snap = x => { const r = E.ratGuess(x, 100, 1e-5); return r ? r.num() : x; };
    const s = new C(snap(m.re), snap(m.im));
    out.push({ z: s, mult: grp.length });
  }
  return out;
};
/* numeric residue / Laurent coefficients by trapezoid on a small circle */
m2.laurentCoef = function (F, a, rho, k, N = 512) { // coefficient c_k of (z-a)^k
  let s = new C(0, 0);
  for (let j = 0; j < N; j++) { const w = new C(Math.cos(2 * Math.PI * j / N), Math.sin(2 * Math.PI * j / N)); const z = a.add(w.scale(rho)); s = s.add(F(z).mul(w.scale(rho).pow(-k))); }
  return s.scale(1 / N);
};

m2.residues = function (numSrc, denSrc, contour) {
  const nf = E.parseExpr(numSrc), df = E.parseExpr(denSrc);
  const coeffs = m2.polyCoeffs(df); const roots = m2.polyRoots(coeffs);
  const F = z => nf({ z }).div(df({ z }));
  const c0 = E.parseComplex(contour.c), r = E.evalReal(contour.r);
  const steps = [];
  steps.push('\\(f(z) = \\dfrac{' + texify(numSrc) + '}{' + texify(denSrc) + '}\\). Singularities: zeros of the denominator, \\(z = ' + roots.map(x => E.ctex(x.z) + (x.mult > 1 ? '\\ (\\text{repeated } ' + x.mult + '\\text{ times})' : '')).join(',\\; ') + '\\).');
  const poles = []; let sum = new C(0, 0); let onC = false;
  roots.forEach(p => {
    const dist = p.z.sub(c0).abs(); const where = Math.abs(dist - r) < 1e-9 ? 'on' : dist < r ? 'inside' : 'outside';
    const others = roots.filter(o => o !== p).map(o => o.z.sub(p.z).abs()); const rho = Math.min(0.5, ...(others.length ? others.map(x => x * 0.4) : [0.5]));
    // order: highest k with nonzero c_{-k}
    let order = 0; for (let k = p.mult; k >= 1; k--) { if (m2.laurentCoef(F, p.z, rho, -k).abs() > 1e-9) { order = k; break; } }
    const res = m2.laurentCoef(F, p.z, rho, -1);
    const P = { z: p.z, mult: p.mult, order, where, res, dist };
    poles.push(P); if (where === 'inside') sum = sum.add(res); if (where === 'on') onC = true;
  });
  steps.push('Contour C: \\(|z' + (c0.abs() ? ' - (' + E.ctex(c0) + ')' : '') + '| = ' + E.fmt(r) + '\\). ' + poles.map(p => '\\(z = ' + E.ctex(p.z) + '\\): \\(|' + E.ctex(p.z) + (c0.abs() ? ' - (' + E.ctex(c0) + ')' : '') + '| = ' + E.fmt(p.dist, 4) + (p.where === 'inside' ? ' < ' : p.where === 'on' ? ' = ' : ' > ') + E.fmt(r) + '\\) → <b>' + p.where + '</b>' + (p.order === 0 ? ' (removable — numerator also vanishes, not a pole)' : p.order === 1 ? ', simple pole' : ', pole of order ' + p.order)).join('; ') + '.');
  if (onC) steps.push('<span class="bad">A singularity lies ON the contour, so the integral is not defined in the usual sense. Change the contour.</span>');
  poles.filter(p => p.where === 'inside' && p.order > 0).forEach(p => {
    const a = E.ctex(p.z); const zm = (p.z.abs() < 1e-12 ? 'z' : '(z - ' + (p.z.re < 0 && p.z.im === 0 ? '(' + a + ')' : a) + ')');
    if (p.order === 1) steps.push('Residue at \\(z = ' + a + '\\) (simple pole): \\(\\text{Res} = \\lim_{z\\to ' + a + '} ' + zm + ' f(z) = ' + E.ctex(p.res, 6) + (E.ctex(p.res, 6) !== E.cdec(p.res, 6) ? ' \\approx ' + E.cdec(p.res, 6) : '') + '\\)');
    else steps.push('Residue at \\(z = ' + a + '\\) (pole of order ' + p.order + '): \\(\\text{Res} = \\dfrac{1}{' + (p.order - 1) + '!}\\lim_{z\\to ' + a + '} \\dfrac{d^{' + (p.order - 1) + '}}{dz^{' + (p.order - 1) + '}}\\left[' + zm + '^{' + p.order + '} f(z)\\right] = ' + E.ctex(p.res, 6) + (E.ctex(p.res, 6) !== E.cdec(p.res, 6) ? ' \\approx ' + E.cdec(p.res, 6) : '') + '\\)');
  });
  const val = sum.mul(TWO_PI_I);
  const k = sum.scale(2); // value = k * pi * i
  steps.push('By Cauchy\'s residue theorem: \\(\\oint_C f(z)\\,dz = 2\\pi i\\,(\\text{sum of residues inside}) = 2\\pi i\\left(' + E.ctex(sum, 6) + '\\right)' + (sum.abs() < 1e-12 ? ' = 0' : ' = ' + piI(k)) + '\\approx ' + E.cdec(val, 6) + '\\)');
  return { roots, poles, sum, value: val, onContour: onC, steps };
};
function piI(k) { // k*pi*i nicely
  const kt = E.ctex(k, 6);
  if (Math.abs(k.im) < 1e-12) { if (kt === '1') return '\\pi i'; if (kt === '-1') return '-\\pi i'; return kt + '\\pi i'; }
  return '\\left(' + kt + '\\right)\\pi i';
}
function texify(s) { return String(s).replace(/\*/g, ' ').replace(/pi/g, '\\pi ').replace(/exp\(([^()]*)\)/g, 'e^{$1}').replace(/\^\(([^()]*)\)/g, '^{$1}'); }
m2.texify = texify;

/* Laurent series of (p z + q)/((z-a)(z-b)) about z = 0 */
/* general Laurent / Taylor: f(z) = N(z) / prod(z - a_i), distinct simple real/rational poles, about centre c.
   numDesc: numerator coefficients (highest power first); poles: list; returns regions in powers of w = z - c */
m2.laurentGen = function (numDesc, poles0, centre, terms = 4) {
  const P = E.P;
  const N = P.trim(numDesc.map(q).reverse()); const poles = poles0.map(q); const c = q(centre || 0);
  if (!poles.length) throw new Error('enter at least one pole');
  for (let i = 0; i < poles.length; i++) for (let j = i + 1; j < poles.length; j++) if (poles[i].eq(poles[j])) throw new Error('poles must be distinct (simple poles only)');
  let D = [q(1)]; poles.forEach(a => { const nd = D.map(() => q(0)).concat([q(0)]); D.forEach((d, k) => { nd[k + 1] = nd[k + 1].add(d); nd[k] = nd[k].sub(d.mul(a)); }); D = nd; });
  const dm = P.divmod(N, D); const quo = P.trim(dm.q), R = dm.r;
  const hasPoly = !(quo.length === 1 && quo[0].isZero());
  const A = poles.map((a, i) => { let den = q(1); poles.forEach((b, j) => { if (j !== i) den = den.mul(a.sub(b)); }); return P.eval(R, a).div(den); });
  // polynomial part re-expanded in w = z - c (Taylor shift)
  let shift = {}; if (hasPoly) { let cur = quo.slice(); for (let k = 0; cur.length && !(cur.length === 1 && cur[0].isZero()); k++) { const v = P.eval(cur, c); if (!v.isZero()) shift[k] = v; const d = P.divmod(cur.map((x, i) => i === 0 ? x.sub(v) : x), [c.neg(), q(1)]).q; cur = P.trim(d); if (cur.length === 1 && cur[0].isZero()) break; if (k > 20) break; } }
  const W = c.isZero() ? 'z' : '(z ' + (c.sign() < 0 ? '+ ' + c.abs().tex() : '- ' + c.tex()) + ')';
  const Wb = c.isZero() ? 'z' : 'z ' + (c.sign() < 0 ? '+ ' + c.abs().tex() : '- ' + c.tex());
  const zf = a => a.isZero() ? 'z' : 'z ' + (a.sign() < 0 ? '+ ' + a.abs().tex() : '- ' + a.tex());
  const steps = [];
  const fTex = '\\dfrac{' + P.tex(N, 'z') + '}{' + poles.map(a => '(' + zf(a) + ')').join('') + '}';
  steps.push('Partial fractions: \\(f(z) = ' + fTex + ' = ' + (hasPoly ? P.tex(quo, 'z') + ' + ' : '') + poles.map((a, i) => '\\dfrac{' + A[i].tex() + '}{' + zf(a) + '}').join(' + ').replace(/\+ \\dfrac\{-/g, '- \\dfrac{') + '\\)  (cover-up rule: \\(A_i = \\) numerator ÷ other factors, at \\(z = a_i\\)).');
  const d = poles.map(a => a.sub(c));
  if (!c.isZero()) steps.push('Expand about \\(z = ' + c.tex() + '\\): put \\(w = ' + Wb + '\\), so \\(z - a = w - (a - ' + (c.sign() < 0 ? '(' + c.tex() + ')' : c.tex()) + ')\\). Distances of the poles from the centre: ' + poles.map((a, i) => '\\(|' + a.tex() + ' - ' + (c.sign() < 0 ? '(' + c.tex() + ')' : c.tex()) + '| = ' + d[i].abs().tex() + '\\)').join(', ') + '.');
  const radii = []; d.forEach(x => { const r = x.abs(); if (!r.isZero() && !radii.some(y => y.eq(r))) radii.push(r); }); radii.sort((u, v) => u.cmp(v));
  const zeroPole = d.some(x => x.isZero());
  const bounds = [q(0)].concat(radii); // regions: (bounds[i], bounds[i+1]) and (last, inf)
  const regions = [];
  const mon = k => k === 0 ? '' : k === 1 ? W : k > 0 ? W + '^{' + k + '}' : '\\frac{1}{' + W + (k === -1 ? '' : '^{' + (-k) + '}') + '}';
  const show = o => { const ks = Object.keys(o).map(Number).filter(k => !o[k].isZero()).sort((u, v) => v - u); return E.linTex(ks.map(k => [o[k], mon(k)])).replace(/(\d+)\\frac\{1\}\{/g, '\\frac{$1}{') + ' + \\cdots'; };
  for (let i = 0; i < bounds.length; i++) {
    const lo = bounds[i], hi = i + 1 < bounds.length ? bounds[i + 1] : null;
    if (lo.isZero() && hi === null) continue;
    const ser = {}; const add = (k, v) => { ser[k] = (ser[k] || q(0)).add(v); };
    Object.keys(shift).forEach(k => add(+k, shift[k]));
    const gens = []; let neg = false;
    poles.forEach((a, j) => {
      const dj = d[j], Aj = A[j]; if (Aj.isZero()) return;
      if (dj.isZero()) { add(-1, Aj); neg = true; gens.push('\\dfrac{' + Aj.tex() + '}{' + W + '}'); return; }
      if (hi !== null && dj.abs().cmp(hi) >= 0) { // |w| < |d|: 1/(w-d) = -(1/d) sum (w/d)^n
        for (let n = 0; n < terms; n++) add(n, Aj.neg().div(dj.pow(n + 1)));
        gens.push('-\\dfrac{' + Aj.tex() + '}{' + dj.tex() + '}\\sum_{n\\ge0}\\left(\\dfrac{' + (c.isZero() ? 'z' : Wb) + '}{' + dj.tex() + '}\\right)^{n}');
      } else { // |w| > |d|: 1/(w-d) = (1/w) sum (d/w)^n
        for (let n = 0; n < terms; n++) add(-(n + 1), Aj.mul(dj.pow(n))); neg = true;
        gens.push('\\dfrac{' + Aj.tex() + '}{' + W + '}\\sum_{n\\ge0}\\left(\\dfrac{' + dj.tex() + '}{' + (c.isZero() ? 'z' : Wb) + '}\\right)^{n}');
      }
    });
    const v = c.isZero() ? '|z|' : '|' + Wb + '|';
    const name = hi === null ? v + ' > ' + lo.tex() : lo.isZero() ? (zeroPole ? '0 < ' : '') + v + ' < ' + hi.tex() : lo.tex() + ' < ' + v + ' < ' + hi.tex();
    // numeric check: compare long series with f at a test point in the region
    const rt = hi === null ? Math.max(2 * lo.num(), lo.num() + 1) : lo.isZero() ? hi.num() / 2 : Math.sqrt(lo.num() * hi.num());
    const wt = new C(rt * Math.cos(0.9), rt * Math.sin(0.9)), zt = wt.add(new C(c.num(), 0));
    let fz = new C(0, 0); { let nz = new C(0, 0); for (let k = N.length - 1; k >= 0; k--) nz = nz.mul(zt).add(new C(N[k].num(), 0)); let dz = new C(1, 0); poles.forEach(a => { dz = dz.mul(zt.sub(new C(a.num(), 0))); }); fz = nz.div(dz); }
    let S = new C(0, 0); Object.keys(shift).forEach(k => { S = S.add(wt.pow(+k).scale(shift[k].num())); });
    poles.forEach((a, j) => { const dj = d[j].num(), Aj = A[j].num(); if (dj === 0) { S = S.add(wt.pow(-1).scale(Aj)); return; }
      for (let n = 0; n < 400; n++) { const t = (hi !== null && Math.abs(dj) >= hi.num()) ? wt.pow(n).scale(-Aj / Math.pow(dj, n + 1)) : wt.pow(-(n + 1)).scale(Aj * Math.pow(dj, n)); if (!isFinite(t.re)) break; S = S.add(t); } });
    const ok = S.sub(fz).abs() < 1e-6 * Math.max(1, fz.abs());
    regions.push({ name, ser, kind: neg ? 'Laurent series' : 'Taylor series', ok, text: '\\(f(z) = ' + (Object.keys(shift).length ? show(shift).replace(' + \\cdots', '') + ' + ' : '') + gens.join(' + ').replace(/\+ -/g, '- ') + '\\)<br>\\(\\phantom{f(z)} = ' + show(ser) + '\\)<br><span class="check">Check: series summed at a point of this region matches f(z) ' + (ok ? '✔' : '✘') + '</span>' });
  }
  steps.push('Use \\(\\dfrac{1}{1-t} = 1 + t + t^2 + \\cdots\\) for \\(|t|<1\\): if \\(|w| < |d|\\) write \\(\\dfrac{1}{w-d} = -\\dfrac{1}{d}\\cdot\\dfrac{1}{1 - w/d}\\); if \\(|w| > |d|\\) write \\(\\dfrac{1}{w-d} = \\dfrac{1}{w}\\cdot\\dfrac{1}{1 - d/w}\\). The circles through the poles split the plane into ' + regions.length + ' region' + (regions.length > 1 ? 's' : '') + '.');
  return { A, poles, c, quo: hasPoly ? quo : null, regions, steps, fTex };
};

m2.laurent = function (pp, qq, aa, bb, terms = 4) {
  const p = q(pp), qv = q(qq), a = q(aa), b = q(bb);
  if (a.eq(b)) throw new Error('a and b must be different');
  if (a.isZero() || b.isZero()) throw new Error('a and b must be non-zero');
  let lo = a, hi = b; if (a.abs().cmp(b.abs()) > 0) { lo = b; hi = a; }
  if (lo.abs().eq(hi.abs())) throw new Error('|a| and |b| must be different');
  const A = p.mul(lo).add(qv).div(lo.sub(hi)), B = p.mul(hi).add(qv).div(hi.sub(lo));
  const zf = c => c.sign() < 0 ? '(z + ' + c.abs().tex() + ')' : '(z - ' + c.tex() + ')';
  const steps = [];
  steps.push('Partial fractions: \\(f(z) = \\dfrac{' + E.linTex([[p, 'z'], [qv, '']]) + '}{' + zf(lo) + zf(hi) + '} = \\dfrac{' + A.tex() + '}{' + zf(lo).slice(1, -1) + '} + \\dfrac{' + B.tex() + '}{' + zf(hi).slice(1, -1) + '}\\)' + (A.isZero() || B.isZero() ? ' (one term cancels)' : ''));
  const regions = [];
  // inner: |z|<|lo|  -> both "small z":  1/(z-c) = -1/c * sum (z/c)^n
  // middle: |lo|<|z|<|hi| -> 1/(z-lo) = sum lo^n / z^{n+1};  1/(z-hi) = -sum z^n/hi^{n+1}
  // outer: |z|>|hi| -> both sum c^n/z^{n+1}
  const small = (K, c) => { const out = {}; for (let n = 0; n < terms; n++) out[n] = K.neg().div(c.pow(n + 1)); return out; };
  const big = (K, c) => { const out = {}; for (let n = 0; n < terms; n++) out[-(n + 1)] = K.mul(c.pow(n)); return out; };
  const merge = (x, y) => { const o = {}; [x, y].forEach(t => Object.keys(t).forEach(k => { o[k] = (o[k] || new Q(0n)).add(t[k]); })); return o; };
  const show = o => { const ks = Object.keys(o).map(Number).sort((u, v) => v - u); return E.linTex(ks.map(k => [o[k], k === 0 ? '' : k === 1 ? 'z' : k > 0 ? 'z^{' + k + '}' : '\\frac{1}{z' + (k === -1 ? '' : '^{' + (-k) + '}') + '}'])).replace(/(\d+)\\frac\{1\}\{(z[^}]*)\}/g, '\\frac{$1}{$2}') + ' + \\cdots'; };
  const gen = (K, c, kind) => kind === 'small' ? '-\\dfrac{' + K.tex() + '}{' + c.tex() + '}\\sum_{n=0}^{\\infty}\\left(\\dfrac{z}{' + c.tex() + '}\\right)^{n}' : '\\dfrac{' + K.tex() + '}{z}\\sum_{n=0}^{\\infty}\\left(\\dfrac{' + c.tex() + '}{z}\\right)^{n}';
  const mk = (name, kl, kh) => {
    const ser = merge(kl === 'small' ? small(A, lo) : big(A, lo), kh === 'small' ? small(B, hi) : big(B, hi));
    regions.push({ name, ser, text: '\\(f(z) = ' + gen(A, lo, kl) + ' + ' + gen(B, hi, kh) + '\\)<br>\\(\\phantom{f(z)} = ' + show(ser) + '\\)', kind: kl === 'small' && kh === 'small' ? 'Taylor series' : 'Laurent series' });
  };
  mk('|z| < ' + lo.abs().tex(), 'small', 'small');
  mk(lo.abs().tex() + ' < |z| < ' + hi.abs().tex(), 'big', 'small');
  mk('|z| > ' + hi.abs().tex(), 'big', 'big');
  steps.push('Use \\(\\dfrac{1}{1-t} = 1 + t + t^2 + \\cdots\\) for \\(|t|<1\\): when \\(|z|<|c|\\) write \\(\\dfrac{1}{z-c} = -\\dfrac{1}{c}\\cdot\\dfrac{1}{1 - z/c}\\); when \\(|z|>|c|\\) write \\(\\dfrac{1}{z-c} = \\dfrac{1}{z}\\cdot\\dfrac{1}{1 - c/z}\\).');
  return { A, B, lo, hi, regions, steps };
};
})(EM4);
