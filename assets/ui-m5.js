/* Module 5 — Linear programming */
(function () {
'use strict';
const T = UI.T, E = EM4, m5 = EM4.m5;
const typeOpt = [['max', 'Maximise'], ['min', 'Minimise']];
const lpFields = (o, c, t) => UI.field('Objective', 'type', t, { type: 'select', options: typeOpt }) + UI.field('z =', 'obj', o, { hint: 'e.g. 3x1 + 2x2 + 5x3' }) + UI.field('Constraints (one per line; ≤ as <=, ≥ as >=)', 'cons', c, { type: 'textarea', wide: true, rows: 4, hint: 'x1, x2, … ≥ 0 is assumed' });
const getLP = f => m5.parseLP(f.obj.value, f.cons.value, f.type.value);
TABS.m5 = function () {
  let h = UI.subnav([['c50', '5.0 Concepts'], ['m5-smx', '5.1 Simplex / Big-M'], ['m5-dsx', '5.2 Dual simplex'], ['m5-dual', '5.3 Write the dual'], ['m5-bas', '5.4 Basic solutions'], ['M5prac', 'Practice']]);
  h += UI.concept('5.0', 'Linear programming in plain words <span class="chip lec">Module 5 · 6 hrs · CO5</span>', T`
<div class="grid2"><div>
<div class="box feyn"><b>Big idea.</b> Maximise profit (or minimise cost) when resources are limited. Like picking a fantasy XI: maximise points, subject to budget and player-type limits. The best answer always sits at a <b>corner</b> of the feasible region; the simplex method jumps from corner to better corner.</div>
<div class="box formula"><b>Standard form:</b> all constraints as equations with non-negative RHS. ≤ → add <b>slack</b> \(s_i\); ≥ → subtract <b>surplus</b> \(s_i\) and add <b>artificial</b> \(A_i\); = → add artificial. <b>Canonical form</b> (for duality): max with all ≤, or min with all ≥, all variables ≥ 0.</div>
<div class="box formula"><b>Basic solution:</b> with m equations and n variables, set n − m variables (non-basic) = 0 and solve for the m basic ones; at most \({}^nC_m\) of them. Basic <b>feasible</b> if all ≥ 0; <b>degenerate</b> if a basic variable is 0. Types of solution: unique optimum, alternative optima (a non-basic \(C_j - Z_j = 0\) at the end), unbounded (no positive entry in the key column), infeasible (artificial stays positive).</div>
</div><div>
<div class="box formula"><b>Simplex (max):</b> \(Z_j = \sum C_B a_{ij}\), \(\Delta_j = C_j - Z_j\). Entering = most positive \(\Delta_j\); leaving = minimum ratio \(X_B / a_{ij}\) (positive \(a_{ij}\) only). Pivot, repeat until all \(\Delta_j \le 0\). Min z = −max(−z).<br><b>Big-M:</b> artificial variables get cost −M (max) so they are driven out.</div>
<div class="box formula"><b>Duality:</b> primal max ≤ ↔ dual min ≥; c ↔ b; A ↔ Aᵀ; = constraint ↔ unrestricted variable. If primal is unbounded, dual is infeasible. Optimal values are equal (\(z_{max} = w_{min}\)).<br><b>Dual simplex:</b> start optimal-but-infeasible (all \(\Delta_j \le 0\), some \(X_B < 0\)); leaving = most negative \(X_B\); entering = min \(|\Delta_j / a_{rj}|\) over \(a_{rj} < 0\).</div>
<div class="box tip"><b>Memory hook:</b> primal simplex — "<b>column first</b> (most positive Δ), then row (min ratio)". Dual simplex — "<b>row first</b> (most negative X<sub>B</sub>), then column (min |Δ/a|)".</div>
</div></div>`);
  h += UI.calc({
    id: 'm5-smx', num: '5.1', title: 'Simplex method (Big-M automatically for ≥ and =)', chip: '8 marks every year',
    intro: 'Exact fractions in every table. Key column / row / element are highlighted.',
    fields: lpFields('3x1 + 2x2 + 5x3', 'x1 + 2x2 + x3 <= 430\n3x1 + 2x3 <= 460\nx1 + 4x2 <= 420', 'max'),
    examples: [{ label: 'May 2023 (z = 1350)', v: { type: 'max', obj: '3x1 + 2x2 + 5x3', cons: 'x1 + 2x2 + x3 <= 430\n3x1 + 2x3 <= 460\nx1 + 4x2 <= 420' } },
      { label: 'Dec 2022 (alt. optimum)', v: { type: 'max', obj: '4x1 + 10x2', cons: '2x1 + x2 <= 50\n2x1 + 5x2 <= 100\n2x1 + 3x2 <= 90' } },
      { label: 'Big-M Dec 2024', v: { type: 'max', obj: 'x1 + 2x2 + 3x3 - x4', cons: 'x1 + 2x2 + 3x3 = 15\n2x1 + x2 + 5x3 = 20\nx1 + 2x2 + x3 + x4 = 10' } },
      { label: 'Big-M minimise', v: { type: 'min', obj: '2x1 + x2', cons: '3x1 + x2 = 3\n4x1 + 3x2 >= 6\nx1 + 2x2 <= 4' } }],
    solve(f) {
      const lp = getLP(f), r = m5.simplex(lp);
      const ans = r.status === 'optimal' ? E.X(lp.n).map((v, i) => '\\(' + v + ' = ' + r.x[i].tex() + '\\)').join(', ') + '; \\(z_{' + lp.type + '} = ' + r.z.tex() + '\\)' + (r.alt ? ' <b>(alternative optima exist)</b>' : '') : r.status === 'unbounded' ? '<b>Unbounded solution</b>' : '<b>No feasible solution</b>';
      return { answer: ans, pre: '<div class="box formula">\\[' + m5.lpTex(lp) + '\\]</div>' + r.tables.join(''), steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm5-dsx', num: '5.2', title: 'Dual simplex method', chip: '8 marks, frequent',
    intro: '≥ rows are multiplied by −1; an equation is split into ≤ and ≥.',
    fields: lpFields('6x1 + 3x2 + 4x3', 'x1 + 6x2 + x3 >= 10\n2x1 + 3x2 + x3 >= 15', 'min'),
    examples: [{ label: 'May 2022 (min 6x1+3x2+4x3)', v: { type: 'min', obj: '6x1 + 3x2 + 4x3', cons: 'x1 + 6x2 + x3 >= 10\n2x1 + 3x2 + x3 >= 15' } }, { label: 'Dec 2022 (infeasible)', v: { type: 'min', obj: 'x1 + x2', cons: '2x1 + x2 >= 2\n-x1 - x2 >= 1' } }, { label: 'May 2024 type', v: { type: 'min', obj: '2x1 + x2', cons: '3x1 + x2 >= 3\n4x1 + 3x2 >= 6\nx1 + 2x2 <= 3' } }],
    solve(f) {
      const lp = getLP(f), r = m5.dualSimplex(lp);
      const ans = r.status === 'optimal' ? E.X(lp.n).map((v, i) => '\\(' + v + ' = ' + r.x[i].tex() + '\\)').join(', ') + '; \\(z_{' + lp.type + '} = ' + r.z.tex() + '\\)' : r.status === 'infeasible' ? '<b>No feasible solution</b>' : '<b>Dual simplex not applicable</b> — use 5.1';
      return { answer: ans, pre: '<div class="box formula">\\[' + m5.lpTex(lp) + '\\]</div>' + r.tables.join(''), steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm5-dual', num: '5.3', title: 'Write the dual of an LPP', chip: 'Q1 (5 marks)',
    intro: 'Unrestricted variables: list their numbers, e.g. <code>2</code> if x₂ is unrestricted in sign.',
    fields: lpFields('3x1 + 10x2 + 2x3', '2x1 + 3x2 + 2x3 <= 8\n3x1 - 2x2 + 4x3 = 4', 'max') + UI.field('Unrestricted variables (optional)', 'urs', ''),
    examples: [{ label: 'Dec 2022 Q1c', v: { type: 'max', obj: '3x1 + 10x2 + 2x3', cons: '2x1 + 3x2 + 2x3 <= 8\n3x1 - 2x2 + 4x3 = 4', urs: '' } }, { label: 'min with ≤ mixed', v: { type: 'min', obj: '2x1 + 3x2', cons: 'x1 + x2 >= 5\n2x1 - x2 <= 4', urs: '' } }],
    solve(f) {
      const lp = getLP(f), urs = (f.urs.value.match(/\d/g) || []).map(Number); const vs = Array.from({ length: lp.n }, (_, i) => urs.indexOf(i + 1) >= 0 ? 'urs' : '>=0');
      const r = m5.dual(lp, vs); return { answer: 'Dual: \\(' + r.tex.replace(/[,;]?\\\\ /g, ',\\; ').replace(/\\\\/g, ' ') + '\\)', steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm5-bas', num: '5.4', title: 'All basic solutions (types of solution)', chip: 'Q1 favourite',
    fields: lpFields('x1 + 3x2 + 3x3', 'x1 + 2x2 + 3x3 = 4\n2x1 + 3x2 + 5x3 = 7', 'max'),
    examples: [{ label: 'May 2023 / May 2024', v: { type: 'max', obj: 'x1 + 3x2 + 3x3', cons: 'x1 + 2x2 + 3x3 = 4\n2x1 + 3x2 + 5x3 = 7' } }, { label: 'Dec 2024 Q5a', v: { type: 'max', obj: 'x1 - 2x2 + 4x3', cons: 'x1 + 2x2 + 3x3 = 7\n3x1 + 4x2 + 6x3 = 15' } }],
    solve(f) {
      const lp = getLP(f), r = m5.basicSolutions(lp), X = E.X(lp.n);
      const tbl = '<div class="tblwrap"><table><tr><th>#</th><th>Non-basic (= 0)</th><th>Basic</th><th>Solution</th><th>Type</th><th>z</th></tr>' + r.rows.map((s, i) => {
        const nb = X.filter((_, j) => s.B.indexOf(j) < 0).map(v => '\\(' + v + '\\)').join(', '), bs = s.B.map(j => '\\(' + X[j] + '\\)').join(', ');
        if (!s.x) return '<tr class="dim"><td>' + (i + 1) + '</td><td>' + nb + '</td><td>' + bs + '</td><td colspan="3">no solution (singular system)</td></tr>';
        return '<tr class="' + (s.opt ? 'rowhi' : '') + '"><td>' + (i + 1) + '</td><td>' + nb + '</td><td>' + bs + '</td><td>\\((' + s.x.map(v => v.tex()).join(', ') + ')\\)</td><td>' + (s.feas ? 'feasible' : '<span class="bad">infeasible</span>') + (s.degen ? ', degenerate' : ', non-degenerate') + (s.opt ? ' — <b>optimal</b>' : '') + '</td><td>' + (s.feas ? '\\(' + s.z.tex() + '\\)' : '—') + '</td></tr>';
      }).join('') + '</table></div>';
      return { answer: r.best ? 'Optimal basic feasible solution: \\((' + r.best.x.map(v => v.tex()).join(', ') + ')\\), \\(z = ' + r.best.z.tex() + '\\)' : 'No basic feasible solution', pre: tbl, steps: r.steps };
    }
  });
  h += UI.practice('M5', [
    { q: T`Maximise \(z = 3x_1 + 2x_2 + 5x_3\) s.t. \(x_1 + 2x_2 + x_3 \le 430,\ 3x_1 + 2x_3 \le 460,\ x_1 + 4x_2 \le 420\).`, src: 'May 2023 Q2c', a: T`\(x_1 = 0,\ x_2 = 100,\ x_3 = 230\), \(z_{max} = 1350\).`, load: { id: 'm5-smx', v: { type: 'max', obj: '3x1 + 2x2 + 5x3', cons: 'x1 + 2x2 + x3 <= 430\n3x1 + 2x3 <= 460\nx1 + 4x2 <= 420' } } },
    { q: T`Maximise \(z = 4x_1 + 10x_2\) s.t. \(2x_1 + x_2 \le 50,\ 2x_1 + 5x_2 \le 100,\ 2x_1 + 3x_2 \le 90\).`, src: 'Dec 2022 Q2c', a: T`\(z_{max} = 200\) at \(x_1 = 0, x_2 = 20\); the final table has \(C_j - Z_j = 0\) for non-basic \(x_1\) → <b>alternative optima</b> (objective parallel to \(2x_1 + 5x_2 \le 100\)).`, load: { id: 'm5-smx', v: { type: 'max', obj: '4x1 + 10x2', cons: '2x1 + x2 <= 50\n2x1 + 5x2 <= 100\n2x1 + 3x2 <= 90' } } },
    { q: T`Big-M: Maximise \(z = x_1 + 2x_2 + 3x_3 - x_4\) s.t. \(x_1 + 2x_2 + 3x_3 = 15,\ 2x_1 + x_2 + 5x_3 = 20,\ x_1 + 2x_2 + x_3 + x_4 = 10\).`, src: 'Dec 2024 Q3c', a: T`\(x_1 = x_2 = x_3 = \tfrac52,\ x_4 = 0\), \(z_{max} = 15\).`, load: { id: 'm5-smx', v: { type: 'max', obj: 'x1 + 2x2 + 3x3 - x4', cons: 'x1 + 2x2 + 3x3 = 15\n2x1 + x2 + 5x3 = 20\nx1 + 2x2 + x3 + x4 = 10' } } },
    { q: T`Dual simplex: Minimise \(z = 6x_1 + 3x_2 + 4x_3\) s.t. \(x_1 + 6x_2 + x_3 \ge 10,\ 2x_1 + 3x_2 + x_3 \ge 15\).`, src: 'May 2022 Q3e', a: T`\(x_1 = 0, x_2 = 5, x_3 = 0\), \(z_{min} = 15\).`, load: { id: 'm5-dsx', v: { type: 'min', obj: '6x1 + 3x2 + 4x3', cons: 'x1 + 6x2 + x3 >= 10\n2x1 + 3x2 + x3 >= 15' } } },
    { q: T`Write the dual: Max \(z = 3x_1 + 10x_2 + 2x_3\) s.t. \(2x_1 + 3x_2 + 2x_3 \le 8,\ 3x_1 - 2x_2 + 4x_3 = 4\).`, src: 'Dec 2022 Q1c', a: T`Min \(w = 8y_1 + 4y_2\) s.t. \(2y_1 + 3y_2 \ge 3,\ 3y_1 - 2y_2 \ge 10,\ 2y_1 + 4y_2 \ge 2\); \(y_1 \ge 0\), \(y_2\) unrestricted.`, load: { id: 'm5-dual', v: { type: 'max', obj: '3x1 + 10x2 + 2x3', cons: '2x1 + 3x2 + 2x3 <= 8\n3x1 - 2x2 + 4x3 = 4', urs: '' } } },
    { q: T`Find all basic solutions of \(x_1 + 2x_2 + 3x_3 = 4,\ 2x_1 + 3x_2 + 5x_3 = 7\) and the optimal one for max \(z = x_1 + 3x_2 + 3x_3\).`, src: 'May 2023 Q1c, May 2024 Q1d', a: T`(2, 1, 0) feasible, z = 5 — <b>optimal</b>; (1, 0, 1) feasible, z = 4; (0, −1, 2) infeasible. All non-degenerate.`, load: { id: 'm5-bas', v: { type: 'max', obj: 'x1 + 3x2 + 3x3', cons: 'x1 + 2x2 + 3x3 = 4\n2x1 + 3x2 + 5x3 = 7' } } }
  ]);
  return h;
};
})();
