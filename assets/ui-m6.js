/* Module 6 — Non-linear programming */
(function () {
'use strict';
const T = UI.T, E = EM4, m6 = EM4.m6;
TABS.m6 = function () {
  let h = UI.subnav([['c60', '6.0 Concepts'], ['m6-lag', '6.1 Lagrange multipliers'], ['m6-kt', '6.2 Kuhn–Tucker'], ['m6-unc', '6.3 Unconstrained extrema'], ['M6prac', 'Practice']]);
  h += UI.concept('6.0', 'Non-linear programming in plain words <span class="chip lec">Module 6 · 6 hrs · CO6</span>', T`
<div class="grid2"><div>
<div class="box feyn"><b>Big idea.</b> The objective is curved (has \(x^2\) or \(x_1x_2\) terms). With an <b>equality</b> constraint you can only walk along a line/plane; the best point is where the objective's contour just touches it — there \(\nabla f = \lambda \nabla g\). λ (the <b>Lagrange multiplier</b>) is the "price" of the constraint: how much the optimum changes per unit change of its RHS.</div>
<div class="box formula"><b>Lagrange method:</b> \(L = f - \lambda(g - b)\) (one constraint) or \(L = f - \lambda_1(g_1 - b_1) - \lambda_2(g_2 - b_2)\). Set \(\partial L/\partial x_i = 0\), \(\partial L/\partial\lambda = 0\), solve.<br><b>Bordered Hessian</b> \(H^B = \begin{bmatrix}O & P\\P^T & Q\end{bmatrix}\) (P = constraint gradients, Q = second derivatives of L). n variables, m constraints: check the last n − m leading minors, starting with order 2m + 1.<br>• n = 2, m = 1: \(\Delta_3 > 0\) → max, \(\Delta_3 < 0\) → min.<br>• n = 3, m = 1: \(\Delta_3 > 0, \Delta_4 < 0\) → max; \(\Delta_3 < 0, \Delta_4 < 0\) → min.<br>• n = 3, m = 2: \(\Delta_5 < 0\) → max, \(\Delta_5 > 0\) → min.</div>
</div><div>
<div class="box formula"><b>Kuhn–Tucker</b> (max f subject to \(h(x) = g(x) - b \le 0\)):<br>\(\dfrac{\partial f}{\partial x_i} - \lambda\dfrac{\partial h}{\partial x_i} = 0\), \(\lambda h = 0\), \(h \le 0\), \(\lambda \ge 0\).<br>Case 1: λ = 0 (constraint inactive) → unconstrained optimum; accept if it satisfies \(h \le 0\). Case 2: λ ≠ 0 → h = 0, solve like Lagrange; accept if λ ≥ 0. For minimisation, maximise −f. If f is concave (max) / convex (min), the K–T point is the global optimum.</div>
<div class="box formula"><b>Unconstrained:</b> \(\nabla f = 0\); Hessian leading minors all &gt; 0 → minimum; alternating −, +, − → maximum; otherwise saddle.</div>
<div class="box tip"><b>Memory hook "L-S-B":</b> write <b>L</b>agrangian, <b>S</b>olve the partial-derivative equations, check with the <b>B</b>ordered Hessian. For K–T, write the four conditions first — they carry marks even before solving.</div>
<div class="box note"><b>Self-learning:</b> two inequality constraints (handled by 6.2 — enter two lines), golden-section and Newton's 1-D search, gradient search.</div>
</div></div>`);
  h += UI.calc({
    id: 'm6-lag', num: '6.1', title: 'Lagrange multipliers (1 or 2 equality constraints) with bordered Hessian', chip: '6–8 marks every year',
    intro: 'Quadratic objective in x1, x2, x3 (e.g. <code>x1^2 + x2^2 - 10x1 + 2x1x2</code>). One constraint per line.',
    fields: UI.field('Optimise z =', 'f', '12x1 + 8x2 + 6x3 - x1^2 - x2^2 - x3^2 - 23', { wide: true }) + UI.field('Equality constraint(s)', 'cons', 'x1 + x2 + x3 = 10', { type: 'textarea', wide: true, rows: 2 }),
    examples: [{ label: 'May 2024 / Dec 2024', v: { f: '12x1 + 8x2 + 6x3 - x1^2 - x2^2 - x3^2 - 23', cons: 'x1 + x2 + x3 = 10' } }, { label: 'two constraints (Dec 2022)', v: { f: 'x1^2 + x2^2 + x3^2', cons: 'x1 + x2 + 3x3 = 2\n5x1 + 2x2 + x3 = 5' } }, { label: 'Dec 2022 Q4a', v: { f: 'x1^2 + x2^2 + x3^2 - 10x1 - 6x2 - 4x3', cons: 'x1 + x2 + x3 = 7' } }, { label: '2 variables', v: { f: '4x1 + 6x2 - 2x1^2 - 2x1x2 - 2x2^2', cons: 'x1 + 2x2 = 2' } }],
    solve(f) {
      const r = m6.lagrange(f.f.value, f.cons.value.split(/\n/).map(s => s.trim()).filter(Boolean));
      return { answer: (r.kind === 'max' ? 'Maximum' : r.kind === 'min' ? 'Minimum' : 'Stationary point') + ' \\(z = ' + r.val.texd() + '\\) at \\((' + r.x.map(v => v.tex()).join(', ') + ')\\), \\(\\lambda = ' + r.lam.map(v => v.tex()).join(', ') + '\\)', steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm6-kt', num: '6.2', title: 'Kuhn–Tucker conditions (≤ / ≥ constraints, x ≥ 0)', chip: '8 marks every year',
    fields: UI.field('Type', 'type', 'max', { type: 'select', options: [['max', 'Maximise'], ['min', 'Minimise']] }) + UI.field('z =', 'f', '8x1 + 10x2 - x1^2 - x2^2', { wide: true }) + UI.field('Inequality constraint(s)', 'cons', '3x1 + 2x2 <= 6', { type: 'textarea', wide: true, rows: 2 }),
    examples: [{ label: 'May 2025 (8x1+10x2−x1²−x2²)', v: { type: 'max', f: '8x1 + 10x2 - x1^2 - x2^2', cons: '3x1 + 2x2 <= 6' } }, { label: '12x1x2+2x1²−7x2² (Dec 2022/24)', v: { type: 'max', f: '2x1^2 - 7x2^2 + 12x1x2', cons: '2x1 + 5x2 <= 98' } }, { label: 'May 2022 Q2f', v: { type: 'max', f: '-2x1^2 - x2^2 + 10x1 + 4x2', cons: '2x1 + x2 <= 5' } }, { label: 'two constraints (min)', v: { type: 'min', f: 'x1^2 + x2^2 + x3^2 - 4x1 - 6x2', cons: 'x1 + x2 <= 2\n2x1 + 3x2 <= 12' } }],
    solve(f) {
      const r = m6.kuhnTucker(f.f.value, f.cons.value.split(/\n/).map(s => s.trim()).filter(Boolean), f.type.value);
      return { answer: r.best ? '\\(z_{' + f.type.value + '} = ' + r.best.val.texd() + '\\) at \\((' + r.best.x.map(v => v.tex()).join(', ') + ')\\)' : 'No K–T point found', steps: r.steps };
    }
  });
  h += UI.calc({
    id: 'm6-unc', num: '6.3', title: 'Relative maximum / minimum (no constraints)', chip: '6 marks, frequent',
    fields: UI.field('f =', 'f', 'x1^2 + x2^2 + x3^2 - 4x1 - 8x2 - 12x3 + 100', { wide: true }),
    examples: [{ label: 'May 2024 Q5b', v: { f: 'x1^2 + x2^2 + x3^2 - 4x1 - 8x2 - 12x3 + 100' } }, { label: 'saddle example', v: { f: 'x1^2 - x2^2 + 2x1' } }],
    solve(f) { const r = m6.unconstrained(f.f.value); return { answer: (r.kind === 'min' ? 'Minimum' : r.kind === 'max' ? 'Maximum' : 'Saddle / no extremum') + ' at \\((' + r.x.map(v => v.tex()).join(', ') + ')\\), f = \\(' + r.val.texd() + '\\)', steps: r.steps }; }
  });
  h += UI.practice('M6', [
    { q: T`Optimise \(z = 12x_1 + 8x_2 + 6x_3 - x_1^2 - x_2^2 - x_3^2 - 23\) s.t. \(x_1 + x_2 + x_3 = 10\).`, src: 'May 2024 Q3b, Dec 2024 Q5c, Dec 2025 Q5b', a: T`\(\partial L/\partial x_i = 0\) gives \(x_1 = 6 - \tfrac{\lambda}{2}, x_2 = 4 - \tfrac{\lambda}{2}, x_3 = 3 - \tfrac{\lambda}{2}\); the constraint gives λ = 2, so \(x = (5, 3, 2)\). \(\Delta_3 = 4 > 0,\ \Delta_4 = -12 < 0\) → <b>maximum</b>, \(z_{max} = 35\).`, load: { id: 'm6-lag', v: { f: '12x1 + 8x2 + 6x3 - x1^2 - x2^2 - x3^2 - 23', cons: 'x1 + x2 + x3 = 10' } } },
    { q: T`Optimise \(z = x_1^2 + x_2^2 + x_3^2\) s.t. \(x_1 + x_2 + 3x_3 = 2,\ 5x_1 + 2x_2 + x_3 = 5\).`, src: 'Dec 2022 Q3c', a: T`\(x = (\tfrac{37}{46}, \tfrac{16}{46}, \tfrac{13}{46})\), \(\Delta_5 = 460 > 0\) → minimum, \(z_{min} = \tfrac{39}{46} \approx 0.8478\).`, load: { id: 'm6-lag', v: { f: 'x1^2 + x2^2 + x3^2', cons: 'x1 + x2 + 3x3 = 2\n5x1 + 2x2 + x3 = 5' } } },
    { q: T`Optimise \(z = x_1^2 + x_2^2 + x_3^2 - 10x_1 - 6x_2 - 4x_3\) s.t. \(x_1 + x_2 + x_3 = 7\).`, src: 'Dec 2022 Q4a', a: T`\((4, 2, 1)\), λ = −2, \(\Delta_3 = -4, \Delta_4 = -12\) → minimum, \(z_{min} = -35\).`, load: { id: 'm6-lag', v: { f: 'x1^2 + x2^2 + x3^2 - 10x1 - 6x2 - 4x3', cons: 'x1 + x2 + x3 = 7' } } },
    { q: T`K–T: Maximise \(z = 12x_1x_2 + 2x_1^2 - 7x_2^2\) s.t. \(2x_1 + 5x_2 \le 98\), \(x_1, x_2 \ge 0\).`, src: 'Dec 2022 Q6c, May 2024 Q4c, Dec 2024 Q6c, Dec 2025 Q4c', a: T`Case λ = 0: (0, 0), z = 0. Case λ ≠ 0: \(x_1 = 44, x_2 = 2\), λ = 100 ≥ 0 ✔, z = 4900. f is not concave, so compare the K–T points: \(z_{max} = 4900\) at (44, 2).`, load: { id: 'm6-kt', v: { type: 'max', f: '2x1^2 - 7x2^2 + 12x1x2', cons: '2x1 + 5x2 <= 98' } } },
    { q: T`K–T: Maximise \(z = 8x_1 + 10x_2 - x_1^2 - x_2^2\) s.t. \(3x_1 + 2x_2 \le 6\).`, src: 'May 2025 Q4c', a: T`λ = 0 gives (4, 5), which violates the constraint. λ ≠ 0: \(x_1 = \tfrac{4}{13}, x_2 = \tfrac{33}{13}\), λ = 32/13 ✔. \(z_{max} = \tfrac{277}{13} \approx 21.31\).`, load: { id: 'm6-kt', v: { type: 'max', f: '8x1 + 10x2 - x1^2 - x2^2', cons: '3x1 + 2x2 <= 6' } } },
    { q: T`Find the relative extremum of \(f = x_1^2 + x_2^2 + x_3^2 - 4x_1 - 8x_2 - 12x_3 + 100\).`, src: 'May 2024 Q5b', a: T`Stationary point (2, 4, 6); Hessian minors 2, 4, 8 &gt; 0 → minimum, \(f_{min} = 44\).`, load: { id: 'm6-unc', v: { f: 'x1^2 + x2^2 + x3^2 - 4x1 - 8x2 - 12x3 + 100' } } }
  ]);
  return h;
};
})();
