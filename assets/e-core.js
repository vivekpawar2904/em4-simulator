/* EM-4 Simulator — core: exact fractions, matrices, polynomials, complex numbers, parsers, formatting */
(function (E) {
'use strict';
const bgcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; };
class Q {
  constructor(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new Error('division by zero');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n; this.n = n / g; this.d = d / g;
  }
  static of(x) {
    if (x instanceof Q) return x;
    if (typeof x === 'bigint') return new Q(x);
    if (typeof x === 'number') { if (Number.isInteger(x)) return new Q(BigInt(x)); return Q.parse(String(x)); }
    return Q.parse(String(x));
  }
  static parse(s) {
    s = String(s).trim().replace(/\s+/g, '').replace(/[−–]/g, '-');
    if (s === '') throw new Error('empty number');
    let m = s.match(/^([+-]?[\d.]+)\/([+-]?[\d.]+)$/);
    if (m) return Q.parse(m[1]).div(Q.parse(m[2]));
    m = s.match(/^([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i);
    if (!m || (m[2] === '' && (m[3] || '') === '')) throw new Error('not a number: "' + s + '"');
    const sign = m[1] === '-' ? -1n : 1n, ip = m[2] || '0', fp = m[3] || '';
    let n = BigInt(ip + fp) * sign, d = 10n ** BigInt(fp.length);
    const e = m[4] ? parseInt(m[4], 10) : 0;
    if (e > 0) n *= 10n ** BigInt(e); else if (e < 0) d *= 10n ** BigInt(-e);
    return new Q(n, d);
  }
  add(o) { o = Q.of(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = Q.of(o); return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = Q.of(o); return new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = Q.of(o); if (o.n === 0n) throw new Error('division by zero'); return new Q(this.n * o.d, this.d * o.n); }
  neg() { return new Q(-this.n, this.d); }
  inv() { return new Q(this.d, this.n); }
  abs() { return new Q(this.n < 0n ? -this.n : this.n, this.d); }
  pow(k) { let r = new Q(1n), b = this; if (k < 0) { b = b.inv(); k = -k; } for (let i = 0; i < k; i++) r = r.mul(b); return r; }
  isZero() { return this.n === 0n; }
  isInt() { return this.d === 1n; }
  sign() { return this.n > 0n ? 1 : this.n < 0n ? -1 : 0; }
  cmp(o) { o = Q.of(o); const x = this.n * o.d - o.n * this.d; return x > 0n ? 1 : x < 0n ? -1 : 0; }
  eq(o) { return this.cmp(o) === 0; }
  num() { return Number(this.n) / Number(this.d); }
  toString() { return this.d === 1n ? this.n.toString() : this.n + '/' + this.d; }
  tex() { if (this.d === 1n) return this.n.toString(); const s = this.n < 0n ? '-' : ''; const a = this.n < 0n ? -this.n : this.n; return s + '\\frac{' + a + '}{' + this.d + '}'; }
  dec(dp = 4) { return E.fmt(this.num(), dp); }
  /* fraction + decimal when not an integer */
  texd(dp = 4) { return this.isInt() ? this.tex() : this.tex() + ' \\approx ' + this.dec(dp); }
}
E.Q = Q;
E.q = x => Q.of(x);
E.Z0 = new Q(0n); E.ONE = new Q(1n);

/* ---------- formatting ---------- */
E.fmt = function (x, dp = 4) {
  if (typeof x !== 'number') x = Number(x);
  if (!isFinite(x)) return x > 0 ? '\\infty' : x < 0 ? '-\\infty' : 'NaN';
  if (Math.abs(x) < 0.5 * Math.pow(10, -dp)) return '0';
  let s = x.toFixed(dp);
  if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
  return s === '-0' ? '0' : s;
};
/* best rational approximation within tol (for showing nice exact forms of numeric results) */
E.ratGuess = function (x, maxDen = 1000, tol = 1e-9) {
  if (!isFinite(x)) return null;
  let h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
  for (let i = 0; i < 30; i++) {
    const a = Math.floor(b); const h2 = a * h1 + h0, k2 = a * k1 + k0;
    if (k2 > maxDen) break;
    h0 = h1; h1 = h2; k0 = k1; k1 = k2;
    if (Math.abs(x - h1 / k1) < tol * Math.max(1, Math.abs(x))) return new Q(BigInt(h1), BigInt(k1));
    const fr = b - a; if (fr < 1e-15) break; b = 1 / fr;
  }
  return null;
};
E.niceTex = function (x, dp = 4) { const r = E.ratGuess(x); if (r && !r.isInt()) return r.tex() + '\\approx ' + E.fmt(x, dp); if (r) return r.tex(); return E.fmt(x, dp); };

/* ---------- matrices over Q ---------- */
const M = {};
M.parse = function (txt) {
  const rows = String(txt).trim().split(/\n|;/).map(r => r.trim()).filter(r => r.length);
  const A = rows.map(r => r.split(/[\s,]+/).filter(Boolean).map(Q.parse));
  const n = A.length; if (!n) throw new Error('enter a matrix');
  A.forEach((r, i) => { if (r.length !== n) throw new Error('matrix must be square: row ' + (i + 1) + ' has ' + r.length + ' entries, expected ' + n); });
  return A;
};
M.I = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => new Q(i === j ? 1n : 0n)));
M.zero = (r, c) => Array.from({ length: r }, () => Array.from({ length: c }, () => new Q(0n)));
M.mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => s.add(a.mul(B[k][j])), new Q(0n))));
M.add = (A, B) => A.map((r, i) => r.map((a, j) => a.add(B[i][j])));
M.sub = (A, B) => A.map((r, i) => r.map((a, j) => a.sub(B[i][j])));
M.scale = (A, k) => A.map(r => r.map(a => a.mul(k)));
M.eq = (A, B) => A.every((r, i) => r.every((a, j) => a.eq(B[i][j])));
M.isZero = A => A.every(r => r.every(a => a.isZero()));
M.T = A => A[0].map((_, j) => A.map(r => r[j]));
M.copy = A => A.map(r => r.slice());
M.trace = A => A.reduce((s, r, i) => s.add(r[i]), new Q(0n));
M.det = function (A) {
  const n = A.length; if (n === 1) return A[0][0];
  if (n === 2) return A[0][0].mul(A[1][1]).sub(A[0][1].mul(A[1][0]));
  let d = new Q(0n);
  for (let j = 0; j < n; j++) {
    if (A[0][j].isZero()) continue;
    const minor = A.slice(1).map(r => r.filter((_, k) => k !== j));
    const t = A[0][j].mul(M.det(minor)); d = (j % 2) ? d.sub(t) : d.add(t);
  }
  return d;
};
M.rref = function (A0) {
  const A = M.copy(A0), R = A.length, C = A[0].length, piv = []; let r = 0;
  for (let c = 0; c < C && r < R; c++) {
    let p = -1; for (let i = r; i < R; i++) if (!A[i][c].isZero()) { p = i; break; }
    if (p < 0) continue;
    [A[r], A[p]] = [A[p], A[r]];
    const pv = A[r][c]; A[r] = A[r].map(x => x.div(pv));
    for (let i = 0; i < R; i++) if (i !== r && !A[i][c].isZero()) { const f = A[i][c]; A[i] = A[i].map((x, k) => x.sub(f.mul(A[r][k]))); }
    piv.push(c); r++;
  }
  return { R: A, piv, rank: piv.length };
};
M.inv = function (A) {
  const n = A.length, aug = A.map((r, i) => r.concat(M.I(n)[i]));
  const { R, rank } = M.rref(aug); if (rank < n || !R.every((r, i) => r[i].eq(1))) return null;
  return R.map(r => r.slice(n));
};
M.solve = function (A, b) { /* square system, exact; returns null if singular */
  const n = A.length, aug = A.map((r, i) => r.concat([b[i]]));
  const { R, piv } = M.rref(aug);
  if (piv.length < n || piv.some((p, i) => p !== i)) return null;
  return R.map(r => r[n]);
};
/* integer-scaled primitive vector */
M.primitive = function (v) {
  let L = 1n; v.forEach(x => { L = L / bgcd(L, x.d) * x.d; });
  let w = v.map(x => x.n * (L / x.d)); let g = 0n; w.forEach(x => { g = bgcd(g, x); }); if (g === 0n) g = 1n;
  w = w.map(x => x / g);
  const first = w.find(x => x !== 0n); if (first !== undefined && first < 0n) w = w.map(x => -x);
  return w.map(x => new Q(x));
};
M.nullspace = function (A) {
  const { R, piv } = M.rref(A), C = A[0].length, free = [];
  for (let c = 0; c < C; c++) if (piv.indexOf(c) < 0) free.push(c);
  return free.map(f => { const v = Array.from({ length: C }, () => new Q(0n)); v[f] = new Q(1n); piv.forEach((p, i) => { v[p] = R[i][f].neg(); }); return M.primitive(v); });
};
M.pow = function (A, k) { let R = M.I(A.length); for (let i = 0; i < k; i++) R = M.mul(R, A); return R; };
M.tex = function (A, dec) { return '\\begin{bmatrix}' + A.map(r => r.map(x => dec ? E.fmt(x.num ? x.num() : x, 4) : (x.tex ? x.tex() : E.fmt(x))).join(' & ')).join('\\\\') + '\\end{bmatrix}'; };
M.vtex = v => '\\begin{bmatrix}' + v.map(x => x.tex ? x.tex() : E.fmt(x)).join('\\\\') + '\\end{bmatrix}';
M.num = A => A.map(r => r.map(x => x.num()));
E.M = M;

