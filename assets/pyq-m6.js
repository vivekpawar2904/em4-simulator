/* PYQ map — Module 6: Nonlinear programming */
(function () {
'use strict';
const { L, q, T } = window.PYQ;
const U8 = L('m6-unc', { f: 'x1^2 + x2^2 + x3^2 - 8x1 - 10x2 - 12x3 + 100' });
const LG12 = L('m6-lag', { f: '12x1 + 8x2 + 6x3 - x1^2 - x2^2 - x3^2 - 23', cons: 'x1 + x2 + x3 = 10' });
const LG10 = L('m6-lag', { f: '10x1 + 8x2 + 6x3 + 2x1^2 + x2^2 + 3x3^2 - 100', cons: 'x1 + x2 + x3 = 20' });
const KT10 = L('m6-kt', { type: 'max', f: '10x1 + 4x2 - 2x1^2 - x2^2', cons: '2x1 + x2 <= 5' });
const KT12 = L('m6-kt', { type: 'max', f: '12x1x2 + 2x1^2 - 7x2^2', cons: '2x1 + 5x2 <= 98' });
PYQ.mods.m6 = { name: 'Nonlinear Programming', concepts: [
{ key: 'unc', title: 'Unconstrained extrema (relative max / min)', calc: 'm6-unc',
  simple: T`With no constraints, set every first partial derivative to 0 to find the stationary point. Then check the Hessian (the matrix of second derivatives): leading minors all + → minimum; signs −, +, − → maximum; anything else → saddle point.`,
  real: T`<b>The best launch angle for a javelin</b>, or the cruising speed that gives a car its lowest fuel use per km: you look for where the slope becomes zero.`,
  industry: T`Training machine-learning models (gradient = 0), least-squares curve fitting, and engineering design optimisation.`,
  qs: [
    q('M22', 'Q3 F', 5, T`Relative max/min of \(z = x_1^2 + x_2^2 + x_3^2 - 8x_1 - 10x_2 - 12x_3 + 100\)`, { rep: 'U-8', loads: [U8] }),
    q('M24', 'Q5 b', 6, T`Relative max/min of \(z = x_1^2 + x_2^2 + x_3^2 - 4x_1 - 8x_2 - 12x_3 + 100\)`, { loads: [L('m6-unc', { f: 'x1^2 + x2^2 + x3^2 - 4x1 - 8x2 - 12x3 + 100' })] }),
    q('M25', 'Q3 a', 6, T`Relative max/min of \(z = x_1^2 + x_2^2 + x_3^2 - 8x_1 - 10x_2 - 12x_3 + 100\)`, { rep: 'U-8', loads: [U8] }),
    q('D25', 'Q3 a', 6, T`Relative max/min of \(z = x_1 + 2x_3 + x_2x_3 - x_1^2 - x_2^2 - x_3^2\)`, { loads: [L('m6-unc', { f: 'x1 + 2x3 + x2x3 - x1^2 - x2^2 - x3^2' })] })
  ] },
{ key: 'lag', title: 'Lagrange multipliers (equality constraints)', calc: 'm6-lag',
  simple: T`To optimise f subject to g = b, form \(L = f - \lambda(g - b)\) and set every partial derivative (including \(\partial L/\partial\lambda\)) to 0. Solve for x and λ. λ tells how much the best value changes if b goes up by 1. The bordered Hessian decides whether it's a max or a min.`,
  real: T`<b>Exactly 10 training hours a week</b> to split between cardio, weights and yoga to get the highest fitness score. λ is the extra score one more hour would give you.`,
  industry: T`Economics (the best purchase within a fixed budget), portfolio optimisation with a budget, engineering design (least material for a fixed volume), and machine learning (deriving support vector machines and maximum-entropy models).`,
  qs: [
    q('M22', 'Q1.10 (MCQ)', 2, T`Value of λ for: optimise \(z = 6x_1^2 + 5x_2^2\) s.t. \(x_1 + 5x_2 = 7\)`, { note: 'λ = 84/31.', loads: [L('m6-lag', { f: '6x1^2 + 5x2^2', cons: 'x1 + 5x2 = 7' })] }),
    q('M22', 'Q4 F', 5, T`Optimise \(z = 4x_1 + 6x_2 - 2x_1^2 - 2x_1x_2 - 2x_2^2\) s.t. \(x_1 + 2x_2 = 2\)`, { loads: [L('m6-lag', { f: '4x1 + 6x2 - 2x1^2 - 2x1x2 - 2x2^2', cons: 'x1 + 2x2 = 2' })] }),
    q('D22', 'Q3 c', 8, T`Optimise \(z = x_1^2 + x_2^2 + x_3^2\) s.t. \(x_1 + x_2 + 3x_3 = 2,\ 5x_1 + 2x_2 + x_3 = 5\)`, { loads: [L('m6-lag', { f: 'x1^2 + x2^2 + x3^2', cons: 'x1 + x2 + 3x3 = 2\n5x1 + 2x2 + x3 = 5' })] }),
    q('D22', 'Q4 a', 6, T`Optimise \(z = x_1^2 + x_2^2 + x_3^2 - 10x_1 - 6x_2 - 4x_3\) s.t. \(x_1 + x_2 + x_3 = 7\)`, { loads: [L('m6-lag', { f: 'x1^2 + x2^2 + x3^2 - 10x1 - 6x2 - 4x3', cons: 'x1 + x2 + x3 = 7' })] }),
    q('M23', 'Q3 c', 8, T`Optimise \(z = 6x_1 + 8x_2 - x_1^2 - x_2^2\) s.t. \(4x_1 + 3x_2 = 16,\ 3x_1 + 5x_2 = 15\)`, { note: 'Two equations in two unknowns already fix the point (x₁, x₂) = (35/11, 12/11), so there is nothing left to optimise. Find λ₁ and λ₂ from the stationarity equations.', loads: [L('m6-lag', { f: '6x1 + 8x2 - x1^2 - x2^2', cons: '4x1 + 3x2 = 16\n3x1 + 5x2 = 15' })] }),
    q('M23', 'Q5 a', 6, T`Optimise \(z = 4x_1 + 8x_2 - x_1^2 - x_2^2\) s.t. \(x_1 + x_2 = 4\)`, { loads: [L('m6-lag', { f: '4x1 + 8x2 - x1^2 - x2^2', cons: 'x1 + x2 = 4' })] }),
    q('D23', 'Q5 c', 8, T`Optimise \(z = 10x_1 + 8x_2 + 6x_3 + 2x_1^2 + x_2^2 + 3x_3^2 - 100\) s.t. \(x_1 + x_2 + x_3 = 20\)`, { rep: 'LG-10', loads: [LG10] }),
    q('M24', 'Q3 b', 6, T`Optimise \(z = 12x_1 + 8x_2 + 6x_3 - x_1^2 - x_2^2 - x_3^2 - 23\) s.t. \(x_1 + x_2 + x_3 = 10\)`, { rep: 'LG-12', loads: [LG12] }),
    q('D24', 'Q5 c', 8, T`Optimise \(z = 12x_1 + 8x_2 + 6x_3 - x_1^2 - x_2^2 - x_3^2 - 23\) s.t. \(x_1 + x_2 + x_3 = 10\)`, { rep: 'LG-12', loads: [LG12] }),
    q('M25', 'Q5 b', 6, T`Optimise \(z = 10x_1 + 8x_2 + 6x_3 + 2x_1^2 + x_2^2 + 3x_3^2 - 100\) s.t. \(x_1 + x_2 + x_3 = 20\)`, { rep: 'LG-10', loads: [LG10] }),
    q('D25', 'Q5 b', 6, T`Optimise \(z = 12x_1 + 8x_2 + 6x_3 - x_1^2 - x_2^2 - x_3^2 - 23\) s.t. \(x_1 + x_2 + x_3 = 10\)`, { rep: 'LG-12', loads: [LG12] })
  ] },
{ key: 'kt', title: 'Kuhn–Tucker conditions (inequality constraints)', calc: 'm6-kt',
  simple: T`Kuhn–Tucker extends Lagrange to "≤" limits. Each constraint is either tight (holds as "=", with λ ≥ 0) or slack (λ = 0), which is why \(\lambda\,h = 0\). Try the cases, solve each, and keep the one that satisfies every condition (λ ≥ 0, h ≤ 0, x ≥ 0).`,
  real: T`<b>"At most 6 hours of training a week":</b> if your ideal plan needs only 4 hours, the limit doesn't matter (λ = 0). If it needs 8, you hit the limit and it becomes tight (λ > 0).`,
  industry: T`Support vector machines in ML (the KKT conditions pick out the support vectors), optimal power flow in electricity grids, portfolios with no-short-selling limits, and resource allocation in wireless networks.`,
  qs: [
    q('M22', 'Q2 F', 5, T`Max \(z = -2x_1^2 - x_2^2 + 10x_1 + 4x_2\) s.t. \(2x_1 + x_2 \le 5\)`, { rep: 'KT-10', loads: [KT10] }),
    q('D22', 'Q6 c', 8, T`Max \(z = 2x_1^2 - 7x_2^2 + 12x_1x_2\) s.t. \(2x_1 + 5x_2 \le 98\)`, { rep: 'KT-12', loads: [KT12] }),
    q('M23', 'Q6 c', 8, T`Max \(z = 10x_1 + 4x_2 - 2x_1^2 - x_2^2\) s.t. \(2x_1 + x_2 - 5 \le 0\)`, { rep: 'KT-10', loads: [KT10] }),
    q('D23', 'Q6 c', 8, T`Max \(z = 4x_1 + 6x_2 - x_1^2 - x_2^2 - x_3^2\) s.t. \(x_1 + x_2 \le 2,\ 2x_1 + 3x_2 \le 12\)`, { loads: [L('m6-kt', { type: 'max', f: '4x1 + 6x2 - x1^2 - x2^2 - x3^2', cons: 'x1 + x2 <= 2\n2x1 + 3x2 <= 12' })] }),
    q('M24', 'Q4 c', 8, T`Max \(z = 12x_1x_2 + 2x_1^2 - 7x_2^2\) s.t. \(2x_1 + 5x_2 \le 98\)`, { rep: 'KT-12', loads: [KT12] }),
    q('D24', 'Q6 c', 8, T`Max \(z = 12x_1x_2 + 2x_1^2 - 7x_2^2\) s.t. \(2x_1 + 5x_2 \le 98\)`, { rep: 'KT-12', loads: [KT12] }),
    q('M25', 'Q4 c', 8, T`Max \(z = 8x_1 + 10x_2 - x_1^2 - x_2^2\) s.t. \(3x_1 + 2x_2 \le 6\)`, { loads: [L('m6-kt', { type: 'max', f: '8x1 + 10x2 - x1^2 - x2^2', cons: '3x1 + 2x2 <= 6' })] }),
    q('D25', 'Q4 c', 8, T`Max \(z = 2x_1^2 - 7x_2^2 + 12x_1x_2\) s.t. \(2x_1 + 5x_2 \le 98\)`, { rep: 'KT-12', loads: [KT12] })
  ] }
] };
})();
