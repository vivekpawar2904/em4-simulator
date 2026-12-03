/* Feynman cheat sheet — Module 5 text */
(function () {
'use strict';
const T = String.raw;
const CH = window.CHEAT = window.CHEAT || { C: {}, A: {}, F: {}, S: {} };
Object.assign(CH.C, {
'm5.basic': {
  idea: T`With m equations and n unknowns (n > m), set any n − m variables to 0 and solve for the rest. Each such answer is a basic solution, and the best feasible one is the optimum.`,
  feyn: T`Too many unknowns for the equations? Switch some of them off (set them to 0) and solve the small square system that remains. There are \(\binom{n}{m}\) ways to choose which ones to switch off. Throw away answers with a negative value (infeasible), keep the rest (basic feasible solutions), and pick the one with the best z.`,
  ex: T`<b>Picking a diet from 3 foods with 2 nutrient targets.</b> Try every pair of foods (third one = 0), solve for the quantities, discard any "negative food", and choose the cheapest. That's exactly what the corners of an LP are.`,
  recipe: [T`Count: \(\binom{n}{m}\) basic solutions (e.g. \(\binom{3}{2} = 3\)).`, T`For each choice, set the non-basic variables = 0 and solve the 2×2 system (Cramer's rule).`, T`Classify: all ≥ 0 means feasible; a zero among the basics means degenerate; a negative value means infeasible.`, T`Compute z for each feasible one; the best is the optimal BFS.`],
  trap: T`If the 2×2 determinant is 0, that choice gives no basic solution. Say so.` },
'm5.smx': {
  idea: T`Simplex walks from corner to corner of the feasible region, always to a better corner, until no neighbour is better.`,
  feyn: T`The best answer of a linear problem always sits at a corner. Start at the origin (all slacks), and ask: "which variable, if I increase it, raises profit fastest?" (most positive \(C_j - Z_j\)). Increase it until some constraint runs out (minimum ratio), and that constraint's variable leaves. Repeat until no \(C_j - Z_j\) is positive.`,
  ex: T`<b>Bakery planning.</b> Cakes earn ₹10 and cookies ₹6, but oven hours and flour are limited. Simplex keeps swapping in the more profitable product until any further swap would lose money. Airlines, Zomato delivery routing and factories run the same algorithm.`,
  recipe: [T`Standard form: add a slack \(s_i\) to every ≤ constraint.`, T`Build the table: \(C_B\), basis, \(X_B\), coefficients; \(Z_j = \sum C_B a_{ij}\), \(\Delta_j = C_j - Z_j\).`, T`Entering variable = most positive \(\Delta_j\) (max problem). Leaving variable = smallest ratio \(X_B / a_{ij}\) over \(a_{ij} > 0\). Key element = where they meet.`, T`Divide the key row by the key element and clear the rest of the key column. Repeat until all \(\Delta_j \le 0\). Read off x and z.`],
  trap: T`A zero \(\Delta_j\) for a non-basic variable at the end means alternative optima. Mention it.` },
'm5.bigm': {
  idea: T`Big-M handles ≥ and = constraints by adding "artificial" helper variables and charging them a huge penalty M, so the method is forced to throw them out.`,
  feyn: T`A ≥ constraint has no ready-made starting variable, so we invent one (an artificial variable) just to get started. To make sure it disappears from the final answer, we give it a terrible profit of −M (M = huge). Simplex then kicks it out as fast as possible. If an artificial variable is still positive at the end, the problem has no feasible solution.`,
  ex: T`<b>Temporary staff.</b> To open a shop on day one you hire temps (artificial variables) at a crazy hourly rate. The manager replaces them with real staff as fast as possible. If a temp is still there at the end, the shop couldn't be staffed properly (infeasible).`,
  recipe: [T`≤: add a slack. ≥: subtract a surplus and add an artificial \(A_i\). =: add an artificial.`, T`Objective (max): give each artificial a coefficient of −M.`, T`Run simplex; the \(\Delta_j\) now contain M, so compare the M-coefficients first.`, T`At the end: all artificials at 0 means optimal; an artificial still positive means no feasible solution.`],
  trap: T`For a min problem, either use +M, or convert it to max(−z) and use −M. Be consistent.` },
'm5.dual': {
  idea: T`Every LP has a mirror-image "dual" LP: constraints become variables and variables become constraints, and both have the same optimal value.`,
  feyn: T`The primal asks "how much of each product should I make?". The dual asks "what is each resource worth?". Flip it like a transpose: the costs and the right-hand sides swap places, the matrix is transposed, max becomes min, and ≤ becomes ≥. An "=" constraint gives an unrestricted dual variable, and an unrestricted primal variable gives an "=" dual constraint.`,
  ex: T`<b>Selling vs renting your kitchen.</b> You can bake and sell (primal), or rent the oven and ingredients to someone else (dual). The fair rent for the resources equals your best profit. Economists call those dual values "shadow prices".`,
  recipe: [T`Make the primal canonical: for max, turn every constraint into ≤ (multiply a ≥ by −1).`, T`Dual: min \(w = \sum b_i y_i\); constraints \(A^T y \ge c\).`, T`An "=" constraint gives a \(y_i\) that is unrestricted; an unrestricted \(x_j\) gives an "=" in the j-th dual constraint.`, T`Write \(y_i \ge 0\) for the others.`],
  trap: T`Primal unbounded means the dual is infeasible (and vice versa can happen too).` },
'm5.dsx': {
  idea: T`Dual simplex starts from a table that is already "optimal-looking" but infeasible (some \(X_B < 0\)), and repairs the feasibility step by step.`,
  feyn: T`Ordinary simplex keeps the solution feasible and chases optimality. Dual simplex does the opposite: it keeps optimality and chases feasibility. Kick out the most negative \(X_B\) (the worst broken constraint). Bring in the variable with the smallest \(|\Delta_j / a_{rj}|\) over negative \(a_{rj}\), so that optimality isn't spoilt. Stop when every \(X_B \ge 0\).`,
  ex: T`<b>Cheapest diet that meets every nutrient minimum.</b> Start from "eat nothing" (cheapest, but every minimum is broken), then add the food that fixes the worst shortage at the lowest extra cost, and repeat until every minimum is met.`,
  recipe: [T`Convert min to max(−z), and multiply every ≥ constraint by −1 to make it ≤. Add slacks.`, T`Check that all \(\Delta_j \le 0\) (dual feasible). If not, dual simplex doesn't apply directly.`, T`Leaving: the most negative \(X_B\). Entering: the smallest \(|\Delta_j / a_{rj}|\) over \(a_{rj} < 0\).`, T`Pivot and repeat until all \(X_B \ge 0\). If a negative row has no negative \(a_{rj}\), there is no feasible solution.`],
  trap: T`Report \(z_{min} = -(\text{max of } -z)\). Keep track of the sign.` }
});
Object.assign(CH.A, {
'M23 Q1 c': T`2 equations, 3 unknowns: switch off one variable at a time, giving 3 candidate corners.`,
'D23 Q5 a': T`Same idea: 3 basic solutions, keep the non-negative ones, and compare z.`,
'M24 Q1 d': T`Repeat of May 2023 Q1c.`,
'D24 Q5 a': T`Repeat of Dec 2023 Q5a.`,
'M25 Q1 c': T`Third time for this system.`,
'M22 Q2 E': T`Fix the sign of the first constraint first (multiply by −1), then a plain 2-variable simplex.`,
'M22 Q4 E': T`Three products, three resources. Profit per unit is highest for \(x_1\), so it enters first.`,
'D22 Q2 c': T`Watch the last table: a zero \(\Delta_j\) for a non-basic variable means alternative optima.`,
'M23 Q2 c': T`A classic textbook simplex (answer 1350). Note that \(x_2\) is missing from constraint 2.`,
'M24 Q2 c': T`Bounds \(x_1 \le 4\) and \(x_2 \le 6\) are just extra ≤ constraints with their own slacks.`,
'M25 Q6 c': T`Three constraints, three variables; fractions appear, so keep them exact.`,
'D25 Q6 c': T`Three iterations with fractions; the answer has 41 in the denominator.`,
'D23 Q3 c': T`One ≥ constraint needs a surplus plus an artificial with −M.`,
'D24 Q3 c': T`Three "=" constraints need three artificials (\(x_4\) can start in the basis for the third one).`,
'M22 Q1.9 (MCQ)': T`If the primal profit can grow forever, no set of resource prices can cover it, so the dual is infeasible.`,
'D22 Q1 c': T`Two constraints give two dual variables; the "=" constraint makes \(y_2\) unrestricted.`,
'D25 Q1 c': T`Flip the ≥ first (multiply by −1). The "=" constraint gives an unrestricted \(y_3\), and the unrestricted \(x_2\) gives an "=" dual constraint.`,
'M22 Q3 E': T`Min with ≥ constraints: the textbook dual simplex case.`,
'D22 Q5 c': T`\(-x_1 - x_2 \ge 1\) with \(x \ge 0\) is impossible. Dual simplex discovers this as "no feasible solution".`,
'M23 Q5 c': T`Two ≥ constraints; flip both to ≤ and start the dual simplex.`,
'D23 Q2 c': T`A mix of ≥ and ≤: flip only the ≥ one.`,
'M24 Q6 c': T`Two ≥ and one ≤ constraint. Asked twice (Dec 2025 too).`,
'D24 Q2 c': T`The −x₂ in a min objective gives a positive \(\Delta\) at the start, so the table is not dual-feasible. Check feasibility directly instead.`,
'M25 Q2 c': T`Already a max of \(-3x_1 - 2x_2\) (i.e. min \(3x_1 + 2x_2\)); flip the ≥ constraints.`,
'D25 Q2 c': T`Repeat of May 2024 Q6c.`
});
Object.assign(CH.F, {
'M22 Q1.9 (MCQ)': T`The dual has <b>no feasible solution</b> (it is infeasible)`,
'D24 Q2 c': T`<b>No feasible solution.</b> From \(2x_1 - 4x_2 \ge 12\): \(x_1 \ge 6 + 2x_2\). Putting this into \(3x_1 - x_2 + 3x_3 \le 7\) gives \(18 + 5x_2 \le 7\), which is impossible for \(x_2 \ge 0\). (The plain dual simplex can't start, because −x₂ makes the table not dual-feasible.)`
});
})();
