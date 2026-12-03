/* PYQ map — Module 5: Linear programming */
(function () {
'use strict';
const { L, G, q, T } = window.PYQ;
const B133 = L('m5-bas', { type: 'max', obj: 'x1 + 3x2 + 3x3', cons: 'x1 + 2x2 + 3x3 = 4\n2x1 + 3x2 + 5x3 = 7' });
const B124 = L('m5-bas', { type: 'max', obj: 'x1 - 2x2 + 4x3', cons: 'x1 + 2x2 + 3x3 = 7\n3x1 + 4x2 + 6x3 = 15' });
const DS21 = L('m5-dsx', { type: 'min', obj: '2x1 + x2', cons: '3x1 + x2 >= 3\n4x1 + 3x2 >= 6\nx1 + 2x2 <= 3' });
PYQ.mods.m5 = { name: 'Linear Programming', concepts: [
{ key: 'form', title: 'Formulating an LPP', calc: 'm5-smx',
  simple: T`Turn a word problem into maths. Decide the decision variables (how many of each thing), write the objective (maximise profit or minimise cost), and write each limited resource as a ≤ or ≥ constraint, plus \(x_i \ge 0\).`,
  real: T`<b>Gym diet plan:</b> choose grams of eggs, paneer and oats to get at least 120 g protein and 2,000 kcal at the lowest cost. Variables = amounts, objective = cost, constraints = nutrition targets.`,
  industry: T`Airline crew and fleet scheduling, oil-refinery blending, delivery and warehouse planning at e-commerce companies, ad-budget allocation, and factory production plans.`,
  qs: [], note: 'No word-problem formulation was asked May 2022 – Dec 2025; the papers give the LPP already formulated. Formulation is still in the syllabus.' },
{ key: 'basic', title: 'Basic and basic feasible solutions', calc: 'm5-bas',
  simple: T`With m equations and n variables, set n − m variables to 0 and solve for the rest. That's a basic solution, and there are at most \({}^nC_m\) of them. Feasible means all values ≥ 0; degenerate means a basic variable is 0. The best feasible one is the optimum, because LP optima sit at corners.`,
  real: T`<b>Choosing which 2 of 3 machines to run:</b> each choice of machines is a basic solution. Some choices are impossible (negative output); among the valid ones you pick the most profitable.`,
  industry: T`This is the idea inside the simplex method used by every LP solver. Handling degeneracy matters in large solvers such as CPLEX, Gurobi and HiGHS.`,
  qs: [
    q('M23', 'Q1 c', 5, T`All basic solutions of \(x_1 + 2x_2 + 3x_3 = 4,\ 2x_1 + 3x_2 + 5x_3 = 7\); classify them and find the optimum for max \(z = x_1 + 3x_2 + 3x_3\)`, { rep: 'B-133', loads: [B133] }),
    q('D23', 'Q5 a', 6, T`All basic solutions: max \(z = x_1 - 2x_2 + 4x_3\); \(x_1 + 2x_2 + 3x_3 = 7,\ 3x_1 + 4x_2 + 6x_3 = 15\)`, { rep: 'B-124', loads: [B124] }),
    q('M24', 'Q1 d', 5, T`Same system as May 2023 Q1c: all basic solutions, the basic feasible ones and the optimum`, { rep: 'B-133', loads: [B133] }),
    q('D24', 'Q5 a', 6, T`Same as Dec 2023 Q5a: all basic solutions of max \(z = x_1 - 2x_2 + 4x_3\)`, { rep: 'B-124', loads: [B124] }),
    q('M25', 'Q1 c', 5, T`Same as May 2023 Q1c: all basic solutions and the optimal basic feasible solution`, { rep: 'B-133', loads: [B133] })
  ] },
{ key: 'smx', title: 'Simplex method', calc: 'm5-smx',
  simple: T`The best answer of an LPP is at a corner of the feasible region. Simplex starts at one corner (slack variables basic) and keeps moving to a better neighbouring corner. Entering variable = most positive \(C_j - Z_j\) (for max). Leaving variable = minimum ratio \(X_B / a_{ij}\). Stop when no \(C_j - Z_j\) is positive.`,
  real: T`<b>A bakery</b> decides how many cakes and loaves to bake with limited flour, oven hours and staff to make the most profit. Each simplex step swaps the product mix for a better one.`,
  industry: T`Production planning, supply-chain optimisation, and commercial LP solvers (CPLEX, Gurobi, HiGHS) used by airlines, refineries and logistics firms, which still run simplex variants.`,
  qs: [
    q('M22', 'Q2 E', 5, T`Max \(z = 7x_1 + 5x_2\); \(-x_1 - 2x_2 \ge -6,\ 4x_1 + 3x_2 \le 12\)`, { note: T`Multiply the first constraint by −1: \(x_1 + 2x_2 \le 6\).`, loads: [L('m5-smx', { type: 'max', obj: '7x1 + 5x2', cons: 'x1 + 2x2 <= 6\n4x1 + 3x2 <= 12' })] }),
    q('M22', 'Q4 E', 5, T`Max \(z = 10x_1 + 6x_2 + 5x_3\); \(2x_1 + 2x_2 + 6x_3 \le 300,\ 10x_1 + 4x_2 + 5x_3 \le 600,\ x_1 + x_2 + x_3 \le 100\)`, { loads: [L('m5-smx', { type: 'max', obj: '10x1 + 6x2 + 5x3', cons: '2x1 + 2x2 + 6x3 <= 300\n10x1 + 4x2 + 5x3 <= 600\nx1 + x2 + x3 <= 100' })] }),
    q('D22', 'Q2 c', 8, T`Max \(z = 4x_1 + 10x_2\); \(2x_1 + x_2 \le 50,\ 2x_1 + 5x_2 \le 100,\ 2x_1 + 3x_2 \le 90\)`, { loads: [L('m5-smx', { type: 'max', obj: '4x1 + 10x2', cons: '2x1 + x2 <= 50\n2x1 + 5x2 <= 100\n2x1 + 3x2 <= 90' })] }),
    q('M23', 'Q2 c', 8, T`Max \(z = 3x_1 + 2x_2 + 5x_3\); \(x_1 + 2x_2 + x_3 \le 430,\ 3x_1 + 2x_3 \le 460,\ x_1 + 4x_2 \le 420\)`, { loads: [L('m5-smx', { type: 'max', obj: '3x1 + 2x2 + 5x3', cons: 'x1 + 2x2 + x3 <= 430\n3x1 + 2x3 <= 460\nx1 + 4x2 <= 420' })] }),
    q('M24', 'Q2 c', 8, T`Max \(z = 3x_1 + 2x_2\); \(3x_1 + 2x_2 \le 18,\ 0 \le x_1 \le 4,\ 0 \le x_2 \le 6\)`, { loads: [L('m5-smx', { type: 'max', obj: '3x1 + 2x2', cons: '3x1 + 2x2 <= 18\nx1 <= 4\nx2 <= 6' })] }),
    q('M25', 'Q6 c', 8, T`Max \(z = 4x_1 + 3x_2 + 6x_3\); \(2x_1 + 3x_2 + 2x_3 \le 440,\ 4x_1 + 3x_3 \le 470,\ 2x_1 + 5x_2 \le 430\)`, { loads: [L('m5-smx', { type: 'max', obj: '4x1 + 3x2 + 6x3', cons: '2x1 + 3x2 + 2x3 <= 440\n4x1 + 3x3 <= 470\n2x1 + 5x2 <= 430' })] }),
    q('D25', 'Q6 c', 8, T`Max \(z = 3x_1 + 5x_2 + 4x_3\); \(2x_1 + 3x_2 \le 8,\ 2x_2 + 5x_3 \le 10,\ 3x_1 + 2x_2 + 4x_3 \le 15\)`, { loads: [L('m5-smx', { type: 'max', obj: '3x1 + 5x2 + 4x3', cons: '2x1 + 3x2 <= 8\n2x2 + 5x3 <= 10\n3x1 + 2x2 + 4x3 <= 15' })] })
  ] },
{ key: 'bigm', title: 'Big-M method (artificial variables)', calc: 'm5-smx',
  simple: T`With ≥ or = constraints there's no ready-made starting corner. Add an artificial variable to each one and give it a huge penalty M in the objective (−M for max, +M for min), so simplex is forced to push it out. If an artificial variable is still positive at the end, the problem has no feasible solution.`,
  real: T`<b>Diet with minimum targets:</b> "at least 60 g protein" has no free starting plan, so you start with an imaginary, super-expensive food (cost M). The method quickly swaps it for real foods.`,
  industry: T`The starting phase of LP solvers (Big-M or two-phase) for blending, staffing and scheduling problems with minimum requirements or exact demands.`,
  qs: [
    q('D23', 'Q3 c', 8, T`Big-M: Max \(z = 3x_1 - 2x_2\); \(2x_1 + x_2 \le 2,\ x_1 + 3x_2 \ge 3\)`, { note: 'Printed as "X1 + 3 ≥ 3"; read as x1 + 3x2 ≥ 3.', loads: [L('m5-smx', { type: 'max', obj: '3x1 - 2x2', cons: '2x1 + x2 <= 2\nx1 + 3x2 >= 3' })] }),
    q('D24', 'Q3 c', 8, T`Big-M: Max \(z = x_1 + 2x_2 + 3x_3 - x_4\); \(x_1 + 2x_2 + 3x_3 = 15,\ 2x_1 + x_2 + 5x_3 = 20,\ x_1 + 2x_2 + x_3 + x_4 = 10\)`, { loads: [L('m5-smx', { type: 'max', obj: 'x1 + 2x2 + 3x3 - x4', cons: 'x1 + 2x2 + 3x3 = 15\n2x1 + x2 + 5x3 = 20\nx1 + 2x2 + x3 + x4 = 10' })] })
  ] },
{ key: 'dual', title: 'Duality (writing the dual)', calc: 'm5-dual',
  simple: T`Every LPP has a mirror problem, the dual: max ↔ min, constraints ↔ variables, the right-hand sides become the objective coefficients, and A becomes \(A^T\). An "=" constraint gives an unrestricted dual variable. Both problems have the same optimal value, and the dual variables are shadow prices (what one more unit of a resource is worth).`,
  real: T`<b>Factory owner vs buyer:</b> the owner maximises profit from the machines, while a buyer wants to rent all the machine-hours at the lowest fair price. At the optimum both get the same amount of money.`,
  industry: T`Electricity markets (locational marginal prices are dual values), pricing scarce resources, sensitivity analysis in planning, and economics.`,
  qs: [
    q('M22', 'Q1.9 (MCQ)', 2, T`If the primal LPP has an unbounded solution, the dual has …?`, { note: 'An infeasible solution (no feasible solution).', loads: [G('c50', 'Open LPP concepts')] }),
    q('D22', 'Q1 c', 5, T`Dual of: Max \(z = 3x_1 + 10x_2 + 2x_3\); \(2x_1 + 3x_2 + 2x_3 \le 8,\ 3x_1 - 2x_2 + 4x_3 = 4\)`, { loads: [L('m5-dual', { type: 'max', obj: '3x1 + 10x2 + 2x3', cons: '2x1 + 3x2 + 2x3 <= 8\n3x1 - 2x2 + 4x3 = 4', urs: '' })] }),
    q('D25', 'Q1 c', 5, T`Dual of: Max \(z = 2x_1 - x_2 + 3x_3\); \(x_1 - 2x_2 + x_3 \ge 4,\ 2x_1 + x_3 \le 10,\ x_1 + x_2 + 3x_3 = 20\); \(x_2\) unrestricted`, { loads: [L('m5-dual', { type: 'max', obj: '2x1 - x2 + 3x3', cons: 'x1 - 2x2 + x3 >= 4\n2x1 + x3 <= 10\nx1 + x2 + 3x3 = 20', urs: 'x2' })] })
  ] },
{ key: 'dsx', title: 'Dual simplex method', calc: 'm5-dsx',
  simple: T`Use it when the table already looks optimal (all \(C_j - Z_j\) fine) but some right-hand side is negative, so the solution is infeasible. Convert ≥ to ≤ by multiplying by −1. The row with the most negative \(X_B\) leaves; the entering column is the one with the smallest \(|\Delta_j / a_{rj}|\) among \(a_{rj} < 0\). Repeat until all \(X_B \ge 0\).`,
  real: T`<b>The coach raises your protein target:</b> yesterday's diet plan is still the cheapest mix but is now short on protein. Dual simplex repairs it in a couple of steps instead of starting over.`,
  industry: T`Re-optimising after a constraint changes. Integer-programming solvers do this at every node of branch-and-bound, and airlines and logistics firms use it for daily re-planning.`,
  qs: [
    q('M22', 'Q3 E', 5, T`Min \(z = 6x_1 + 3x_2 + 4x_3\); \(x_1 + 6x_2 + x_3 = 10,\ 2x_1 + 3x_2 + x_3 = 15\) (printed "="; solved here as ≥, the usual version)`, { loads: [L('m5-dsx', { type: 'min', obj: '6x1 + 3x2 + 4x3', cons: 'x1 + 6x2 + x3 >= 10\n2x1 + 3x2 + x3 >= 15' })] }),
    q('D22', 'Q5 c', 8, T`Min \(z = x_1 + x_2\); \(2x_1 + x_2 \ge 2,\ -x_1 - x_2 \ge 1\)`, { note: 'The calculator shows that this one has no feasible solution.', loads: [L('m5-dsx', { type: 'min', obj: 'x1 + x2', cons: '2x1 + x2 >= 2\n-x1 - x2 >= 1' })] }),
    q('M23', 'Q5 c', 8, T`Min \(z = 6x_1 + x_2\); \(2x_1 + x_2 \ge 3,\ x_1 - x_2 \ge 0\)`, { loads: [L('m5-dsx', { type: 'min', obj: '6x1 + x2', cons: '2x1 + x2 >= 3\nx1 - x2 >= 0' })] }),
    q('D23', 'Q2 c', 8, T`Min \(z = 2x_1 + 2x_2 + 4x_3\); \(2x_1 + 3x_2 + 5x_3 \ge 2,\ 3x_1 + x_2 + 7x_3 \le 3,\ x_1 + 4x_2 + 6x_3 \le 5\)`, { loads: [L('m5-dsx', { type: 'min', obj: '2x1 + 2x2 + 4x3', cons: '2x1 + 3x2 + 5x3 >= 2\n3x1 + x2 + 7x3 <= 3\nx1 + 4x2 + 6x3 <= 5' })] }),
    q('M24', 'Q6 c', 8, T`Min \(z = 2x_1 + x_2\); \(3x_1 + x_2 \ge 3,\ 4x_1 + 3x_2 \ge 6,\ x_1 + 2x_2 \le 3\)`, { rep: 'DS-21', loads: [DS21] }),
    q('D24', 'Q2 c', 8, T`Min \(z = 2x_1 - x_2 + 3x_3\); \(3x_1 - x_2 + 3x_3 \le 7,\ 2x_1 - 4x_2 \ge 12\)`, { note: 'The −x₂ in the objective means the starting table is not dual-feasible, so the plain dual simplex rule does not apply directly. The calculator says what happens.', loads: [L('m5-dsx', { type: 'min', obj: '2x1 - x2 + 3x3', cons: '3x1 - x2 + 3x3 <= 7\n2x1 - 4x2 >= 12' })] }),
    q('M25', 'Q2 c', 8, T`Max \(z = -3x_1 - 2x_2\); \(x_1 + x_2 \ge 1,\ x_1 + x_2 \le 7,\ x_1 + 2x_2 \ge 10,\ x_2 \le 3\)`, { loads: [L('m5-dsx', { type: 'max', obj: '-3x1 - 2x2', cons: 'x1 + x2 >= 1\nx1 + x2 <= 7\nx1 + 2x2 >= 10\nx2 <= 3' })] }),
    q('D25', 'Q2 c', 8, T`Min \(z = 2x_1 + x_2\); \(3x_1 + x_2 \ge 3,\ 4x_1 + 3x_2 \ge 6,\ x_1 + 2x_2 \le 3\)`, { rep: 'DS-21', loads: [DS21] })
  ] }
] };
})();
