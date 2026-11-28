/* EM-4 Simulator — Module 5: Linear programming (simplex, Big-M, dual, dual simplex, basic solutions) */
(function (E) {
'use strict';
const { Q, M } = E; const q = E.q;
const m5 = E.m5 = {};
const ZERO = () => new Q(0n);

/* a + bM */
class MQ {
  constructor(c, m) { this.c = c || ZERO(); this.m = m || ZERO(); }
  add(o) { return new MQ(this.c.add(o.c), this.m.add(o.m)); }
  sub(o) { return new MQ(this.c.sub(o.c), this.m.sub(o.m)); }
  mulQ(x) { return new MQ(this.c.mul(x), this.m.mul(x)); }
  cmp(o) { const d = this.m.cmp(o.m); return d !== 0 ? d : this.c.cmp(o.c); }
  sign() { return this.m.sign() !== 0 ? this.m.sign() : this.c.sign(); }
  isZero() { return this.m.isZero() && this.c.isZero(); }
  tex() {
    if (this.m.isZero()) return this.c.tex();
    const mm = this.m.eq(1) ? 'M' : this.m.eq(-1) ? '-M' : this.m.tex() + 'M';
    if (this.c.isZero()) return mm;
    return this.c.tex() + (this.m.sign() > 0 ? ' + ' : ' - ') + (this.m.abs().eq(1) ? 'M' : this.m.abs().tex() + 'M');
  }
}
m5.MQ = MQ;
const mq = x => new MQ(q(x), ZERO());

m5.parseLP = function (objText, consText, type) {
  const all = objText + ' ' + consText; let n = 0; (all.match(/x(\d)/g) || []).forEach(v => { n = Math.max(n, parseInt(v.slice(1), 10)); });
  if (/[yz](?!\d)/.test(all.replace(/max|min|z\s*=/gi, ''))) { /* x,y,z style */ n = Math.max(n, /z(?!\d)/.test(all) ? 3 : /y/.test(all) ? 2 : 1); }
  n = Math.max(n, 1);
  const obj = E.parsePoly2(objText.replace(/^\s*(max(imi[sz]e)?|min(imi[sz]e)?)?\s*z?\s*=?/i, ''), n);
  const cons = consText.split(/\n|;/).map(s => s.trim()).filter(s => s && !/^x\d?(,\s*x\d)*\s*>=\s*0$/.test(s.replace(/\s+/g, '').replace(/≥/g, '>=')) && !/^(x\d,?)+>=0$/.test(s.replace(/\s+/g, '').replace(/≥/g, '>=')))
    .map(s => E.parseConstraint(s, n));
  return { type, c: obj.b, n, cons };
};
const vname = v => v.replace(/^([a-zA-Z]+)(\d+)$/, '$1_{$2}');
m5.lpTex = function (lp) {
  const X = E.X(lp.n);
  let s = '\\text{' + (lp.type === 'max' ? 'Maximise' : 'Minimise') + ' } z = ' + E.vecTex(lp.c, X) + '\\\\ \\text{subject to } ';
  s += lp.cons.map(c => E.vecTex(c.a, X) + ' ' + ({ '<=': '\\le', '>=': '\\ge', '=': '=' })[c.sign] + ' ' + c.b.tex()).join(',\\; ') + ';\\; ' + X.join(', ') + ' \\ge 0';
  return s;
};

function tableauHTML(T, opts) {
  const { names, Cj, basis, CB, A, b, Zj, D, keyCol, keyRow, ratios, title } = T;
  let h = '<div class="tbl-wrap"><table class="simplex"><caption>' + (title || '') + '</caption><thead><tr><th></th><th>C<sub>j</sub> →</th><th></th>' + Cj.map(c => '<th>\\(' + c.tex() + '\\)</th>').join('') + (ratios ? '<th></th>' : '') + '</tr>';
  h += '<tr><th>C<sub>B</sub></th><th>Basis</th><th>X<sub>B</sub></th>' + names.map((nm, j) => '<th class="' + (j === keyCol ? 'key' : '') + '">\\(' + vname(nm) + '\\)</th>').join('') + (ratios ? '<th>Ratio</th>' : '') + '</tr></thead><tbody>';
  A.forEach((row, i) => {
    h += '<tr class="' + (i === keyRow ? 'key' : '') + '"><td>\\(' + CB[i].tex() + '\\)</td><td>\\(' + vname(names[basis[i]]) + '\\)</td><td>\\(' + b[i].tex() + '\\)</td>' + row.map((x, j) => '<td class="' + (j === keyCol ? 'key' : '') + (i === keyRow && j === keyCol ? ' pivot' : '') + '">\\(' + x.tex() + '\\)</td>').join('') + (ratios ? '<td>' + (ratios[i] ? '\\(' + ratios[i].tex() + '\\)' : '—') + '</td>' : '') + '</tr>';
  });
  if (Zj) h += '<tr class="zj"><td></td><td>' + (opts && opts.zLabel || 'Z<sub>j</sub>') + '</td><td>\\(' + (T.zval ? T.zval.tex() : '') + '\\)</td>' + Zj.map(z => '<td>\\(' + z.tex() + '\\)</td>').join('') + (ratios ? '<td></td>' : '') + '</tr>';
  if (D) h += '<tr class="dj"><td></td><td>C<sub>j</sub> − Z<sub>j</sub></td><td></td>' + D.map((d, j) => '<td class="' + (j === keyCol ? 'key' : '') + '">\\(' + d.tex() + '\\)</td>').join('') + (ratios ? '<td></td>' : '') + '</tr>';
  return h + '</tbody></table></div>';
}

/* Simplex / Big-M */
m5.simplex = function (lp0) {
  const steps = [], tables = [];
  const lp = { type: lp0.type, n: lp0.n, c: lp0.c.slice(), cons: lp0.cons.map(c => ({ a: c.a.slice(), sign: c.sign, b: c.b })) };
  lp.cons.forEach((c, i) => { if (c.b.sign() < 0) { c.a = c.a.map(x => x.neg()); c.b = c.b.neg(); c.sign = c.sign === '<=' ? '>=' : c.sign === '>=' ? '<=' : '='; steps.push('Constraint ' + (i + 1) + ' has a negative right-hand side, so multiply it by −1 (the inequality reverses).'); } });
  const isMin = lp.type === 'min';
  const cmax = isMin ? lp.c.map(x => x.neg()) : lp.c;
  if (isMin) steps.push('Minimise z is the same as maximise \\(z\' = -z = ' + E.vecTex(cmax, E.X(lp.n)) + '\\). At the end, \\(z_{min} = -z\'_{max}\\).');
  const names = E.X(lp.n).map(s => s.replace('_', '')), Cj = cmax.map(mq), rows = [], basis = [], arts = [];
  let si = 0, ai = 0; const conv = [];
  lp.cons.forEach((c, i) => {
    const row = c.a.slice();
    rows.push({ row, b: c.b });
    if (c.sign === '<=') { si++; names.push('s' + si); Cj.push(mq(0)); rows.forEach((r, k) => r.row.push(new Q(k === i ? 1n : 0n))); basis[i] = names.length - 1; conv.push('add slack \\(s_{' + si + '}\\)'); }
    else if (c.sign === '>=') { si++; names.push('s' + si); Cj.push(mq(0)); rows.forEach((r, k) => r.row.push(new Q(k === i ? -1n : 0n))); ai++; names.push('A' + ai); Cj.push(new MQ(ZERO(), new Q(-1n))); rows.forEach((r, k) => r.row.push(new Q(k === i ? 1n : 0n))); basis[i] = names.length - 1; arts.push(names.length - 1); conv.push('subtract surplus \\(s_{' + si + '}\\), add artificial \\(A_{' + ai + '}\\)'); }
    else { ai++; names.push('A' + ai); Cj.push(new MQ(ZERO(), new Q(-1n))); rows.forEach((r, k) => r.row.push(new Q(k === i ? 1n : 0n))); basis[i] = names.length - 1; arts.push(names.length - 1); conv.push('add artificial \\(A_{' + ai + '}\\)'); }
  });
  // pad earlier rows (rows created later get columns added only for existing) — rebuild to equal length
  const W = names.length; rows.forEach(r => { while (r.row.length < W) r.row.push(ZERO()); });
  // fix: rows added after a column was appended miss earlier slack columns -> rebuild properly
  const A = lp.cons.map(() => []); { let col = lp.n; for (let j = 0; j < W; j++) lp.cons.forEach((c, i) => { A[i][j] = j < lp.n ? c.a[j] : ZERO(); }); lp.cons.forEach((c, i) => { /* recompute extra columns */ }); }
  // rebuild extra columns deterministically
  { let j = lp.n; lp.cons.forEach((c, i) => {
      if (c.sign === '<=') { lp.cons.forEach((_, k) => { A[k][j] = new Q(k === i ? 1n : 0n); }); j++; }
      else if (c.sign === '>=') { lp.cons.forEach((_, k) => { A[k][j] = new Q(k === i ? -1n : 0n); A[k][j + 1] = new Q(k === i ? 1n : 0n); }); j += 2; }
      else { lp.cons.forEach((_, k) => { A[k][j] = new Q(k === i ? 1n : 0n); }); j++; }
    }); }
  let b = lp.cons.map(c => c.b);
  steps.push('Standard form: ' + conv.map((s, i) => 'constraint ' + (i + 1) + ': ' + s).join('; ') + '.' + (arts.length ? ' Artificial variables get cost −M in the objective (Big-M / penalty method).' : ''));
  steps.push('\\[\\text{Max } ' + (isMin ? "z'" : 'z') + ' = ' + E.linTex(Cj.map((c, j) => [c.m.isZero() ? c.c : c.m, (c.m.isZero() ? '' : 'M') + vname(names[j])]).filter(t => !t[0].isZero())) + '\\]');
  let iter = 0, status = 'optimal';
  while (iter < 25) {
    const CB = basis.map(j => Cj[j]);
    const Zj = names.map((_, j) => A.reduce((s, row, i) => s.add(CB[i].mulQ(row[j])), new MQ()));
    const D = Cj.map((c, j) => c.sub(Zj[j]));
    const zval = b.reduce((s, x, i) => s.add(CB[i].mulQ(x)), new MQ());
    let kc = -1; D.forEach((d, j) => { if (basis.indexOf(j) >= 0) return; if (d.sign() > 0 && (kc < 0 || d.cmp(D[kc]) > 0)) kc = j; });
    const T = { names, Cj, basis: basis.slice(), CB, A: A.map(r => r.slice()), b: b.slice(), Zj, D, zval, title: 'Table ' + (iter + 1) };
    if (kc < 0) { tables.push(tableauHTML(T)); break; }
    const ratios = A.map((row, i) => row[kc].sign() > 0 ? b[i].div(row[kc]) : null);
    let kr = -1; ratios.forEach((r, i) => { if (r && (kr < 0 || r.cmp(ratios[kr]) < 0)) kr = i; });
    T.keyCol = kc; T.ratios = ratios;
    if (kr < 0) { tables.push(tableauHTML(T)); status = 'unbounded'; steps.push('Entering column \\(' + vname(names[kc]) + '\\) has no positive entry, so no ratio exists: the problem has an <b>unbounded solution</b>.'); break; }
    T.keyRow = kr; tables.push(tableauHTML(T));
    const piv = A[kr][kc];
    steps.push('Table ' + (iter + 1) + ': most positive \\(C_j - Z_j = ' + D[kc].tex() + '\\) is under \\(' + vname(names[kc]) + '\\) → <b>' + vname(names[kc]).replace(/_\{(\d+)\}/, '<sub>$1</sub>') + ' enters</b>. Minimum ratio \\(' + ratios[kr].tex() + '\\) in the \\(' + vname(names[basis[kr]]) + '\\) row → <b>' + names[basis[kr]] + ' leaves</b>. Key element \\(= ' + piv.tex() + '\\).');
    A[kr] = A[kr].map(x => x.div(piv)); b[kr] = b[kr].div(piv);
    for (let i = 0; i < A.length; i++) if (i !== kr) { const f = A[i][kc]; if (f.isZero()) continue; A[i] = A[i].map((x, j) => x.sub(f.mul(A[kr][j]))); b[i] = b[i].sub(f.mul(b[kr])); }
    basis[kr] = kc; iter++;
  }
  const xs = names.map(() => ZERO()); basis.forEach((j, i) => { xs[j] = b[i]; });
  const zmax = basis.reduce((s, j, i) => s.add(Cj[j].mulQ(b[i])), new MQ());
  const res = { status, names, x: xs.slice(0, lp.n), tables, steps };
  if (status === 'optimal') {
    const artPos = arts.some(j => basis.indexOf(j) >= 0 && xs[j].sign() > 0);
    if (artPos) { res.status = 'infeasible'; steps.push('All \\(C_j - Z_j \\le 0\\) but an artificial variable is still in the basis at a positive level, so the problem has <b>no feasible solution</b>.'); return res; }
    const CB = basis.map(j => Cj[j]);
    const D = Cj.map((c, j) => c.sub(names.reduce(() => 0, 0) || A.reduce((s, row, i) => s.add(CB[i].mulQ(row[j])), new MQ())));
    const alt = D.some((d, j) => basis.indexOf(j) < 0 && arts.indexOf(j) < 0 && d.isZero());
    const z = zmax.c; res.z = isMin ? z.neg() : z; res.alt = alt;
    steps.push('All \\(C_j - Z_j \\le 0\\), so the table is <b>optimal</b>: ' + E.X(lp.n).map((v, i) => '\\(' + v + ' = ' + xs[i].tex() + '\\)').join(', ') + ', ' + (isMin ? '\\(z\'_{max} = ' + z.tex() + '\\), so \\(z_{min} = ' + res.z.tex() + '\\)' : '\\(z_{max} = ' + z.tex() + '\\)') + '.');
    if (alt) steps.push('A non-basic variable has \\(C_j - Z_j = 0\\) in the final table, so the problem has <b>alternative optimal solutions</b> (same z).');
    const deg = basis.some((j, i) => b[i].isZero()); if (deg) steps.push('A basic variable is 0 in the final table: the solution is <b>degenerate</b>.');
  }
  return res;
};

/* dual simplex: min (or max) with <= / >= constraints */
m5.dualSimplex = function (lp0) {
  const steps = [], tables = [];
  const isMin = lp0.type === 'min'; const n = lp0.n;
  const cmax = isMin ? lp0.c.map(x => x.neg()) : lp0.c.slice();
  if (isMin) steps.push('Minimise z = maximise \\(z\' = -z = ' + E.vecTex(cmax, E.X(n)) + '\\).');
  const cons = [];
  lp0.cons.forEach((c, i) => {
    if (c.sign === '<=') cons.push({ a: c.a, b: c.b });
    else if (c.sign === '>=') { cons.push({ a: c.a.map(x => x.neg()), b: c.b.neg() }); steps.push('Constraint ' + (i + 1) + ' is "≥": multiply by −1 to make it "≤": \\(' + E.vecTex(c.a.map(x => x.neg()), E.X(n)) + ' \\le ' + c.b.neg().tex() + '\\).'); }
    else { cons.push({ a: c.a, b: c.b }); cons.push({ a: c.a.map(x => x.neg()), b: c.b.neg() }); steps.push('Equation ' + (i + 1) + ' is split into two inequalities (≤ and ≥).'); }
  });
  const m = cons.length, names = E.X(n).map(s => s.replace('_', '')).concat(cons.map((_, i) => 's' + (i + 1)));
  const Cj = cmax.map(mq).concat(cons.map(() => mq(0)));
  const A = cons.map((c, i) => c.a.slice().concat(cons.map((_, k) => new Q(k === i ? 1n : 0n))));
  let b = cons.map(c => c.b); const basis = cons.map((_, i) => n + i);
  steps.push('Add slack variables \\(s_1, \\dots, s_{' + m + '}\\). The starting basis is all slacks; some \\(X_B\\) are negative (infeasible) but all \\(C_j - Z_j \\le 0\\) (optimal-looking), so the <b>dual simplex</b> method applies.');
  let status = 'optimal', iter = 0;
  while (iter < 25) {
    const CB = basis.map(j => Cj[j]);
    const Zj = names.map((_, j) => A.reduce((s, row, i) => s.add(CB[i].mulQ(row[j])), new MQ()));
    const D = Cj.map((c, j) => c.sub(Zj[j]));
    const zval = b.reduce((s, x, i) => s.add(CB[i].mulQ(x)), new MQ());
    if (iter === 0 && D.some((d, j) => basis.indexOf(j) < 0 && d.sign() > 0)) { status = 'notapplicable'; tables.push(tableauHTML({ names, Cj, basis: basis.slice(), CB, A, b, Zj, D, zval, title: 'Table 1' })); steps.push('Some \\(C_j - Z_j > 0\\) in the starting table, so the dual simplex method cannot start (use Big-M / simplex instead).'); break; }
    let kr = -1; b.forEach((x, i) => { if (x.sign() < 0 && (kr < 0 || x.cmp(b[kr]) < 0)) kr = i; });
    const T = { names, Cj, basis: basis.slice(), CB, A: A.map(r => r.slice()), b: b.slice(), Zj, D, zval, title: 'Table ' + (iter + 1) };
    if (kr < 0) { tables.push(tableauHTML(T)); break; }
    T.keyRow = kr;
    const ratios = names.map((_, j) => A[kr][j].sign() < 0 ? D[j].c.div(A[kr][j]).abs() : null);
    let kc = -1; ratios.forEach((r, j) => { if (r && (kc < 0 || r.cmp(ratios[kc]) < 0)) kc = j; });
    if (kc < 0) { tables.push(tableauHTML(T)); status = 'infeasible'; steps.push('The leaving row has no negative entry, so the problem has <b>no feasible solution</b>.'); break; }
    T.keyCol = kc; tables.push(tableauHTML(T) + '<div class="ratio-row">Ratios \\(\\left|\\dfrac{C_j - Z_j}{a_{rj}}\\right|\\) for \\(a_{rj} < 0\\): ' + ratios.map((r, j) => r ? '\\(' + vname(names[j]) + ': ' + r.tex() + '\\)' : '').filter(Boolean).join(', ') + '</div>');
    const piv = A[kr][kc];
    steps.push('Table ' + (iter + 1) + ': most negative \\(X_B = ' + b[kr].tex() + '\\) → <b>' + names[basis[kr]] + ' leaves</b>. Smallest \\(|(C_j - Z_j)/a_{rj}|\\) over negative \\(a_{rj}\\) → <b>' + names[kc] + ' enters</b>. Key element \\(= ' + piv.tex() + '\\).');
    A[kr] = A[kr].map(x => x.div(piv)); b[kr] = b[kr].div(piv);
    for (let i = 0; i < m; i++) if (i !== kr) { const f = A[i][kc]; if (f.isZero()) continue; A[i] = A[i].map((x, j) => x.sub(f.mul(A[kr][j]))); b[i] = b[i].sub(f.mul(b[kr])); }
    basis[kr] = kc; iter++;
  }
  const xs = names.map(() => ZERO()); basis.forEach((j, i) => { xs[j] = b[i]; });
  const res = { status, x: xs.slice(0, n), tables, steps };
  if (status === 'optimal') {
    const z = basis.reduce((s, j, i) => s.add(Cj[j].c.mul(b[i])), ZERO()); res.z = isMin ? z.neg() : z;
    steps.push('All \\(X_B \\ge 0\\): optimal and feasible. ' + E.X(n).map((v, i) => '\\(' + v + ' = ' + xs[i].tex() + '\\)').join(', ') + ', ' + (isMin ? '\\(z_{min} = ' + res.z.tex() + '\\)' : '\\(z_{max} = ' + res.z.tex() + '\\)') + '.');
  }
  return res;
};

/* dual of an LPP. lp.varSigns optional array of '>=0' | 'urs' */
m5.dual = function (lp, varSigns) {
  const steps = [], n = lp.n, isMax = lp.type === 'max'; varSigns = varSigns || Array(n).fill('>=0');
  const want = isMax ? '<=' : '>=';
  const rows = []; const ysign = [];
  lp.cons.forEach((c, i) => {
    if (c.sign === '=') { rows.push({ a: c.a, b: c.b }); ysign.push('urs'); }
    else if (c.sign === want) { rows.push({ a: c.a, b: c.b }); ysign.push('>=0'); }
    else { rows.push({ a: c.a.map(x => x.neg()), b: c.b.neg() }); ysign.push('>=0'); steps.push('Constraint ' + (i + 1) + ' is "' + (c.sign === '<=' ? '≤' : '≥') + '" but a ' + (isMax ? 'max' : 'min') + ' problem needs "' + (want === '<=' ? '≤' : '≥') + '": multiply by −1.'); }
  });
  steps.push('Canonical primal: ' + (isMax ? 'Max' : 'Min') + ' \\(z = ' + E.vecTex(lp.c, E.X(n)) + '\\) subject to ' + rows.map((r, i) => '\\(' + E.vecTex(r.a, E.X(n)) + (lp.cons[i].sign === '=' ? ' = ' : want === '<=' ? ' \\le ' : ' \\ge ') + r.b.tex() + '\\)').join(', ') + '.');
  const Y = rows.map((_, i) => 'y_' + (i + 1));
  const dType = isMax ? 'Minimise' : 'Maximise', dSign = isMax ? '\\ge' : '\\le';
  const dcons = Array.from({ length: n }, (_, j) => E.vecTex(rows.map(r => r.a[j]), Y) + ' ' + (varSigns[j] === 'urs' ? '=' : dSign) + ' ' + lp.c[j].tex());
  steps.push('Rules: one dual variable per primal constraint; objective coefficients ↔ right-hand sides; the coefficient matrix is transposed; max ↔ min and ≤ ↔ ≥. An equality constraint gives an <b>unrestricted</b> dual variable; an unrestricted primal variable gives an equality dual constraint.');
  const tex = '\\text{' + dType + ' } w = ' + E.vecTex(rows.map(r => r.b), Y) + '\\\\ \\text{subject to } ' + dcons.join(',\\\\ ') + ';\\\\ ' + Y.map((y, i) => y + (ysign[i] === 'urs' ? '\\text{ unrestricted}' : ' \\ge 0')).join(',\\; ');
  steps.push('\\[' + tex + '\\]');
  return { tex, steps };
};

/* basic solutions of m equations in n unknowns, with objective */
m5.basicSolutions = function (lp) {
  const m = lp.cons.length, n = lp.n, steps = [];
  if (lp.cons.some(c => c.sign !== '=')) throw new Error('enter the constraints as equations (=)');
  steps.push('There are m = ' + m + ' equations in n = ' + n + ' variables, so set n − m = ' + (n - m) + ' variable(s) to zero at a time: \\({}^{' + n + '}C_{' + m + '} = ' + E.nCr(n, m) + '\\) possible basic solutions.');
  const rows = []; let best = null;
  E.combos(n, m).forEach(B => {
    const Am = lp.cons.map(c => B.map(j => c.a[j])), bv = lp.cons.map(c => c.b);
    const sol = M.solve(Am, bv);
    if (!sol) { rows.push({ B, sol: null }); return; }
    const x = Array.from({ length: n }, () => ZERO()); B.forEach((j, k) => { x[j] = sol[k]; });
    const feas = sol.every(v => v.sign() >= 0), degen = sol.some(v => v.isZero());
    const z = x.reduce((s, v, j) => s.add(v.mul(lp.c[j])), ZERO());
    const r = { B, x, feas, degen, z }; rows.push(r);
    if (feas && (!best || (lp.type === 'max' ? z.cmp(best.z) > 0 : z.cmp(best.z) < 0))) best = r;
  });
  rows.forEach(r => { r.opt = best && r === best || (best && r.feas && r.z && r.z.eq(best.z)); });
  return { rows, best, steps };
};
})(EM4);