/* ---------- polynomials over Q (ascending coefficient arrays) ---------- */
const P = {};
P.trim = p => { p = p.slice(); while (p.length > 1 && p[p.length - 1].isZero()) p.pop(); return p; };
P.deg = p => P.trim(p).length - 1;
P.eval = (p, x) => { let r = new Q(0n); for (let i = p.length - 1; i >= 0; i--) r = r.mul(x).add(p[i]); return r; };
P.evalNum = (p, x) => { let r = 0; for (let i = p.length - 1; i >= 0; i--) r = r * x + (p[i].num ? p[i].num() : p[i]); return r; };
P.divmod = function (a, b) {
  a = P.trim(a); b = P.trim(b); const db = b.length - 1, lb = b[db];
  let r = a.slice(); const qd = Math.max(0, a.length - 1 - db); const q = Array.from({ length: qd + 1 }, () => new Q(0n));
  for (let i = a.length - 1; i >= db; i--) {
    const c = r[i].div(lb); q[i - db] = c; if (c.isZero()) continue;
    for (let j = 0; j <= db; j++) r[i - db + j] = r[i - db + j].sub(c.mul(b[j]));
  }
  r = P.trim(r.slice(0, Math.max(1, db))); return { q: P.trim(q), r };
};
/* polynomial to TeX, variable v, ascending coefficients */
P.tex = function (p, v = '\\lambda') {
  p = P.trim(p); let s = '';
  for (let i = p.length - 1; i >= 0; i--) {
    const c = p[i]; if (c.isZero()) continue;
    const neg = c.sign() < 0, a = c.abs();
    const mon = i === 0 ? '' : i === 1 ? v : v + '^{' + i + '}';
    let coef = a.tex(); if (i > 0 && a.eq(1)) coef = '';
    s += (s ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + coef + mon;
  }
  return s || '0';
};
/* rational roots with multiplicity, plus leftover polynomial */
P.rationalRoots = function (p0) {
  let p = P.trim(p0), roots = [];
  const divisors = n => { n = n < 0n ? -n : n; const out = []; if (n > 10n ** 9n) return [1n]; const N = Number(n); for (let i = 1; i * i <= N; i++) if (N % i === 0) { out.push(BigInt(i)); if (i * i !== N) out.push(BigInt(N / i)); } return out; };
  let guard = 0;
  while (P.deg(p) >= 1 && guard++ < 20) {
    if (p[0].isZero()) { roots.push(new Q(0n)); p = P.trim(p.slice(1)); continue; }
    let L = 1n; p.forEach(c => { L = L / bgcd(L, c.d) * c.d; });
    const ip = p.map(c => c.n * (L / c.d));
    const ps = divisors(ip[0]), qs = divisors(ip[ip.length - 1]);
    let found = null;
    const cands = []; ps.forEach(a => qs.forEach(b => { cands.push(new Q(a, b)); cands.push(new Q(-a, b)); }));
    cands.sort((x, y) => Math.abs(x.num()) - Math.abs(y.num()) || y.num() - x.num());
    for (const c of cands) if (P.eval(p, c).isZero()) { found = c; break; }
    if (!found) break;
    roots.push(found); p = P.divmod(p, [found.neg(), new Q(1n)]).q;
  }
  return { roots, rest: p };
};
E.P = P;

/* ---------- complex numbers (floating) ---------- */
class C {
  constructor(re, im = 0) { this.re = re; this.im = im; }
  static of(x) { return x instanceof C ? x : new C(Number(x), 0); }
  add(o) { o = C.of(o); return new C(this.re + o.re, this.im + o.im); }
  sub(o) { o = C.of(o); return new C(this.re - o.re, this.im - o.im); }
  mul(o) { o = C.of(o); return new C(this.re * o.re - this.im * o.im, this.re * o.im + this.im * o.re); }
  div(o) { o = C.of(o); const d = o.re * o.re + o.im * o.im; return new C((this.re * o.re + this.im * o.im) / d, (this.im * o.re - this.re * o.im) / d); }
  neg() { return new C(-this.re, -this.im); }
  conj() { return new C(this.re, -this.im); }
  abs() { return Math.hypot(this.re, this.im); }
  arg() { return Math.atan2(this.im, this.re); }
  exp() { const e = Math.exp(this.re); return new C(e * Math.cos(this.im), e * Math.sin(this.im)); }
  log() { return new C(Math.log(this.abs()), this.arg()); }
  sin() { return new C(Math.sin(this.re) * Math.cosh(this.im), Math.cos(this.re) * Math.sinh(this.im)); }
  cos() { return new C(Math.cos(this.re) * Math.cosh(this.im), -Math.sin(this.re) * Math.sinh(this.im)); }
  pow(o) {
    o = C.of(o);
    if (o.im === 0 && Number.isInteger(o.re) && Math.abs(o.re) <= 64) { let r = new C(1, 0), b = this, k = o.re; if (k < 0) { b = new C(1, 0).div(b); k = -k; } for (let i = 0; i < k; i++) r = r.mul(b); return r; }
    if (this.re === 0 && this.im === 0) return new C(0, 0);
    return this.log().mul(o).exp();
  }
  scale(k) { return new C(this.re * k, this.im * k); }
}
E.C = C;
E.ctex = function (z, dp = 4, exact = true) {
  const g = x => { if (exact) { const r = E.ratGuess(x, 200, 1e-9); if (r) return r; } return null; };
  const part = x => { const r = g(x); return r ? r.tex() : E.fmt(x, dp); };
  const re = Math.abs(z.re) < 1e-12 ? 0 : z.re, im = Math.abs(z.im) < 1e-12 ? 0 : z.im;
  if (im === 0) return part(re);
  const ai = Math.abs(im); const ip = (Math.abs(ai - 1) < 1e-12 ? '' : part(ai)) + 'i';
  if (re === 0) return (im < 0 ? '-' : '') + ip;
  return part(re) + (im < 0 ? ' - ' : ' + ') + ip;
};
E.cdec = (z, dp = 4) => { const re = E.fmt(z.re, dp), im = E.fmt(Math.abs(z.im), dp); if (im === '0') return re; return (re === '0' ? '' : re) + (z.im < 0 ? ' - ' : (re === '0' ? '' : ' + ')) + im + 'i'; };

/* ---------- complex expression parser: + - * / ^, implicit multiplication, i, pi, e, x, y, z, t ---------- */
E.parseExpr = function (src) {
  const s = String(src).replace(/\s+/g, '').replace(/\*\*/g, '^').replace(/[−–]/g, '-').replace(/π/g, 'pi');
  let i = 0;
  const FN = { sin: z => z.sin(), cos: z => z.cos(), tan: z => z.sin().div(z.cos()), exp: z => z.exp(), log: z => z.log(), ln: z => z.log(), sqrt: z => z.pow(0.5), abs: z => new C(z.abs(), 0), conj: z => z.conj(), re: z => new C(z.re, 0), im: z => new C(z.im, 0), sinh: z => z.exp().sub(z.neg().exp()).scale(0.5), cosh: z => z.exp().add(z.neg().exp()).scale(0.5) };
  const peek = () => s[i];
  function expr() { let n = term(); while (peek() === '+' || peek() === '-') { const o = s[i++]; const m = term(); const a = n; n = o === '+' ? (v => a(v).add(m(v))) : (v => a(v).sub(m(v))); } return n; }
  function term() {
    let n = unary();
    for (;;) {
      const c = peek();
      if (c === '*' || c === '/') { i++; const m = unary(); const a = n; n = c === '*' ? (v => a(v).mul(m(v))) : (v => a(v).div(m(v))); }
      else if (c && /[a-zA-Z(\d.]/.test(c)) { const m = power(); const a = n; n = v => a(v).mul(m(v)); }
      else return n;
    }
  }
  function unary() { if (peek() === '-') { i++; const m = unary(); return v => m(v).neg(); } if (peek() === '+') { i++; return unary(); } return power(); }
  function power() { const b = atom(); if (peek() === '^') { i++; const e = unary(); return v => b(v).pow(e(v)); } return b; }
  function atom() {
    const c = peek();
    if (c === '(') { i++; const n = expr(); if (s[i++] !== ')') throw new Error('missing )'); return n; }
    if (c === '|') { i++; const n = expr(); if (s[i++] !== '|') throw new Error('missing |'); return v => new C(n(v).abs(), 0); }
    if (/[\d.]/.test(c)) { let j = i; while (j < s.length && /[\d.]/.test(s[j])) j++; const x = parseFloat(s.slice(i, j)); i = j; return () => new C(x, 0); }
    if (/[a-zA-Z]/.test(c)) {
      let j = i; while (j < s.length && /[a-zA-Z]/.test(s[j])) j++; let w = s.slice(i, j);
      // longest known function / constant prefix
      const known = Object.keys(FN).concat(['pi', 'e', 'i', 'x', 'y', 'z', 't']).sort((a, b) => b.length - a.length);
      let k = known.find(kw => w.startsWith(kw)); if (!k) throw new Error('unknown symbol "' + w + '"');
      i += k.length;
      if (FN[k]) { if (peek() !== '(') { const a = power(); return v => FN[k](a(v)); } i++; const n = expr(); if (s[i++] !== ')') throw new Error('missing )'); return v => FN[k](n(v)); }
      if (k === 'pi') return () => new C(Math.PI, 0);
      if (k === 'e') return () => new C(Math.E, 0);
      if (k === 'i') return () => new C(0, 1);
      return v => { const x = v[k]; if (x === undefined) throw new Error('variable ' + k + ' not allowed here'); return C.of(x); };
    }
    throw new Error('unexpected "' + (c || 'end') + '"');
  }
  const f = expr(); if (i < s.length) throw new Error('unexpected "' + s[i] + '"');
  return f;
};
E.evalReal = function (src) { const v = E.parseExpr(src)({}); if (Math.abs(v.im) > 1e-12) throw new Error('expected a real number: ' + src); return v.re; };
E.parseComplex = function (src) { return E.parseExpr(src)({}); };

/* ---------- linear / quadratic expression parser in x1..xn (exact) ---------- */
/* returns {c0, b:[...], H:[[...]]} where f = c0 + sum b_i x_i + sum_{i<=j} q_ij x_i x_j stored as q (upper) */
E.parsePoly2 = function (src, n) {
  let s = String(src).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/\*/g, '').replace(/²/g, '^2');
  s = s.replace(/\bx\b|x(?![\d])/g, m => m); // keep
  // allow x,y,z as x1,x2,x3
  s = s.replace(/([xyz])(?!\d)/g, (m, v) => 'x' + ({ x: 1, y: 2, z: 3 })[v]);
  if (!s) throw new Error('empty expression');
  if (s[0] !== '+' && s[0] !== '-') s = '+' + s;
  const terms = s.match(/[+-][^+-]+/g);
  if (!terms || terms.join('') !== s) throw new Error('could not read "' + src + '"');
  const c0 = { v: new Q(0n) }, b = Array.from({ length: n }, () => new Q(0n)), q = Array.from({ length: n }, () => Array.from({ length: n }, () => new Q(0n)));
  for (const t of terms) {
    const sign = t[0] === '-' ? -1 : 1; let body = t.slice(1);
    const m = body.match(/^(\(?[\d./]*\)?)((?:x\d(?:\^\d)?)*)$/);
    if (!m) throw new Error('could not read term "' + t + '"');
    let coef = m[1].replace(/[()]/g, ''); coef = coef === '' ? new Q(1n) : Q.parse(coef); if (sign < 0) coef = coef.neg();
    const vars = []; (m[2].match(/x\d(?:\^\d)?/g) || []).forEach(v => { const k = parseInt(v[1], 10); const p = v.length > 2 ? parseInt(v.slice(3), 10) : 1; if (k < 1 || k > n) throw new Error('variable x' + k + ' not allowed (use x1..x' + n + ')'); for (let r = 0; r < p; r++) vars.push(k - 1); });
    if (vars.length === 0) c0.v = c0.v.add(coef);
    else if (vars.length === 1) b[vars[0]] = b[vars[0]].add(coef);
    else if (vars.length === 2) { const [i, j] = vars.sort((a, c) => a - c); q[i][j] = q[i][j].add(coef); }
    else throw new Error('only up to degree 2 is supported: "' + t + '"');
  }
  return { c0: c0.v, b, q, n };
};
E.parseConstraint = function (src, n) {
  const s = String(src).replace(/\s+/g, '').replace(/≤|=<|<=|</g, '<=').replace(/≥|=>|>=|>/g, '>=');
  const m = s.match(/^(.*?)(<=|>=|=)(.*)$/); if (!m) throw new Error('constraint needs <=, >= or =: "' + src + '"');
  const L = E.parsePoly2(m[1], n), R = E.parsePoly2(m[3], n);
  const quad = L.q.some(r => r.some(x => !x.isZero())) || R.q.some(r => r.some(x => !x.isZero()));
  if (quad) throw new Error('constraints must be linear: "' + src + '"');
  const a = L.b.map((x, i) => x.sub(R.b[i])); const rhs = R.c0.sub(L.c0);
  return { a, sign: m[2], b: rhs };
};
E.quad = { /* helpers on parsed quadratic */
  grad: (f) => { const n = f.n; return Array.from({ length: n }, (_, i) => ({ c: f.b[i], lin: Array.from({ length: n }, (_, j) => i === j ? f.q[i][i].mul(2) : (i < j ? f.q[i][j] : f.q[j][i])) })); },
  hess: (f) => { const n = f.n; return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? f.q[i][i].mul(2) : (i < j ? f.q[i][j] : f.q[j][i]))); },
  eval: (f, x) => { let s = f.c0; for (let i = 0; i < f.n; i++) { s = s.add(f.b[i].mul(x[i])); for (let j = i; j < f.n; j++) s = s.add(f.q[i][j].mul(x[i]).mul(x[j])); } return s; },
  tex: (f) => {
    const parts = []; const n = f.n;
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) if (!f.q[i][j].isZero()) parts.push([f.q[i][j], i === j ? 'x_' + (i + 1) + '^2' : 'x_' + (i + 1) + 'x_' + (j + 1)]);
    for (let i = 0; i < n; i++) if (!f.b[i].isZero()) parts.push([f.b[i], 'x_' + (i + 1)]);
    if (!f.c0.isZero()) parts.push([f.c0, '']);
    return E.linTex(parts);
  }
};
E.linTex = function (parts) {
  let s = '';
  for (const [c, mon] of parts) {
    if (c.isZero()) continue; const neg = c.sign() < 0, a = c.abs();
    const co = (mon && a.eq(1)) ? '' : a.tex();
    s += (s ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + co + mon;
  }
  return s || '0';
};
E.vecTex = (a, names) => E.linTex(a.map((c, i) => [c, names[i]]));
E.X = n => Array.from({ length: n }, (_, i) => 'x_' + (i + 1));
E.combos = function (n, k) { const out = []; const rec = (s, a) => { if (a.length === k) { out.push(a.slice()); return; } for (let i = s; i < n; i++) { a.push(i); rec(i + 1, a); a.pop(); } }; rec(0, []); return out; };
E.factorial = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
E.nCr = (n, r) => { if (r < 0 || r > n) return 0; let x = 1; for (let i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); };
})(typeof EM4 !== 'undefined' ? EM4 : (globalThis.EM4 = {}));
