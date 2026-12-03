/* EM-4 Simulator — Module 1: Matrices (eigenvalues, eigenvectors, Cayley-Hamilton, diagonalisation, functions of a matrix) */
(function (E) {
'use strict';
const { Q, M, P } = E; const q = E.q;
const m1 = E.m1 = {};
const L = '\\lambda';

m1.charPoly = function (A) {
  const n = A.length, steps = [];
  if (n === 2) {
    const S1 = M.trace(A), S2 = M.det(A);
    steps.push('For a 2×2 matrix the characteristic equation is \\(' + L + '^2 - S_1' + L + ' + S_2 = 0\\), where \\(S_1 = \\text{trace} = ' + A[0][0].tex() + ' + ' + A[1][1].tex() + ' = ' + S1.tex() + '\\) and \\(S_2 = |A| = ' + S2.tex() + '\\).');
    const p = [S2, S1.neg(), new Q(1n)];
    steps.push('\\[' + P.tex(p) + ' = 0\\]');
    return { p, S: [S1, S2], steps };
  }
  if (n === 3) {
    const S1 = M.trace(A);
    const m11 = A[1][1].mul(A[2][2]).sub(A[1][2].mul(A[2][1])), m22 = A[0][0].mul(A[2][2]).sub(A[0][2].mul(A[2][0])), m33 = A[0][0].mul(A[1][1]).sub(A[0][1].mul(A[1][0]));
    const S2 = m11.add(m22).add(m33), S3 = M.det(A);
    steps.push('Characteristic equation \\(|A - ' + L + ' I| = 0\\) for a 3×3 matrix: \\(' + L + '^3 - S_1' + L + '^2 + S_2' + L + ' - S_3 = 0\\).');
    steps.push('\\(S_1 = \\) sum of diagonal elements \\(= ' + A[0][0].tex() + ' + (' + A[1][1].tex() + ') + (' + A[2][2].tex() + ') = ' + S1.tex() + '\\)');
    steps.push('\\(S_2 = \\) sum of minors of diagonal elements \\(= (' + m11.tex() + ') + (' + m22.tex() + ') + (' + m33.tex() + ') = ' + S2.tex() + '\\)');
    steps.push('\\(S_3 = |A| = ' + S3.tex() + '\\)');
    const p = [S3.neg(), S2, S1.neg(), new Q(1n)];
    steps.push('\\[' + P.tex(p) + ' = 0\\]');
    return { p, S: [S1, S2, S3], steps };
  }
  throw new Error('Only 2×2 and 3×3 matrices are supported.');
};

/* roots of a polynomial with Q coefficients: rational exactly, others numerically */
m1.roots = function (p) {
  const { roots, rest } = P.rationalRoots(p);
  const out = roots.map(r => ({ kind: 'q', q: r, num: r.num(), tex: r.tex() }));
  const d = P.deg(rest);
  if (d === 2) {
    const [c, b, a] = rest; const D = b.mul(b).sub(a.mul(c).mul(4));
    const re = b.neg().div(a.mul(2)).num(), den = a.mul(2);
    if (D.sign() >= 0) {
      const s = Math.sqrt(D.num()) / Math.abs(den.num());
      const tex = s0 => '\\frac{' + b.neg().tex() + s0 + '\\sqrt{' + D.tex() + '}}{' + den.tex() + '}';
      out.push({ kind: 'r', num: re + s, tex: tex(' + ') }); out.push({ kind: 'r', num: re - s, tex: tex(' - ') });
    } else {
      const s = Math.sqrt(-D.num()) / Math.abs(den.num());
      out.push({ kind: 'c', c: new E.C(re, s), num: NaN, tex: E.fmt(re) + ' + ' + E.fmt(s) + 'i' });
      out.push({ kind: 'c', c: new E.C(re, -s), num: NaN, tex: E.fmt(re) + ' - ' + E.fmt(s) + 'i' });
    }
  } else if (d === 1) {
    const r = rest[0].neg().div(rest[1]); out.push({ kind: 'q', q: r, num: r.num(), tex: r.tex() });
  } else if (d >= 3) {
    // Durand-Kerner numeric
    const a = rest.map(x => x.num()), lead = a[a.length - 1], co = a.map(x => x / lead);
    let z = Array.from({ length: d }, (_, k) => new E.C(0.4, 0.9).pow(k));
    const f = x => { let r = new E.C(0, 0); for (let i = co.length - 1; i >= 0; i--) r = r.mul(x).add(co[i]); return r; };
    for (let it = 0; it < 500; it++) z = z.map((zi, i) => { let den = new E.C(1, 0); z.forEach((zj, j) => { if (j !== i) den = den.mul(zi.sub(zj)); }); return zi.sub(f(zi).div(den)); });
    z.forEach(zi => { if (Math.abs(zi.im) < 1e-9) out.push({ kind: 'r', num: zi.re, tex: E.fmt(zi.re, 4) }); else out.push({ kind: 'c', c: zi, num: NaN, tex: E.cdec(zi) }); });
  }
  return out;
};

m1.eigen = function (A) {
  const n = A.length, cp = m1.charPoly(A), steps = cp.steps.slice();
  const roots = m1.roots(cp.p);
  // group rational roots
  const groups = [];
  roots.forEach(r => {
    if (r.kind === 'q') { const g = groups.find(g => g.kind === 'q' && g.q.eq(r.q)); if (g) g.am++; else groups.push(Object.assign({ am: 1 }, r)); }
    else groups.push(Object.assign({ am: 1 }, r));
  });
  steps.push('Solving: eigenvalues are \\(' + L + ' = ' + roots.map(r => r.tex).join(',\\; ') + '\\).' + (groups.some(g => g.am > 1) ? ' (repeated root present)' : ''));
  const allRational = groups.every(g => g.kind === 'q');
  const vecs = [];
  if (allRational) {
    groups.forEach(g => {
      const B = M.sub(A, M.scale(M.I(n), g.q));
      const ns = M.nullspace(B); g.gm = ns.length; g.vecs = ns;
      let s = '<b>For \\(' + L + ' = ' + g.q.tex() + '\\)</b>' + (g.am > 1 ? ' (algebraic multiplicity ' + g.am + ')' : '') + ': solve \\([A - (' + g.q.tex() + ')I]X = 0\\), i.e. \\(' + M.tex(B) + '\\begin{bmatrix}' + E.X(n).join('\\\\') + '\\end{bmatrix} = 0\\).';
      const rr = M.rref(B);
      s += ' Rank of \\(A - ' + L + ' I\\) is ' + rr.rank + ', so number of independent eigenvectors \\(= n - r = ' + n + ' - ' + rr.rank + ' = ' + ns.length + '\\).';
      s += ' Reduced (row-echelon) form: \\(' + M.tex(rr.R) + '\\). ';
      s += 'Eigenvector' + (ns.length > 1 ? 's' : '') + ': ' + ns.map(v => '\\(X = ' + M.vtex(v) + '\\)').join(', ') + (ns.length > 1 ? ' (any combination of these)' : '') + '.';
      steps.push(s);
      ns.forEach(v => vecs.push({ lam: g.q, v }));
    });
  } else {
    steps.push('Some eigenvalues are irrational or complex, so eigenvectors are not shown exactly (MU exam matrices always give integer/rational eigenvalues — re-check the entries).');
  }
  const res = { cp, roots, groups, steps, allRational };
  if (allRational) {
    const diag = groups.every(g => g.gm === g.am);
    res.diagonalizable = diag;
    if (diag) {
      const Pm = M.T(vecs.map(x => x.v)), D = M.zero(n, n); vecs.forEach((x, i) => { D[i][i] = x.lam; });
      const Pi = M.inv(Pm), check = M.mul(M.mul(Pi, A), Pm);
      res.P = Pm; res.D = D; res.Pinv = Pi; res.check = M.eq(check, D);
      steps.push('<b>Diagonalisable</b>: for every eigenvalue, algebraic multiplicity = geometric multiplicity (number of independent eigenvectors), so A has ' + n + ' independent eigenvectors.');
      steps.push('Modal (transforming) matrix \\(M = ' + M.tex(Pm) + '\\), \\(|M| = ' + M.det(Pm).tex() + '\\), \\(M^{-1} = ' + M.tex(Pi) + '\\)');
      steps.push('Then \\(M^{-1}AM = D = ' + M.tex(D) + '\\) ' + (res.check ? '✔ (checked by multiplying out)' : '✘ check failed'));
    } else {
      const bad = groups.filter(g => g.gm < g.am).map(g => '\\(' + L + '=' + g.q.tex() + '\\): AM = ' + g.am + ', GM = ' + g.gm);
      steps.push('<b>Not diagonalisable</b>: ' + bad.join('; ') + '. Since GM &lt; AM, A does not have ' + n + ' linearly independent eigenvectors.');
    }
    // derogatory test: minimal polynomial
    res.minpoly = m1.minimalPoly(A, groups);
  }
  return res;
};

/* minimal polynomial (for rational eigenvalues): smallest product prod (A - l_i I)^{k_i} that is zero */
m1.minimalPoly = function (A, groups) {
  const n = A.length; const opts = groups.map(g => Array.from({ length: g.am }, (_, i) => i + 1));
  let best = null;
  const rec = (i, ks) => {
    if (i === groups.length) {
      let R = M.I(n); groups.forEach((g, j) => { for (let t = 0; t < ks[j]; t++) R = M.mul(R, M.sub(A, M.scale(M.I(n), g.q))); });
      const deg = ks.reduce((a, b) => a + b, 0);
      if (M.isZero(R) && (!best || deg < best.deg)) best = { deg, ks: ks.slice() };
      return;
    }
    for (const k of opts[i]) { ks.push(k); rec(i + 1, ks); ks.pop(); }
  };
  rec(0, []);
  if (!best) return null;
  let poly = [new Q(1n)]; groups.forEach((g, j) => { for (let t = 0; t < best.ks[j]; t++) poly = mulP(poly, [g.q.neg(), new Q(1n)]); });
  const tex = groups.map((g, j) => { const f = g.q.isZero() ? L : '(' + L + (g.q.sign() > 0 ? ' - ' + g.q.tex() : ' + ' + g.q.abs().tex()) + ')'; return f + (best.ks[j] > 1 ? '^{' + best.ks[j] + '}' : ''); }).join('');
  return { deg: best.deg, poly, tex, derogatory: best.deg < n };
};
function mulP(a, b) { const r = Array.from({ length: a.length + b.length - 1 }, () => new Q(0n)); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = r[i + j].add(x.mul(y)); })); return r; }
m1.mulP = mulP;

