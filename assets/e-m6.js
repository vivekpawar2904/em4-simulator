/* EM-4 Simulator — Module 6: Non-linear programming (Lagrange multipliers, bordered Hessian, Kuhn-Tucker, unconstrained extrema) */
(function (E) {
'use strict';
const { Q, M } = E; const q = E.q;
const m6 = E.m6 = {};
const ZERO = () => new Q(0n);
const X = n => E.X(n);
function nvarsOf(txt) { let n = 0; (String(txt).match(/x(\d)/g) || []).forEach(v => { n = Math.max(n, parseInt(v.slice(1), 10)); }); if (!n) { if (/z/.test(txt)) n = 3; else if (/y/.test(txt)) n = 2; else n = 1; } return n; }
m6.nvars = nvarsOf;
const gradTex = (f, i) => { const g = E.quad.grad(f)[i]; return E.linTex(g.lin.map((c, j) => [c, 'x_' + (j + 1)]).concat([[g.c, '']])); };

/* Lagrange: optimise quadratic f subject to linear equalities */
m6.lagrange = function (fTxt, consTxt) {
  const n = Math.max(nvarsOf(fTxt), ...consTxt.map(nvarsOf));
  const f = E.parsePoly2(fTxt, n), cons = consTxt.map(c => E.parseConstraint(c, n));
  if (cons.some(c => c.sign !== '=')) throw new Error('Lagrange method needs equality constraints (use Kuhn–Tucker for ≤ / ≥)');
  const m = cons.length, steps = [];
  const Lam = m === 1 ? ['\\lambda'] : cons.map((_, k) => '\\lambda_' + (k + 1));
  steps.push('\\(f = ' + E.quad.tex(f) + '\\), constraint' + (m > 1 ? 's' : '') + ' ' + cons.map(c => '\\(' + E.vecTex(c.a, X(n)) + ' = ' + c.b.tex() + '\\)').join(', ') + '.');
  steps.push('Lagrangian: \\(L = f - ' + cons.map((c, k) => Lam[k] + '(' + E.vecTex(c.a, X(n)) + ' - ' + (c.b.sign() < 0 ? '(' + c.b.tex() + ')' : c.b.tex()) + ')').join(' - ') + '\\)');
  // system: grad f - sum lam_k a_k = 0 ; a_k x = b_k
  const N = n + m, A = [], b = [], H = E.quad.hess(f), G = E.quad.grad(f);
  for (let i = 0; i < n; i++) { const row = H[i].slice().concat(cons.map(c => c.a[i].neg())); A.push(row); b.push(G[i].c.neg()); }
  cons.forEach(c => { A.push(c.a.slice().concat(Array(m).fill(0).map(ZERO))); b.push(c.b); });
  const eqs = [];
  for (let i = 0; i < n; i++) eqs.push('\\dfrac{\\partial L}{\\partial x_' + (i + 1) + '} = ' + E.linTex(G[i].lin.map((c, j) => [c, 'x_' + (j + 1)]).concat(cons.map((c, k) => [c.a[i].neg(), Lam[k]])).concat([[G[i].c, '']])) + ' = 0');
  cons.forEach((c, k) => eqs.push('\\dfrac{\\partial L}{\\partial ' + Lam[k] + '} = -(' + E.vecTex(c.a, X(n)) + ' - ' + c.b.tex() + ') = 0'));
  steps.push('Necessary conditions:<br>' + eqs.map(e => '\\(' + e + '\\)').join('<br>'));
  const sol = M.solve(A, b);
  if (!sol) throw new Error('the necessary conditions have no unique solution');
  const x = sol.slice(0, n), lam = sol.slice(n);
  steps.push('Solving these ' + N + ' linear equations: ' + x.map((v, i) => '\\(x_' + (i + 1) + ' = ' + v.texd() + '\\)').join(', ') + ', ' + lam.map((v, k) => '\\(' + Lam[k] + ' = ' + v.texd() + '\\)').join(', ') + '.');
  // bordered hessian
  const HB = M.zero(m + n, m + n);
  cons.forEach((c, k) => c.a.forEach((v, j) => { HB[k][m + j] = v; HB[m + j][k] = v; }));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) HB[m + i][m + j] = H[i][j];
  steps.push('Bordered Hessian \\(H^B = \\begin{bmatrix} O & P \\\\ P^T & Q \\end{bmatrix} = ' + M.tex(HB) + '\\) where P = constraint coefficients, Q = second derivatives of L.');
  const minors = []; for (let k = 2 * m + 1; k <= m + n; k++) { const sub = HB.slice(0, k).map(r => r.slice(0, k)); minors.push({ k, d: M.det(sub) }); }
  let kind = 'none';
  const isMin = minors.every(o => o.d.sign() === (m % 2 ? -1 : 1));
  const isMax = minors.every(o => o.d.sign() === (((o.k - m) % 2) ? -1 : 1));
  if (isMin && minors.length) kind = 'min'; else if (isMax && minors.length) kind = 'max';
  const rule = n - m === 1 ? 'Here n − m = 1, so only \\(\\Delta_{' + (2 * m + 1) + '} = |H^B|\\) is needed: ' + (m === 1 ? '\\(\\Delta > 0\\) → maximum, \\(\\Delta < 0\\) → minimum.' : 'sign \\((-1)^{m}\\) → minimum, sign \\((-1)^{n}\\) → maximum.') :
    'Check the last n − m = ' + (n - m) + ' leading principal minors \\(\\Delta_{' + (2 * m + 1) + '}, \\dots, \\Delta_{' + (m + n) + '}\\): all of sign \\((-1)^m\\) → minimum; alternating, starting with sign \\((-1)^{m+1}\\) → maximum.';
  steps.push(rule + ' ' + minors.map(o => '\\(\\Delta_{' + o.k + '} = ' + o.d.tex() + '\\)').join(', ') + ' → <b>' + (kind === 'min' ? 'minimum' : kind === 'max' ? 'maximum' : 'test inconclusive (saddle / neither)') + '</b>.');
  const val = E.quad.eval(f, x);
  steps.push('\\[' + (kind === 'min' ? 'z_{min}' : kind === 'max' ? 'z_{max}' : 'z') + ' = ' + val.texd() + '\\quad\\text{at } (' + x.map(v => v.tex()).join(', ') + ')\\]');
  if (x.some(v => v.sign() < 0)) steps.push('<span class="bad">Note: a variable is negative, which violates \\(x_i \\ge 0\\) if the question requires it.</span>');
  return { n, m, x, lam, HB, minors, kind, val, steps };
};

/* unconstrained extrema of a quadratic */
m6.unconstrained = function (fTxt) {
  const n = nvarsOf(fTxt), f = E.parsePoly2(fTxt, n), G = E.quad.grad(f), H = E.quad.hess(f), steps = [];
  steps.push('Necessary conditions: ' + G.map((g, i) => '\\(\\dfrac{\\partial f}{\\partial x_' + (i + 1) + '} = ' + gradTex(f, i) + ' = 0\\)').join(', '));
  const sol = M.solve(H, G.map(g => g.c.neg())); if (!sol) throw new Error('no unique stationary point');
  steps.push('Stationary point: ' + sol.map((v, i) => '\\(x_' + (i + 1) + ' = ' + v.texd() + '\\)').join(', '));
  const D = []; for (let k = 1; k <= n; k++) D.push(M.det(H.slice(0, k).map(r => r.slice(0, k))));
  steps.push('Hessian \\(H = ' + M.tex(H) + '\\); leading minors ' + D.map((d, k) => '\\(D_' + (k + 1) + ' = ' + d.tex() + '\\)').join(', ') + '.');
  let kind = 'saddle';
  if (D.every(d => d.sign() > 0)) kind = 'min'; else if (D.every((d, k) => d.sign() === (k % 2 ? 1 : -1))) kind = 'max';
  steps.push('All minors positive → minimum (H positive definite); signs −, +, −, … → maximum (negative definite); otherwise saddle / inconclusive. Here: <b>' + (kind === 'min' ? 'minimum' : kind === 'max' ? 'maximum' : 'neither (saddle point or semi-definite)') + '</b>.');
  const val = E.quad.eval(f, sol);
  steps.push('\\[f = ' + val.texd() + '\\]');
  return { x: sol, kind, val, steps, D };
};

/* Kuhn–Tucker: max/min quadratic f subject to linear <= / >= constraints, x >= 0 */
m6.kuhnTucker = function (fTxt, consTxt, type) {
  const n = Math.max(nvarsOf(fTxt), ...consTxt.map(nvarsOf));
  let f = E.parsePoly2(fTxt, n); const f0 = f;
  const cons = consTxt.map(c => E.parseConstraint(c, n)).map(c => c.sign === '>=' ? { a: c.a.map(x => x.neg()), b: c.b.neg(), sign: '<=', flipped: true } : c);
  if (cons.some(c => c.sign === '=')) throw new Error('use Lagrange for equality constraints');
  const steps = [], m = cons.length, isMin = type === 'min';
  if (isMin) { f = { c0: f.c0.neg(), b: f.b.map(x => x.neg()), q: f.q.map(r => r.map(x => x.neg())), n }; steps.push('Minimise f ⇔ maximise \\(-f = ' + E.quad.tex(f) + '\\).'); }
  const H = E.quad.hess(f), G = E.quad.grad(f);
  const Lam = m === 1 ? ['\\lambda'] : cons.map((_, k) => '\\lambda_' + (k + 1));
  const hTex = (c) => E.vecTex(c.a, X(n)) + ' - ' + (c.b.sign() < 0 ? '(' + c.b.tex() + ')' : c.b.tex());
  steps.push('Write each constraint as \\(h_k(x) \\le 0\\): ' + cons.map((c, k) => '\\(h_' + (k + 1) + ' = ' + hTex(c) + ' \\le 0\\)').join(', ') + '.');
  const kt = [];
  for (let i = 0; i < n; i++) kt.push('\\dfrac{\\partial f}{\\partial x_' + (i + 1) + '} - ' + cons.map((c, k) => Lam[k] + '\\dfrac{\\partial h_' + (k + 1) + '}{\\partial x_' + (i + 1) + '}').join(' - ') + ' = 0 \\;\\Rightarrow\\; ' + E.linTex(G[i].lin.map((c, j) => [c, 'x_' + (j + 1)]).concat(cons.map((c, k) => [c.a[i].neg(), Lam[k]])).concat([[G[i].c, '']])) + ' = 0');
  cons.forEach((c, k) => kt.push(Lam[k] + '\\,h_' + (k + 1) + ' = 0, \\quad h_' + (k + 1) + ' \\le 0, \\quad ' + Lam[k] + ' \\ge 0'));
  steps.push('Kuhn–Tucker conditions (maximisation):<br>' + kt.map(s => '\\(' + s + '\\)').join('<br>'));
  // concavity
  const D = []; for (let k = 1; k <= n; k++) D.push(M.det(H.slice(0, k).map(r => r.slice(0, k))));
  const concave = D.every((d, k) => d.sign() === 0 || d.sign() === (k % 2 ? 1 : -1)) && H.every((r, i) => r[i].sign() <= 0);
  const strictConcave = D.every((d, k) => d.sign() === (k % 2 ? 1 : -1));
  // enumerate active sets: subsets of constraints (MU cases), plus bounds x_i = 0 if needed
  const cases = []; const subsets = [];
  for (let mask = 0; mask < (1 << m); mask++) subsets.push(mask);
  const solveCase = (mask, zeroMask) => {
    const act = cons.map((_, k) => (mask >> k) & 1), zer = Array.from({ length: n }, (_, i) => (zeroMask >> i) & 1);
    // unknowns: x (n), lambda for active cons, mu for zero vars
    const lamIdx = []; act.forEach((a, k) => { if (a) lamIdx.push(k); });
    const muIdx = []; zer.forEach((z, i) => { if (z) muIdx.push(i); });
    const N = n + lamIdx.length + muIdx.length, A = [], b = [];
    for (let i = 0; i < n; i++) { // H x + g - sum lam a_k[i] + mu_i = 0
      const row = H[i].slice(); lamIdx.forEach(k => row.push(cons[k].a[i].neg())); muIdx.forEach(j => row.push(new Q(i === j ? 1n : 0n))); A.push(row); b.push(G[i].c.neg());
    }
    lamIdx.forEach(k => { A.push(cons[k].a.slice().concat(Array(lamIdx.length + muIdx.length).fill(0).map(ZERO))); b.push(cons[k].b); });
    muIdx.forEach(j => { const row = Array(N).fill(0).map(ZERO); row[j] = new Q(1n); A.push(row); b.push(ZERO()); });
    const sol = M.solve(A, b); if (!sol) return { mask, zeroMask, ok: false, why: 'equations have no unique solution' };
    const x = sol.slice(0, n), lam = cons.map(() => ZERO()); lamIdx.forEach((k, t) => { lam[k] = sol[n + t]; });
    const mu = Array(n).fill(0).map(ZERO); muIdx.forEach((j, t) => { mu[j] = sol[n + lamIdx.length + t]; });
    const why = [];
    cons.forEach((c, k) => { const h = c.a.reduce((s, a, j) => s.add(a.mul(x[j])), ZERO()).sub(c.b); if (h.sign() > 0) why.push('violates constraint ' + (k + 1)); });
    x.forEach((v, j) => { if (v.sign() < 0) why.push('\\(x_' + (j + 1) + ' < 0\\)'); });
    lam.forEach((v, k) => { if (v.sign() < 0) why.push('\\(' + Lam[k] + ' < 0\\)'); });
    mu.forEach((v, j) => { if (v.sign() < 0) why.push('\\(\\partial f/\\partial x_' + (j + 1) + ' > 0\\) at \\(x_' + (j + 1) + ' = 0\\)'); });
    return { mask, zeroMask, ok: why.length === 0, why: why.join(', '), x, lam, mu, val: E.quad.eval(f0, x) };
  };
  subsets.forEach(mask => cases.push(solveCase(mask, 0)));
  let valid = cases.filter(c => c.ok);
  let usedBounds = false;
  if (!valid.length || !concave) {
    for (let zm = 1; zm < (1 << n); zm++) subsets.forEach(mask => { const c = solveCase(mask, zm); c.bound = true; cases.push(c); });
    valid = cases.filter(c => c.ok); usedBounds = true;
  }
  const caseTex = c => {
    const act = cons.map((_, k) => (c.mask >> k) & 1);
    let s = (m === 1 ? (act[0] ? '\\(\\lambda \\ne 0\\) (constraint active, \\(h = 0\\))' : '\\(\\lambda = 0\\) (constraint inactive)') : act.map((a, k) => a ? '\\(h_' + (k + 1) + ' = 0\\)' : '\\(' + Lam[k] + ' = 0\\)').join(', '));
    if (c.zeroMask) s += ', with ' + Array.from({ length: n }, (_, i) => (c.zeroMask >> i) & 1 ? '\\(x_' + (i + 1) + ' = 0\\)' : '').filter(Boolean).join(', ');
    if (!c.x) return s + ': ' + c.why + '.';
    s += ': \\(' + c.x.map((v, i) => 'x_' + (i + 1) + ' = ' + v.tex()).join(',\\ ') + (c.mask ? ',\\ ' + cons.map((_, k) => (c.mask >> k) & 1 ? Lam[k] + ' = ' + c.lam[k].tex() : '').filter(Boolean).join(',\\ ') : '') + '\\)';
    return s + (c.ok ? ' → <b>satisfies all K–T conditions</b> ✔ (f = \\(' + c.val.texd() + '\\))' : ' → rejected: ' + c.why);
  };
  cases.filter(c => !c.bound).forEach((c, i) => steps.push('<b>Case ' + (i + 1) + ':</b> ' + caseTex(c)));
  if (usedBounds) { const extra = cases.filter(c => c.bound && c.x); if (extra.length) steps.push('Boundary cases with some \\(x_i = 0\\) (needed because ' + (concave ? 'no interior case worked' : 'f is not concave') + '):<br>' + extra.filter(c => c.ok).concat(extra.filter(c => !c.ok).slice(0, 4)).map(caseTex).join('<br>')); }
  let best = null; valid.forEach(c => { if (!best || (isMin ? c.val.cmp(best.val) < 0 : c.val.cmp(best.val) > 0)) best = c; });
  steps.push(strictConcave || concave ? 'Hessian of ' + (isMin ? '−f' : 'f') + ' has leading minors ' + D.map(d => d.tex()).join(', ') + ' → ' + (isMin ? '−f is concave (f convex)' : 'f is concave') + ' and the constraints are linear, so the K–T conditions are also <b>sufficient</b>: the point is the global optimum.' : '<span class="bad">f is not ' + (isMin ? 'convex' : 'concave') + ' (leading minors ' + D.map(d => d.tex()).join(', ') + '), so K–T conditions are only necessary; the best K–T point is reported.</span>');
  if (best) steps.push('\\[' + (isMin ? 'z_{min}' : 'z_{max}') + ' = ' + best.val.texd() + '\\quad\\text{at } (' + best.x.map(v => v.tex()).join(', ') + ')\\]');
  else steps.push('No point satisfies all the K–T conditions.');
  return { n, cases, best, concave, steps };
};
})(EM4);
