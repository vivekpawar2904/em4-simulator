/* EM-4 Simulator — Module 3: Z-transform (standard transforms, inverse by partial fractions with ROC, convolution) */
(function (E) {
'use strict';
const { Q, C } = E; const q = E.q;
const m3 = E.m3 = {};
const f4 = x => E.fmt(x, 4), f6 = x => E.fmt(x, 6);

/* forward transforms of standard sequences. params numeric. returns {tex, F(z) numeric, seq(k), roc, twoSided} */
m3.forward = function (kind, P) {
  const c = P.c, a = P.a, al = P.alpha, be = P.beta, n = P.n;
  const steps = []; let F, seq, roc, tex, two = false, lo = 0, hi = Infinity;
  switch (kind) {
    case 'ak': seq = k => Math.pow(a, k); F = z => z.div(z.sub(a)); roc = '|z| > ' + f4(Math.abs(a)); lo = Math.abs(a);
      steps.push('\\(Z\\{a^k\\} = \\sum_{k=0}^{\\infty} a^k z^{-k} = \\sum \\left(\\dfrac{a}{z}\\right)^k = \\dfrac{1}{1 - a/z} = \\dfrac{z}{z - a}\\), valid for \\(|z| > |a|\\).');
      tex = '\\dfrac{z}{z - ' + paren(a) + '}'; break;
    case 'ainv': if (a === 0) throw new Error('a must be non-zero');
      seq = k => Math.pow(a, -k); F = z => z.scale(a).div(z.scale(a).sub(1)); lo = 1 / Math.abs(a); roc = '|z| > ' + f4(lo);
      steps.push('\\(Z\\{a^{-k}\\} = \\sum_{k=0}^{\\infty} a^{-k} z^{-k} = \\sum \\left(\\dfrac{1}{az}\\right)^k = \\dfrac{1}{1 - \\frac{1}{az}} = \\dfrac{az}{az - 1}\\), valid for \\(|az| > 1\\), i.e. \\(|z| > 1/|a|\\).');
      tex = '\\dfrac{' + f4(a) + 'z}{' + f4(a) + 'z - 1}'; break;
    case 'aneg': if (a === 0) throw new Error('a must be non-zero');
      two = true; seq = k => k < 0 ? Math.pow(a, k) : 0; F = z => z.div(new C(a, 0).sub(z)); lo = 0; hi = Math.abs(a); roc = '|z| < ' + f4(hi);
      steps.push('Here f(k) = 0 for k ≥ 0 (anti-causal). \\(Z\\{a^k\\}_{k<0} = \\sum_{k=-\\infty}^{-1} a^k z^{-k} = \\sum_{m=1}^{\\infty} \\left(\\dfrac{z}{a}\\right)^m\\) (put k = −m) \\(= \\dfrac{z/a}{1 - z/a} = \\dfrac{z}{a - z}\\), valid for \\(|z| < |a|\\).');
      tex = '\\dfrac{z}{' + f4(a) + ' - z}'; break;
    case 'two': { const b = P.b; if (!(Math.abs(a) < Math.abs(b))) throw new Error('need |a| < |b| for the two-sided sum to converge');
      two = true; seq = k => k >= 0 ? Math.pow(a, k) : Math.pow(b, k); F = z => z.div(z.sub(a)).add(z.div(new C(b, 0).sub(z))); lo = Math.abs(a); hi = Math.abs(b); roc = f4(lo) + ' < |z| < ' + f4(hi);
      steps.push('Split the sum: \\(\\sum_{k=-\\infty}^{-1} b^k z^{-k} + \\sum_{k=0}^{\\infty} a^k z^{-k}\\).');
      steps.push('Left part (k = −m): \\(\\sum_{m\\ge1}(z/b)^m = \\dfrac{z}{b - z}\\) needs \\(|z| < |b|\\). Right part: \\(\\dfrac{z}{z - a}\\) needs \\(|z| > |a|\\).');
      tex = '\\dfrac{z}{z - ' + paren(a) + '} + \\dfrac{z}{' + f4(b) + ' - z}'; break; }
    case 'kna': {
      const N = n | 0; if (N < 1 || N > 3) throw new Error('n must be 1, 2 or 3');
      seq = k => Math.pow(k, N) * Math.pow(a, k); lo = Math.abs(a); roc = '|z| > ' + f4(lo);
      if (N === 1) { F = z => z.scale(a).div(z.sub(a).pow(2)); tex = '\\dfrac{' + f4(a) + 'z}{(z - ' + paren(a) + ')^2}'; }
      if (N === 2) { F = z => z.scale(a).mul(z.add(a)).div(z.sub(a).pow(3)); tex = '\\dfrac{' + f4(a) + 'z(z + ' + paren(a) + ')}{(z - ' + paren(a) + ')^3}'; }
      if (N === 3) { F = z => z.scale(a).mul(z.mul(z).add(z.scale(4 * a)).add(a * a)).div(z.sub(a).pow(4)); tex = '\\dfrac{' + f4(a) + 'z(z^2 + ' + f4(4 * a) + 'z + ' + f4(a * a) + ')}{(z - ' + paren(a) + ')^4}'; }
      steps.push('Start from \\(Z\\{a^k\\} = \\dfrac{z}{z-a}\\) and use multiplication by k: \\(Z\\{k\\,x(k)\\} = -z\\dfrac{d}{dz}X(z)\\), applied ' + N + ' time' + (N > 1 ? 's' : '') + '.');
      steps.push('Results: \\(Z\\{ka^k\\} = \\dfrac{az}{(z-a)^2}\\), \\(Z\\{k^2a^k\\} = \\dfrac{az(z+a)}{(z-a)^3}\\), \\(Z\\{k^3a^k\\} = \\dfrac{az(z^2+4az+a^2)}{(z-a)^4}\\).');
      break; }
    case 'aabs': if (!(Math.abs(a) < 1)) throw new Error('need |a| < 1 for a^{|k|}');
      two = true; seq = k => Math.pow(a, Math.abs(k)); F = z => z.div(z.sub(a)).add(z.scale(a).div(new C(1, 0).sub(z.scale(a))));
      lo = Math.abs(a); hi = 1 / Math.abs(a); roc = f4(lo) + ' < |z| < ' + f4(hi);
      steps.push('Two-sided: \\(Z\\{a^{|k|}\\} = \\sum_{k=-\\infty}^{-1} a^{-k}z^{-k} + \\sum_{k=0}^{\\infty} a^k z^{-k} = \\dfrac{az}{1 - az} + \\dfrac{z}{z - a}\\), valid for \\(|a| < |z| < 1/|a|\\).');
      tex = '\\dfrac{' + f4(a) + 'z}{1 - ' + paren(a) + 'z} + \\dfrac{z}{z - ' + paren(a) + '}'; break;
    case 'binom': { const N = n | 0; if (N < 0 || N > 6) throw new Error('n between 0 and 6');
      seq = k => E.nCr(k + N, N) * Math.pow(a, k); F = z => z.pow(N + 1).div(z.sub(a).pow(N + 1)); lo = Math.abs(a); roc = '|z| > ' + f4(lo);
      steps.push('\\(Z\\{{}^{k+n}C_n\\,a^k\\} = \\sum {}^{k+n}C_n (a/z)^k = (1 - a/z)^{-(n+1)} = \\dfrac{z^{n+1}}{(z-a)^{n+1}}\\) (negative binomial series), \\(|z| > |a|\\).');
      tex = '\\dfrac{z^{' + (N + 1) + '}}{(z - ' + paren(a) + ')^{' + (N + 1) + '}}'; break; }
    case 'ccos': case 'csin': {
      const cs = Math.cos(al), sn = Math.sin(al);
      lo = Math.abs(c); roc = '|z| > ' + f4(lo);
      const den = '(z^2 ' + sg(-2 * c * cs) + 'z + ' + f4(c * c) + ')';
      steps.push('Write \\(\\cos(\\alpha k + \\beta)\\) / \\(\\sin(\\alpha k + \\beta)\\) using \\(e^{i\\theta}\\) or the compound-angle formula, and use \\(Z\\{c^k\\cos\\alpha k\\} = \\dfrac{z(z - c\\cos\\alpha)}{z^2 - 2cz\\cos\\alpha + c^2}\\), \\(Z\\{c^k\\sin\\alpha k\\} = \\dfrac{cz\\sin\\alpha}{z^2 - 2cz\\cos\\alpha + c^2}\\).');
      if (kind === 'ccos') {
        seq = k => Math.pow(c, k) * Math.cos(al * k + be);
        F = z => z.mul(z.scale(Math.cos(be)).sub(c * Math.cos(al - be))).div(z.mul(z).sub(z.scale(2 * c * cs)).add(c * c));
        steps.push('\\(c^k\\cos(\\alpha k+\\beta) = \\cos\\beta\\,c^k\\cos\\alpha k - \\sin\\beta\\,c^k\\sin\\alpha k\\), so \\(Z = \\dfrac{z\\,[z\\cos\\beta - c\\cos(\\alpha - \\beta)]}{z^2 - 2cz\\cos\\alpha + c^2}\\).');
        tex = '\\dfrac{z\\,[' + f4(Math.cos(be)) + 'z ' + sg(-c * Math.cos(al - be)) + ']}{' + den.slice(1, -1) + '}';
      } else {
        seq = k => Math.pow(c, k) * Math.sin(al * k + be);
        F = z => z.mul(z.scale(Math.sin(be)).add(c * Math.sin(al - be))).div(z.mul(z).sub(z.scale(2 * c * cs)).add(c * c));
        steps.push('\\(c^k\\sin(\\alpha k+\\beta) = \\sin\\beta\\,c^k\\cos\\alpha k + \\cos\\beta\\,c^k\\sin\\alpha k\\), so \\(Z = \\dfrac{z\\,[z\\sin\\beta + c\\sin(\\alpha - \\beta)]}{z^2 - 2cz\\cos\\alpha + c^2}\\).');
        tex = '\\dfrac{z\\,[' + f4(Math.sin(be)) + 'z ' + sg(c * Math.sin(al - be)) + ']}{' + den.slice(1, -1) + '}';
      }
      steps.push('Here \\(c = ' + f4(c) + ',\\ \\alpha = ' + f4(al) + ',\\ \\beta = ' + f4(be) + '\\): \\(\\cos\\alpha = ' + f4(cs) + ',\\ \\cos\\beta = ' + f4(Math.cos(be)) + ',\\ \\sin\\beta = ' + f4(Math.sin(be)) + ',\\ \\cos(\\alpha-\\beta) = ' + f4(Math.cos(al - be)) + ',\\ \\sin(\\alpha-\\beta) = ' + f4(Math.sin(al - be)) + '\\).');
      break; }
    case 'csinh': case 'ccosh': {
      const ch = Math.cosh(al), sh = Math.sinh(al); lo = Math.max(Math.abs(c * Math.exp(al)), Math.abs(c * Math.exp(-al))); roc = '|z| > ' + f4(lo);
      steps.push('\\(\\sinh\\alpha k = \\dfrac{e^{\\alpha k} - e^{-\\alpha k}}{2}\\), \\(\\cosh\\alpha k = \\dfrac{e^{\\alpha k} + e^{-\\alpha k}}{2}\\); use \\(Z\\{(ce^{\\pm\\alpha})^k\\} = \\dfrac{z}{z - ce^{\\pm\\alpha}}\\) and simplify.');
      if (kind === 'csinh') { seq = k => Math.pow(c, k) * Math.sinh(al * k); F = z => z.scale(c * sh).div(z.mul(z).sub(z.scale(2 * c * ch)).add(c * c)); steps.push('\\(Z\\{c^k\\sinh\\alpha k\\} = \\dfrac{cz\\sinh\\alpha}{z^2 - 2cz\\cosh\\alpha + c^2}\\)'); tex = '\\dfrac{' + f4(c * sh) + 'z}{z^2 - ' + f4(2 * c * ch) + 'z + ' + f4(c * c) + '}'; }
      else { seq = k => Math.pow(c, k) * Math.cosh(al * k); F = z => z.mul(z.sub(c * ch)).div(z.mul(z).sub(z.scale(2 * c * ch)).add(c * c)); steps.push('\\(Z\\{c^k\\cosh\\alpha k\\} = \\dfrac{z(z - c\\cosh\\alpha)}{z^2 - 2cz\\cosh\\alpha + c^2}\\)'); tex = '\\dfrac{z(z - ' + f4(c * ch) + ')}{z^2 - ' + f4(2 * c * ch) + 'z + ' + f4(c * c) + '}'; }
      steps.push('Here \\(\\cosh\\alpha = ' + f4(ch) + ',\\ \\sinh\\alpha = ' + f4(sh) + '\\).');
      break; }
    default: throw new Error('unknown sequence');
  }
  // numerical check: sum the series at a test point in the ROC
  const r = isFinite(hi) ? (lo > 0 ? Math.sqrt(lo * hi) : hi / 2) : Math.max(2 * lo, lo + 1.5, 1.5);
  const zt = new C(r * Math.cos(0.7), r * Math.sin(0.7)); let S = new C(0, 0);
  const K = 600; for (let k = two ? -K : 0; k <= K; k++) { const t = zt.pow(-k).scale(seq(k)); if (!isFinite(t.re) || !isFinite(t.im)) continue; S = S.add(t); }
  const Fz = F(zt), err = S.sub(Fz).abs() / Math.max(1, Fz.abs());
  steps.push('\\[X(z) = ' + tex + ',\\qquad \\text{ROC: } ' + roc + '\\]');
  steps.push('<span class="check">Check: summing the series directly at \\(z = ' + E.cdec(zt, 3) + '\\) gives ' + E.cdec(S, 6) + '; the formula gives ' + E.cdec(Fz, 6) + (err < 1e-6 ? ' ✔' : ' ✘') + '</span>');
  return { F, seq, tex, roc, err, steps };
};
function sg(x) { return (x < 0 ? '- ' : '+ ') + f4(Math.abs(x)); }
function pq(r) { return (r.sign() < 0 || !r.isInt()) ? '\\left(' + r.tex() + '\\right)' : r.tex(); }
function paren(x) { return x < 0 ? '(' + f4(x) + ')' : f4(x); }

/* exact Taylor coefficients of polynomial p (ascending Q) about r: p(r+t) */
function shift(p, r) { const n = p.length; const out = Array.from({ length: n }, () => new Q(0n)); for (let i = 0; i < n; i++) { let bin = new Q(1n); for (let j = 0; j <= i; j++) { /* C(i,j) r^{i-j} t^j */ out[j] = out[j].add(p[i].mul(new Q(BigInt(E.nCr(i, j)))).mul(r.pow(i - j))); } } return out; }
function seriesDiv(a, b, N) { const out = []; for (let k = 0; k < N; k++) { let s = a[k] || new Q(0n); for (let j = 1; j <= k; j++) if (b[j]) s = s.sub(b[j].mul(out[k - j])); out.push(s.div(b[0])); } return out; }

/* inverse Z by partial fractions of F(z)/z.
   num: descending coefficients of N(z); poles: [{r: '2', m: 1}, ...]; K: constant in denominator; roc: index (0 = innermost |z|<r1) */
m3.inverse = function (numDesc, poles0, K0, rocIdx) {
  const K = q(K0 || 1);
  let Np = E.P.trim(numDesc.slice().reverse().map(q));
  let roots = []; poles0.forEach(p => { const r = q(p.r); for (let i = 0; i < (p.m || 1); i++) roots.push(r); });
  const denTex = (K.eq(1) ? '' : K.tex()) + groupTex(roots);
  const steps = [];
  steps.push('\\(F(z) = \\dfrac{' + E.P.tex(Np, 'z') + '}{' + denTex + '}\\). Find partial fractions of \\(\\dfrac{F(z)}{z}\\) (so that every term looks like \\(\\dfrac{z}{z-a}\\) after multiplying back by z).');
  let G = roots.concat([new Q(0n)]);
  // cancel common factors
  let changed = true; while (changed) { changed = false; for (let i = 0; i < G.length; i++) if (E.P.eval(Np, G[i]).isZero() && E.P.deg(Np) >= 1 && !(Np.length === 1)) { Np = E.P.divmod(Np, [G[i].neg(), new Q(1n)]).q; G.splice(i, 1); changed = true; break; } }
  if (E.P.deg(Np) >= G.length) throw new Error('F(z)/z is improper (degree of numerator ≥ degree of denominator) — divide first, or check the input');
  // group G
  const grp = []; G.forEach(r => { const g = grp.find(x => x.r.eq(r)); if (g) g.m++; else grp.push({ r, m: 1 }); });
  grp.sort((x, y) => Math.abs(x.r.num()) - Math.abs(y.r.num()) || x.r.num() - y.r.num());
  steps.push('\\(\\dfrac{F(z)}{z} = \\dfrac{' + E.P.tex(Np, 'z') + '}{' + (K.eq(1) ? '' : K.tex()) + groupTex(G) + '}\\)');
  // coefficients
  const terms = [];
  grp.forEach(g => {
    // h(z) = Np / (K * prod_{others} (z-s)^ms), Taylor at g.r up to order m-1
    let den = [K]; grp.forEach(o => { if (o === g) return; for (let i = 0; i < o.m; i++) den = E.m1.mulP(den, [o.r.neg(), new Q(1n)]); });
    const a = shift(Np, g.r), b = shift(den, g.r);
    const ser = seriesDiv(a, b, g.m);
    for (let j = 1; j <= g.m; j++) terms.push({ r: g.r, j, c: ser[g.m - j], m: g.m });
  });
  const ptex = (r, j) => '(z' + (r.isZero() ? '' : r.sign() < 0 ? ' + ' + r.abs().tex() : ' - ' + r.tex()) + ')' + (j > 1 ? '^{' + j + '}' : '');
  steps.push('Partial fractions (cover-up rule' + (grp.some(g => g.m > 1) ? '; for repeated factors differentiate \\((z-a)^m F(z)/z\\)' : '') + '): \\(\\dfrac{F(z)}{z} = ' + terms.map(t => '\\dfrac{' + t.c.tex() + '}{' + ptex(t.r, t.j).replace(/^\(z\)$/, 'z') + '}').join(' + ').replace(/\+ \\dfrac\{-/g, '- \\dfrac{') + '\\)');
  steps.push('\\(F(z) = ' + terms.map(t => t.c.tex() + '\\dfrac{z}{' + ptex(t.r, t.j).replace(/^\(z\)$/, 'z') + '}').join(' + ').replace(/\+ -/g, '- ') + '\\)');
  // ROC handling
  const radii = []; grp.forEach(g => { const a = Math.abs(g.r.num()); if (a > 0 && !radii.some(x => Math.abs(x - a) < 1e-12)) radii.push(a); }); radii.sort((x, y) => x - y);
  const rocs = []; for (let i = 0; i <= radii.length; i++) rocs.push({ lo: i ? radii[i - 1] : 0, hi: i < radii.length ? radii[i] : Infinity });
  const R = rocs[Math.min(rocIdx == null ? rocs.length - 1 : rocIdx, rocs.length - 1)];
  const rocTex = R.lo === 0 ? '|z| < ' + f4(R.hi) : !isFinite(R.hi) ? '|z| > ' + f4(R.lo) : f4(R.lo) + ' < |z| < ' + f4(R.hi);
  const parts = []; const fns = [];
  terms.forEach(t => {
    if (t.c.isZero()) return;
    const a = Math.abs(t.r.num()), causal = a <= R.lo + 1e-12;
    const cT = t.c.tex(), rT = pq(t.r), rv = t.r.num(), cv = t.c.num();
    if (t.r.isZero()) { // z / z^j = z^{1-j}  -> delta(k-(j-1))
      const s = t.j - 1; parts.push(cT + '\\,\\delta(k' + (s ? ' - ' + s : '') + ')'); fns.push(k => k === s ? cv : 0); return;
    }
    const base = t.j === 1 ? (t.r.eq(1) ? '1' : rT + '^{k}') : t.j === 2 ? 'k\\,' + rT + '^{k-1}' : '\\dfrac{k(k-1)}{2}\\,' + rT + '^{k-2}';
    const val = k => t.j === 1 ? Math.pow(rv, k) : t.j === 2 ? k * Math.pow(rv, k - 1) : k * (k - 1) / 2 * Math.pow(rv, k - 2);
    const co = x => x === '1' ? '' : x === '-1' ? '-' : x + '\\,';
    const negT = t.c.neg().tex();
    if (causal) { parts.push(co(cT) + base + ',\\; k \\ge 0'); fns.push(k => k >= 0 ? cv * val(k) : 0); }
    else { parts.push(co(negT) + base + ',\\; k \\le -1'); fns.push(k => k <= -1 ? -cv * val(k) : 0); }
  });
  steps.push('ROC \\(' + rocTex + '\\): a term \\(\\dfrac{z}{(z-a)^j}\\) gives a <b>causal</b> sequence (k ≥ 0) if \\(|z| > |a|\\) is part of the ROC, and an <b>anti-causal</b> one (k ≤ −1, with a minus sign) if \\(|z| < |a|\\). Pairs used: \\(\\dfrac{z}{z-a} \\leftrightarrow a^k\\), \\(\\dfrac{z}{(z-a)^2} \\leftrightarrow k a^{k-1}\\), \\(\\dfrac{z}{(z-a)^3} \\leftrightarrow \\tfrac{k(k-1)}{2}a^{k-2}\\).');
  const x = k => fns.reduce((s, f) => s + f(k), 0);
  steps.push('\\[f(k) = ' + parts.join('\\;+\\;').replace(/\+\\;-/g, '-\\;') + '\\]');
  // verification at a point in ROC
  const rr = R.lo === 0 ? R.hi / 2 : !isFinite(R.hi) ? R.lo * 2 + 1 : Math.sqrt(R.lo * R.hi);
  const zt = new C(rr * Math.cos(0.9), rr * Math.sin(0.9)); let S = new C(0, 0);
  for (let k = -600; k <= 600; k++) { const v = x(k); if (v) { const t = zt.pow(-k).scale(v); if (isFinite(t.re) && isFinite(t.im)) S = S.add(t); } }
  let Fz = new C(0, 0); for (let i = Np.length - 1; i >= 0; i--) Fz = Fz.mul(zt).add(Np[i].num()); // reduced num (still F(z)/z * z...)
  // F(z) = z * Np/(K prod G)
  let D = new C(K.num(), 0); G.forEach(r => { D = D.mul(zt.sub(r.num())); }); Fz = Fz.div(D).mul(zt);
  const err = S.sub(Fz).abs() / Math.max(1, Fz.abs());
  steps.push('<span class="check">Check: \\(\\sum f(k) z^{-k}\\) at \\(z = ' + E.cdec(zt, 3) + '\\) = ' + E.cdec(S, 6) + ', F(z) there = ' + E.cdec(Fz, 6) + (err < 1e-6 ? ' ✔' : ' ✘') + '</span>');
  const first = []; for (let k = -3; k <= 5; k++) first.push([k, x(k)]);
  return { terms, rocs, roc: R, rocTex, x, first, err, steps };
};
function groupTex(roots) {
  const g = []; roots.forEach(r => { const o = g.find(x => x.r.eq(r)); if (o) o.m++; else g.push({ r, m: 1 }); });
  return g.map(o => (o.r.isZero() ? 'z' : '(z' + (o.r.sign() < 0 ? ' + ' + o.r.abs().tex() : ' - ' + o.r.tex()) + ')') + (o.m > 1 ? '^{' + o.m + '}' : '')).join('');
}
m3.rocOptions = function (poles) {
  const radii = []; poles.forEach(p => { const a = Math.abs(q(p.r).num()); if (a > 0 && !radii.some(x => Math.abs(x - a) < 1e-12)) radii.push(a); }); radii.sort((x, y) => x - y);
  const out = []; for (let i = 0; i <= radii.length; i++) { const lo = i ? radii[i - 1] : 0, hi = i < radii.length ? radii[i] : Infinity; out.push(lo === 0 ? '|z| < ' + f4(hi) : !isFinite(hi) ? '|z| > ' + f4(lo) : f4(lo) + ' < |z| < ' + f4(hi)); }
  return out;
};

/* convolution: f(k)=a^k, g(k)=b^k (k>=0) */
m3.convolution = function (a0, b0) {
  const a = q(a0), b = q(b0), steps = [];
  const at = pq(a), bt = pq(b);
  steps.push('Convolution theorem: \\(Z\\{f(k) * g(k)\\} = F(z)\\,G(z)\\). With \\(f(k) = ' + at + '^k\\) and \\(g(k) = ' + bt + '^k\\): \\(F(z) = \\dfrac{z}{z - ' + at + '}\\), \\(G(z) = \\dfrac{z}{z - ' + bt + '}\\).');
  steps.push('\\(Z\\{f*g\\} = \\dfrac{z^2}{(z - ' + at + ')(z - ' + bt + ')}\\), ROC \\(|z| > ' + E.fmt(Math.max(Math.abs(a.num()), Math.abs(b.num()))) + '\\).');
  steps.push('Inverse by convolution: \\(Z^{-1}\\left[\\dfrac{z}{z-' + at + '}\\cdot\\dfrac{z}{z-' + bt + '}\\right] = \\sum_{m=0}^{k} ' + at + '^m\\,' + bt + '^{k-m}\\)');
  let h, tex;
  if (a.eq(b)) { h = k => (k + 1) * Math.pow(a.num(), k); tex = '(k+1)\\,' + at + '^{k}'; steps.push('Each of the k+1 terms equals \\(' + at + '^k\\), so the sum is \\((k+1)' + at + '^k\\).'); }
  else {
    h = k => (Math.pow(a.num(), k + 1) - Math.pow(b.num(), k + 1)) / (a.num() - b.num());
    tex = '\\dfrac{' + at + '^{k+1} - ' + bt + '^{k+1}}{' + a.sub(b).tex() + '}';
    steps.push('Geometric series: \\(' + bt + '^k\\sum_{m=0}^{k}\\left(\\dfrac{' + at + '}{' + bt + '}\\right)^m = ' + tex + '\\)');
  }
  // check vs direct sum
  let ok = true; for (let k = 0; k < 10; k++) { let s = 0; for (let m = 0; m <= k; m++) s += Math.pow(a.num(), m) * Math.pow(b.num(), k - m); if (Math.abs(s - h(k)) > 1e-9 * Math.max(1, Math.abs(s))) ok = false; }
  steps.push('\\[f(k)*g(k) = ' + tex + ',\\quad k \\ge 0\\]');
  steps.push('<span class="check">Check: first terms ' + [0, 1, 2, 3, 4].map(k => f4(h(k))).join(', ') + (ok ? ' — match the direct convolution sum ✔' : ' ✘') + '</span>');
  return { h, tex, ok, steps };
};
})(EM4);