/* evaluate polynomial (ascending coeffs) at matrix A */
m1.polyAt = function (p, A) { let R = M.zero(A.length, A.length); for (let i = p.length - 1; i >= 0; i--) R = M.add(M.mul(R, A), M.scale(M.I(A.length), p[i])); return R; };

m1.cayley = function (A) {
  const n = A.length, cp = m1.charPoly(A), steps = cp.steps.slice();
  steps.push('By the Cayley–Hamilton theorem, every square matrix satisfies its own characteristic equation: \\(' + P.tex(cp.p, 'A').replace(/(^|[+-] )(\d+|\\frac\{\d+\}\{\d+\})$/, '$1$2I') + ' = 0\\).');
  const pows = [M.I(n), A]; for (let k = 2; k <= n; k++) pows.push(M.mul(pows[k - 1], A));
  for (let k = 2; k <= n; k++) steps.push('\\(A^' + k + ' = ' + M.tex(pows[k]) + '\\)');
  let R = M.zero(n, n); cp.p.forEach((c, k) => { R = M.add(R, M.scale(pows[k], c)); });
  const ok = M.isZero(R);
  steps.push('Substituting: ' + cp.p.slice().reverse().map((c, i) => { const k = n - i; return '(' + c.tex() + ')' + (k === 0 ? 'I' : k === 1 ? 'A' : 'A^' + k); }).map(s => '\\(' + s + '\\)').join(' + ') + ' \\(= ' + M.tex(R) + '\\)' + (ok ? ' — the zero matrix, so the theorem is <b>verified</b> ✔' : ' ✘'));
  const det = M.det(A); let inv = null;
  if (!det.isZero()) {
    // A^{-1} = -(1/c0) * (A^{n-1} + c_{n-1}A^{n-2} + ... + c1 I)
    let S = M.zero(n, n); for (let k = 1; k <= n; k++) S = M.add(S, M.scale(pows[k - 1], cp.p[k]));
    inv = M.scale(S, cp.p[0].inv().neg());
    const terms = []; for (let k = n; k >= 1; k--) { const c = cp.p[k]; if (c.isZero()) continue; terms.push([c, k - 1 === 0 ? 'I' : k - 1 === 1 ? 'A' : 'A^' + (k - 1)]); }
    steps.push('Pre-multiplying by \\(A^{-1}\\): \\(' + E.linTex(terms) + ' + (' + cp.p[0].tex() + ')A^{-1} = 0\\), so \\(A^{-1} = ' + cp.p[0].inv().neg().tex() + '\\left(' + E.linTex(terms) + '\\right)\\)');
    steps.push('\\[A^{-1} = ' + M.tex(inv) + '\\]' + (M.eq(M.mul(A, inv), M.I(n)) ? ' ✔ (check: \\(AA^{-1} = I\\))' : ''));
  } else steps.push('|A| = 0, so \\(A^{-1}\\) does not exist.');
  return { cp, pows, verified: ok, inv, steps };
};

