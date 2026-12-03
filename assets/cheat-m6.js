/* Feynman cheat sheet — Module 6 text */
(function () {
'use strict';
const T = String.raw;
const CH = window.CHEAT = window.CHEAT || { C: {}, A: {}, F: {}, S: {} };
Object.assign(CH.C, {
'm6.unc': {
  idea: T`At a peak or a valley the ground is flat: set every partial derivative to 0, then use the Hessian to tell whether it's a maximum, a minimum or a saddle.`,
  feyn: T`Standing on a hill-top, you can't go up in any direction: every slope is zero. So solve \(\partial f/\partial x_i = 0\). A flat spot could still be a valley or a saddle (like a horse saddle). The Hessian, the table of second derivatives, checks the curvature: all its leading minors positive means a valley (minimum); alternating signs −, +, − means a peak (maximum).`,
  ex: T`<b>Finding the cheapest point to set up a gym</b> between three housing areas: cost goes down, then up again, and the bottom of that bowl is where every slope is zero.`,
  recipe: [T`Solve \(f_{x_1} = f_{x_2} = f_{x_3} = 0\).`, T`Build the Hessian \(H = [f_{x_ix_j}]\).`, T`Leading minors \(D_1, D_2, D_3\): all > 0 means minimum; signs −, +, − mean maximum; otherwise a saddle.`, T`Put the point into f.`],
  trap: T`Mixed terms like \(x_2x_3\) put non-zero off-diagonal entries in H. Don't forget them.` },
'm6.lag': {
  idea: T`To optimise f under an equality constraint g = b, find where f's "uphill direction" lines up with the constraint's: \(\nabla f = \lambda\nabla g\). λ is the price of the constraint.`,
  feyn: T`You must stay on a road (the constraint) and want the highest point of the land (f) along it. At the best point the road just touches a contour line of f, so the two "normal" arrows point the same way: \(\nabla f = \lambda\nabla g\). Build \(L = f - \lambda(g - b)\) and set all its partial derivatives to 0. λ tells you how much the best value would improve if the constraint were relaxed by 1 unit.`,
  ex: T`<b>Fixed weekly budget.</b> You split ₹10 between three things you enjoy, each with diminishing returns. The best split is where the last rupee gives the same joy everywhere; that common "joy per rupee" is λ. Investment portfolios are split this way.`,
  recipe: [T`\(L = f - \lambda(g - b)\) (one \(\lambda\) for each constraint).`, T`Set \(\partial L/\partial x_i = 0\) and \(\partial L/\partial\lambda = 0\); solve the linear system (express each \(x_i\) in terms of λ, then substitute into the constraint).`, T`Bordered Hessian \(H^B = \begin{bmatrix}0 & \nabla g\\ \nabla g^T & \nabla^2 L\end{bmatrix}\).`, T`n = 2, m = 1: \(\Delta_3 > 0\) max, < 0 min. n = 3, m = 1: signs of \((\Delta_3, \Delta_4)\): (+, −) max, (−, −) min. n = 3, m = 2: \(\Delta_5\) > 0 min, < 0 max.`],
  trap: T`The sign rule depends on n and m. Pick the right row.` },
'm6.kt': {
  idea: T`Kuhn–Tucker is Lagrange for "≤" constraints: either the constraint is tight (on the boundary, λ ≥ 0) or slack (inside, λ = 0). Try both cases and keep the one that satisfies every condition.`,
  feyn: T`A ≤ fence might not matter: if the best point is already inside, ignore the fence (λ = 0). If the best point wants to go beyond the fence, you get pushed onto it (the constraint holds as "=", with λ > 0). So: (1) solve without the constraint and check whether it is obeyed; (2) if not, solve on the boundary with Lagrange, and check that λ ≥ 0.`,
  ex: T`<b>"Train at most 6 hours a week."</b> If your ideal plan is only 4 hours, the limit doesn't bind (λ = 0). If your ideal is 9 hours, you train exactly 6 hours, and λ is how much better you'd get with one more allowed hour.`,
  recipe: [T`Max f subject to \(h(x) \le 0\): \(f_{x_i} - \lambda h_{x_i} = 0\), \(\lambda h = 0\), \(h \le 0\), \(\lambda \ge 0\).`, T`Case λ = 0: solve \(\nabla f = 0\). If the point obeys h ≤ 0, it's a candidate.`, T`Case h = 0: solve with the constraint as an equality; accept only if λ ≥ 0.`, T`Compare the valid candidates. For a concave f (max) the KT point is the global maximum.`],
  trap: T`A KT point with λ < 0 is rejected. If f is not concave (like \(2x_1^2 + 12x_1x_2 - 7x_2^2\)), check along the boundary too.` }
});
Object.assign(CH.A, {
'M22 Q3 F': T`Three separate bowls (\(x_1^2 - 8x_1\) …): complete the square, giving the minimum at (4, 5, 6).`,
'M24 Q5 b': T`Same shape, different linear terms: the minimum is at (2, 4, 6).`,
'M25 Q3 a': T`Repeat of May 2022 Q3F.`,
'D25 Q3 a': T`An upside-down bowl with a mixed term \(x_2x_3\): expect a maximum.`,
'M22 Q1.10 (MCQ)': T`Only λ is asked: express \(x_1 = \lambda/12\) and \(x_2 = \lambda/2\), then put them into the constraint.`,
'M22 Q4 F': T`One constraint, two variables: use the \(\Delta_3\) test.`,
'D22 Q3 c': T`Two constraints, three variables: two λ's, then use the \(\Delta_5\) test.`,
'D22 Q4 a': T`Distance-like function: the closest point to (5, 3, 2) on the plane \(x_1 + x_2 + x_3 = 7\).`,
'M23 Q3 c': T`Two equations in two unknowns already pin the point down. Just find it and the λ's.`,
'M23 Q5 a': T`One constraint, two variables; the function is concave, so it's a maximum.`,
'D23 Q5 c': T`A convex quadratic with a sum constraint, so it's a minimum. Asked twice.`,
'M24 Q3 b': T`A concave quadratic with a sum constraint, so it's a maximum. Asked 3 times.`,
'D24 Q5 c': T`Repeat of May 2024 Q3b.`,
'M25 Q5 b': T`Repeat of Dec 2023 Q5c.`,
'D25 Q5 b': T`Third time for May 2024 Q3b.`,
'M22 Q2 F': T`The unconstrained peak (2.5, 2) breaks \(2x_1 + x_2 \le 5\), so the constraint is tight.`,
'D22 Q6 c': T`f is not concave (\(2x_1^2\) grows), so the best point is on the boundary \(2x_1 + 5x_2 = 98\). Asked 4 times!`,
'M23 Q6 c': T`Same as May 2022 Q2F, written as \(h \le 0\).`,
'D23 Q6 c': T`Two constraints, three variables; \(x_3\) only lowers f, so \(x_3 = 0\). Test which constraint binds.`,
'M24 Q4 c': T`Repeat of Dec 2022 Q6c.`,
'D24 Q6 c': T`Repeat of Dec 2022 Q6c.`,
'M25 Q4 c': T`The peak (4, 5) breaks \(3x_1 + 2x_2 \le 6\), so you are pushed onto the line.`,
'D25 Q4 c': T`Fourth time: 4900 at (44, 2).`
});
Object.assign(CH.F, {
'M22 Q1.10 (MCQ)': T`\(\lambda = \dfrac{84}{31}\) (at \(x_1 = \tfrac{7}{31},\ x_2 = \tfrac{42}{31}\), minimum \(z = \tfrac{294}{31}\))`
});
})();