/* reduce p(A) using Cayley-Hamilton: coeffs descending (e.g. "1 -6 9 4 -12 2 -1") */
m1.reduce = function (A, desc) {
  const n = A.length, cp = m1.charPoly(A);
  const p = desc.slice().reverse().map(q);
  const { q: quo, r } = P.divmod(p, cp.p);
  const val = m1.polyAt(r, A), direct = m1.polyAt(p, A);
  const steps = cp.steps.slice();
  steps.push('By Cayley–Hamilton, \\(' + P.tex(cp.p, 'A') + ' = 0\\). Divide the given polynomial by the characteristic polynomial:');
  steps.push('\\[' + P.tex(p) + ' = \\left(' + P.tex(cp.p) + '\\right)\\left(' + P.tex(quo) + '\\right) + \\left(' + P.tex(r) + '\\right)\\]');
  steps.push('Replace \\(' + L + '\\) by A. The first bracket is 0 for A, so the given expression \\(= ' + P.tex(r, 'A').replace(/(^|[+-] )(\d+|\\frac\{\d+\}\{\d+\})$/, '$1$2I') + '\\)');
  steps.push('\\[= ' + M.tex(val) + '\\]' + (M.eq(val, direct) ? ' ✔ (same as direct substitution)' : ' ✘ mismatch'));
  return { p, quo, r, val, ok: M.eq(val, direct), steps };
};

/* eigenvalues of related matrices */
/* parse "4A^-1 + A^3 + I", "A^3 - 3A^2 + A", "2A^(-2)" -> [[Q coef, int power]] */
m1.parseMatExpr = function (src) {
  const s = String(src).replace(/\s+/g, '').replace(/\*\*/g, '^').replace(/[⁻]¹/g, '^-1').replace(/²/g, '^2').replace(/³/g, '^3');
  const parts = s.replace(/-/g, '+-').replace(/\^\+-/g, '^-').replace(/\(\+-/g, '(-').split('+').filter(Boolean);
  if (!parts.length) throw new Error('empty expression');
  const map = new Map();
  parts.forEach(t => {
    let m = t.match(/^(-?[\d./]*)\*?(A(?:\^\(?(-?\d+)\)?)?|I)?$/);
    if (!m || (!m[2] && !m[1])) throw new Error('cannot read term "' + t + '" — use forms like 4A^-1, A^3, 2I, 5');
    let cs = m[1]; if (cs === '' ) cs = '1'; if (cs === '-') cs = '-1';
    const c = Q.parse(cs); const k = !m[2] || m[2] === 'I' ? 0 : m[3] !== undefined ? parseInt(m[3], 10) : 1;
    map.set(k, (map.get(k) || q(0)).add(c));
  });
  return [...map.entries()].sort((a, b) => b[0] - a[0]).map(([k, c]) => [c, k]);
};
m1.related = function (A, desc) {
  const e = m1.eigen(A), det = M.det(A); const out = [];
  const lams = e.roots;
  const allQ = lams.every(r => r.kind === 'q');
  if (!allQ) return { e, rows: null };
  const ev = lams.map(r => r.q);
  out.push(['\\(A\\)', ev]);
  if (!det.isZero()) { out.push(['\\(A^{-1}\\) (\\(1/\\lambda\\))', ev.map(l => l.inv())]); out.push(['\\(\\text{adj}A\\) (\\(|A|/\\lambda\\), \\(|A| = ' + det.tex() + '\\))', ev.map(l => det.div(l))]); }
  out.push(['\\(A^2\\)', ev.map(l => l.mul(l))]); out.push(['\\(A^3\\)', ev.map(l => l.pow(3))]);
  out.push(['\\(A^T\\) (same as A)', ev]);
  let poly = null;
  if (typeof desc === 'string') { // expression with possibly negative powers, e.g. "4A^-1 + A^3 + I"
    const terms = m1.parseMatExpr(desc);
    if (terms.some(t => t[1] < 0) && det.isZero()) throw new Error('|A| = 0, so A⁻¹ does not exist');
    const tex = E.linTex(terms.map(([c, k]) => [c, k === 0 ? 'I' : k === 1 ? 'A' : 'A^{' + k + '}']));
    out.push(['\\(' + tex + '\\)', ev.map(l => terms.reduce((s, [c, k]) => s.add(c.mul(l.pow(k))), q(0)))]);
  } else if (desc && desc.length) { poly = desc.slice().reverse().map(q); out.push(['\\(p(A) = ' + P.tex(poly, 'A') + '\\)', ev.map(l => P.eval(poly, l))]); }
  return { e, rows: out, det };
};

/* function of a 2x2 matrix via Cayley-Hamilton: f(A) = a1 A + a0 I */
m1.func2 = function (A, fname, kpow) {
  if (A.length !== 2) throw new Error('Functions of a matrix: use a 2×2 matrix.');
  const e = m1.eigen(A); const r = e.roots;
  if (r.some(x => x.kind === 'c')) throw new Error('complex eigenvalues — not supported here');
  const l1 = r[0].num, l2 = r[1].num; const F = { exp: Math.exp, pow: x => Math.pow(x, kpow), sin: Math.sin, cos: Math.cos, log: Math.log }[fname];
  const dF = { exp: Math.exp, pow: x => kpow * Math.pow(x, kpow - 1), sin: Math.cos, cos: x => -Math.sin(x), log: x => 1 / x }[fname];
  const name = { exp: 'e^{\\lambda}', pow: '\\lambda^{' + kpow + '}', sin: '\\sin\\lambda', cos: '\\cos\\lambda', log: '\\log\\lambda' }[fname];
  const steps = e.cp.steps.slice(); let a1, a0;
  steps.push('Eigenvalues: \\(\\lambda_1 = ' + r[0].tex + ', \\lambda_2 = ' + r[1].tex + '\\).');
  steps.push('By Cayley–Hamilton, any function of a 2×2 matrix reduces to \\(f(A) = \\alpha_1 A + \\alpha_0 I\\), and the same relation holds for the eigenvalues: \\(f(\\lambda) = \\alpha_1\\lambda + \\alpha_0\\) with \\(f(\\lambda) = ' + name + '\\).');
  if (Math.abs(l1 - l2) > 1e-12) {
    a1 = (F(l1) - F(l2)) / (l1 - l2); a0 = F(l1) - a1 * l1;
    steps.push('\\(' + E.fmt(F(l1), 6) + ' = \\alpha_1(' + E.fmt(l1) + ') + \\alpha_0\\) and \\(' + E.fmt(F(l2), 6) + ' = \\alpha_1(' + E.fmt(l2) + ') + \\alpha_0\\)');
  } else {
    a1 = dF(l1); a0 = F(l1) - a1 * l1;
    steps.push('Repeated eigenvalue: use \\(f(\\lambda) = \\alpha_1\\lambda + \\alpha_0\\) and its derivative \\(f\'(\\lambda) = \\alpha_1\\) at \\(\\lambda = ' + E.fmt(l1) + '\\).');
  }
  steps.push('Solving: \\(\\alpha_1 = ' + E.fmt(a1, 6) + ',\\; \\alpha_0 = ' + E.fmt(a0, 6) + '\\)');
  const An = M.num(A); const R = An.map((row, i) => row.map((x, j) => a1 * x + (i === j ? a0 : 0)));
  steps.push('\\[f(A) = \\alpha_1 A + \\alpha_0 I = \\begin{bmatrix}' + R.map(row => row.map(x => E.fmt(x, 4)).join(' & ')).join('\\\\') + '\\end{bmatrix}\\]');
  return { a1, a0, R, steps };
};
})(EM4);
